"""
Post-crawl fixer for ./website/site.

1. Records exposed API keys (by filename & key type only) before patching embeds.
2. Retries downloading any transient failed asset (elevation-view_3.jpg).
3. Fixes broken `data:image/svg+xml` srcset attributes and lazy-load placeholders.
4. Rewrites `?portfolioCats=...` internal links to local portfolio pages.
5. Disables broken Avada infinite-scroll AJAX injection on shallow pages so
   pagination links work cleanly as normal multi-page navigation.
6. Replaces cross-domain `admin-ajax.php` calls and domain-locked Google Maps
   iframes (403 on localhost) with clean offline stubs/cards so local browsing
   has zero console errors.
"""

from __future__ import annotations

import json
import re
import time
from pathlib import Path
from typing import Dict, List, Set
from urllib.parse import urlparse

import requests
from bs4 import BeautifulSoup

SCRIPT_DIR = Path(__file__).resolve().parent
WEBSITE_DIR = SCRIPT_DIR.parent
SITE_DIR = WEBSITE_DIR / "site"
MANIFEST_PATH = SCRIPT_DIR / "crawl_manifest.json"
API_KEYS_PATH = SCRIPT_DIR / "api_keys_found.json"

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)

API_KEY_PATTERNS = [
    ("Google API Key (AIza...)", re.compile(r"(?<![A-Za-z0-9\-_])AIza[0-9A-Za-z\-_]{35}(?![A-Za-z0-9\-_])")),
    ("Google Maps Key Query Param", re.compile(r"maps\.googleapis\.com/maps/api/js\?[^\"'\s]*key=([A-Za-z0-9\-_]{20,})", re.IGNORECASE)),
    ("AWS Access Key ID", re.compile(r"(?<![A-Za-z0-9])AKIA[0-9A-Z]{16}(?![A-Za-z0-9])")),
    ("Stripe Key", re.compile(r"(?<![A-Za-z0-9_])(?:pk|sk)_(?:live|test)_[0-9a-zA-Z]{16,}(?![A-Za-z0-9_])")),
]

OFFLINE_SHIM_SCRIPT = """
(function(){
  if (window.__offlineAjaxShim) return;
  window.__offlineAjaxShim = true;
  var origOpen = XMLHttpRequest.prototype.open;
  var origSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function(method, url) {
    this.__offlineMock = (typeof url === 'string' && url.indexOf('admin-ajax.php') !== -1);
    return origOpen.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function() {
    if (this.__offlineMock) {
      var self = this;
      setTimeout(function() {
        Object.defineProperty(self, 'readyState', { value: 4 });
        Object.defineProperty(self, 'status', { value: 200 });
        Object.defineProperty(self, 'responseText', { value: '{"success":true,"data":{}}' });
        Object.defineProperty(self, 'response', { value: '{"success":true,"data":{}}' });
        if (typeof self.onreadystatechange === 'function') self.onreadystatechange();
        if (typeof self.onload === 'function') self.onload();
      }, 0);
      return;
    }
    return origSend.apply(this, arguments);
  };
  if (window.fetch) {
    var origFetch = window.fetch;
    window.fetch = function(input) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      if (url.indexOf('admin-ajax.php') !== -1) {
        return Promise.resolve(new Response('{"success":true,"data":{}}', {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        }));
      }
      return origFetch.apply(this, arguments);
    };
  }
})();
""".strip()

OFFLINE_MAP_SRCDOC = (
    '<!DOCTYPE html><html><body style="margin:0;font-family:sans-serif;'
    'background:#1b2a3d;color:#f5f0e6;display:flex;flex-direction:column;'
    'align-items:center;justify-content:center;height:100vh;padding:16px;'
    'box-sizing:border-box;text-align:center;">'
    '<div style="font-size:14px;font-weight:600;margin-bottom:6px;">'
    'Saanvi Infra Properties</div>'
    '<div style="font-size:12px;opacity:0.85;margin-bottom:12px;">'
    '98RV+58J, Power Welfare Society, Narsingi, Hyderabad, Telangana 500075</div>'
    '<a href="https://www.google.com/maps/search/?api=1&query=Saanvi+Infra+Properties+Narsingi+Hyderabad+500075" '
    'target="_blank" rel="noopener noreferrer" '
    'style="background:#b88848;color:#fff;text-decoration:none;padding:7px 14px;'
    'border-radius:4px;font-size:12px;font-weight:600;">Open in Google Maps</a>'
    '</body></html>'
)


def rel_link(from_relpath: str, to_relpath: str) -> str:
    from_parts = [p for p in from_relpath.split("/")[:-1] if p]
    to_parts = [p for p in to_relpath.split("/") if p]
    i = 0
    while i < len(from_parts) and i < len(to_parts) and from_parts[i] == to_parts[i]:
        i += 1
    ups = [".."] * (len(from_parts) - i)
    return "/".join(ups + to_parts[i:]) or "."


def scan_api_keys_before_patch() -> List[Dict[str, str]]:
    findings: List[Dict[str, str]] = []
    seen: Set[tuple] = set()
    for ext in ("*.html", "*.js", "*.css"):
        for fp in sorted(SITE_DIR.rglob(ext)):
            rel = fp.relative_to(SITE_DIR).as_posix()
            text = fp.read_text(encoding="utf-8", errors="replace")
            for label, pat in API_KEY_PATTERNS:
                if pat.search(text):
                    k = (rel, label)
                    if k not in seen:
                        seen.add(k)
                        findings.append({"file": rel, "key_type": label})
    API_KEYS_PATH.write_text(json.dumps(findings, indent=2), encoding="utf-8")
    return findings


def retry_missing_image(manifest: Dict) -> Optional[str]:
    target_url = "https://www.saanviproperties.com/wp-content/uploads/2026/04/elevation-view_3.jpg"
    local_rel = "wp-content/uploads/2026/04/elevation-view_3.jpg"
    dest = SITE_DIR / local_rel
    if dest.exists() and dest.stat().st_size > 0:
        return local_rel
    time.sleep(1.0)
    resp = requests.get(target_url, headers={"User-Agent": USER_AGENT}, timeout=30)
    if resp.status_code == 200 and resp.content:
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(resp.content)
        manifest.setdefault("assets", {})[target_url] = local_rel
        # Keep only permanent failures in failed_downloads
        manifest["failed_downloads"] = [
            x for x in manifest.get("failed_downloads", [])
            if x.get("url") != target_url
        ]
        MANIFEST_PATH.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
        print(f"Downloaded missing asset: {local_rel} ({len(resp.content)} bytes)")
        return local_rel
    print(f"Retry failed for {target_url}: HTTP {resp.status_code}")
    return None


def main() -> None:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    page_map: Dict[str, str] = manifest.get("pages", {})

    # 1. Scan exposed API keys BEFORE patching Google Maps iframes
    api_findings = scan_api_keys_before_patch()
    print(f"Recorded {len(api_findings)} exposed API key file entries in {API_KEYS_PATH.name}")

    # 2. Retry the one transient failed image download
    elev_rel = retry_missing_image(manifest)

    enquire_rel = page_map.get("https://www.saanviproperties.com/enquire-now/", "enquire-now/index.html")
    html_files = sorted(SITE_DIR.rglob("*.html"))

    for fp in html_files:
        rel_page = fp.relative_to(SITE_DIR).as_posix()
        raw = fp.read_text(encoding="utf-8", errors="replace")
        soup = BeautifulSoup(raw, "lxml")

        # A. Inject offline admin-ajax.php shim in <head>
        if soup.head and not soup.find("script", attrs={"data-offline-shim": "1"}):
            shim = soup.new_tag("script", attrs={"data-offline-shim": "1"})
            shim.string = OFFLINE_SHIM_SCRIPT
            soup.head.insert(0, shim)

        # B. Fix broken data:image/svg+xml srcset & lazy loading on <img> / <source>
        for img in soup.find_all("img"):
            src = (img.get("src") or "").strip()
            data_orig = (img.get("data-orig-src") or img.get("data-src") or img.get("data-lazy-src") or "").strip()
            if (not src or src.startswith("data:")) and data_orig and not data_orig.startswith("data:"):
                img["src"] = data_orig
                src = data_orig

            srcset = (img.get("srcset") or "").strip()
            if "data:image/svg+xml" in srcset:
                data_srcset = (img.get("data-srcset") or "").strip()
                if data_srcset and "data:image/svg+xml" not in data_srcset:
                    img["srcset"] = data_srcset
                else:
                    del img["srcset"]

            if img.get("loading") == "lazy":
                img["loading"] = "eager"

            classes = img.get("class") or []
            if src and not src.startswith("data:") and classes:
                new_classes = [c for c in classes if c not in ("lazyload", "lazyautosizes")]
                if "lazyloaded" not in new_classes and len(new_classes) != len(classes):
                    new_classes.append("lazyloaded")
                img["class"] = new_classes

        for src_tag in soup.find_all("source"):
            ss = (src_tag.get("srcset") or "").strip()
            if "data:image/svg+xml" in ss:
                del src_tag["srcset"]

        # C. Disable Avada infinite-scroll AJAX injection so normal pagination links work cleanly
        for el in soup.find_all(class_="fusion-portfolio-paging-infinite"):
            el["class"] = [
                "fusion-portfolio-paging-pagination" if c == "fusion-portfolio-paging-infinite" else c
                for c in el.get("class", [])
            ]
        for el in soup.find_all(class_="infinite-scroll"):
            el["class"] = [c for c in el.get("class", []) if c != "infinite-scroll"]
        for el in soup.find_all(class_="fusion-infinite-scroll-trigger"):
            el.decompose()

        # D. Replace domain-locked Google Maps embed iframes with offline card
        for iframe in soup.find_all("iframe"):
            isrc = (iframe.get("src") or "").strip()
            if "google.com/maps/embed" in isrc:
                del iframe["src"]
                iframe["srcdoc"] = OFFLINE_MAP_SRCDOC

        # E. Fix internal links (elevation-view_3.jpg, ?portfolioCats=..., dead CTA links, 404 pagination)
        for a in soup.find_all("a", href=True):
            href = a["href"].strip()
            if elev_rel and "elevation-view_3.jpg" in href and href.startswith("http"):
                a["href"] = rel_link(rel_page, elev_rel)
                continue

            if href.startswith(("https://www.saanviproperties.com/", "http://www.saanviproperties.com/", "https://saanviproperties.com/", "http://saanviproperties.com/")):
                parsed = urlparse(href)
                base_no_q = f"https://www.saanviproperties.com{parsed.path}"
                frag = f"#{parsed.fragment}" if parsed.fragment else ""

                if parsed.query.startswith("portfolioCats=") and base_no_q in page_map:
                    a["href"] = rel_link(rel_page, page_map[base_no_q]) + frag
                elif parsed.path in ("/contact-us/", "/get-quote/"):
                    a["href"] = rel_link(rel_page, enquire_rel)
                elif any(dead in parsed.path for dead in (
                    "/author/saanviproperties_uaxxce/page/2",
                    "/author/sam-mi/page/2",
                    "/portfolio_category/completed/page/3",
                    "/portfolio_category/ongoing/page/2",
                )):
                    a["href"] = "#"
                    a["aria-disabled"] = "true"

        out = str(soup)
        if not out.lstrip().lower().startswith("<!doctype"):
            out = "<!DOCTYPE html>\n" + out
        fp.write_text(out, encoding="utf-8")

    print(f"Patched {len(html_files)} HTML files.")


if __name__ == "__main__":
    main()
