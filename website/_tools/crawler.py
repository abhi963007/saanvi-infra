"""
Offline website mirror crawler for https://www.saanviproperties.com/.

Discovers pages from XML sitemaps and internal links, renders each page with
Playwright (scrolling to load lazy images, galleries, and counters), saves all
HTML, CSS, JS, images, fonts, videos, and PDFs into ./website/site, and
rewrites links and asset paths to relative local paths for offline browsing.

Rules enforced:
- GET requests only; never submits forms or visits /wp-admin or login pages.
- Waits >= 1 second between crawler requests.
"""

from __future__ import annotations

import hashlib
import json
import mimetypes
import os
import posixpath
import re
import time
from collections import deque
from pathlib import Path
from typing import Dict, Iterable, List, Optional, Set, Tuple
from urllib.parse import unquote, urljoin, urlparse, urlunparse

import requests
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

BASE_ORIGIN = "https://www.saanviproperties.com"
ALLOWED_HOSTS = {"www.saanviproperties.com", "saanviproperties.com"}
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
REQUEST_DELAY_SECONDS = 1.0

SCRIPT_DIR = Path(__file__).resolve().parent
WEBSITE_DIR = SCRIPT_DIR.parent
SITE_DIR = WEBSITE_DIR / "site"
META_PATH = WEBSITE_DIR / "_tools" / "crawl_manifest.json"

SKIP_PATH_PREFIXES = (
    "/wp-admin",
    "/wp-login",
    "/login",
    "/my-account",
    "/xmlrpc.php",
    "/wp-cron.php",
    "/wp-json",
)
SKIP_PATH_SUFFIXES = (".xml", ".xsl")
ASSET_EXTENSIONS = {
    ".css", ".js", ".mjs",
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".svg", ".ico", ".bmp",
    ".woff", ".woff2", ".ttf", ".otf", ".eot",
    ".mp4", ".webm", ".ogg", ".mov", ".m4v",
    ".pdf",
}
MEDIA_EXTENSIONS = ASSET_EXTENSIONS - {".css", ".js", ".mjs"}

EXTERNAL_SKIP_HOSTS = {
    "www.googletagmanager.com",
    "www.google-analytics.com",
    "analytics.google.com",
    "connect.facebook.net",
    "www.facebook.com",
    "maps.googleapis.com",
    "maps.gstatic.com",
    "www.google.com",
    "google.com",
    "www.youtube.com",
    "youtube.com",
    "youtu.be",
    "i.ytimg.com",
    "static.doubleclick.net",
}

CSS_URL_RE = re.compile(r"url\(\s*(['\"]?)(.*?)\1\s*\)", re.IGNORECASE)
CSS_IMPORT_RE = re.compile(
    r"@import\s+(?:url\(\s*)?(['\"])(.*?)\1\s*\)?", re.IGNORECASE
)


class RateLimiter:
    """Ensures at least `delay` seconds elapse between outgoing requests."""

    def __init__(self, delay: float = REQUEST_DELAY_SECONDS) -> None:
        self.delay = delay
        self._last_ts = 0.0

    def wait(self) -> None:
        now = time.monotonic()
        elapsed = now - self._last_ts
        if self._last_ts > 0 and elapsed < self.delay:
            time.sleep(self.delay - elapsed)
        self._last_ts = time.monotonic()


def normalize_url(url: str, base_url: Optional[str] = None) -> Optional[str]:
    """Resolve and normalize HTTP(S) URLs, stripping fragments."""
    if not url:
        return None
    raw = url.strip()
    if not raw or raw.startswith(("#", "data:", "blob:", "javascript:", "mailto:", "tel:", "sms:")):
        return None
    if raw.startswith("//"):
        raw = "https:" + raw
    resolved = urljoin(base_url, raw) if base_url else raw
    parsed = urlparse(resolved)
    if parsed.scheme not in ("http", "https"):
        return None
    netloc = parsed.netloc.lower()
    # Unify bare domain and www for the target site
    if netloc == "saanviproperties.com":
        netloc = "www.saanviproperties.com"
    path = parsed.path or "/"
    # Collapse duplicate slashes
    path = re.sub(r"/{2,}", "/", path)
    return urlunparse(("https" if netloc in ALLOWED_HOSTS else parsed.scheme, netloc, path, "", parsed.query, ""))


def is_same_site(url: str) -> bool:
    return urlparse(url).netloc.lower() in ALLOWED_HOSTS


def should_skip_page_url(url: str) -> bool:
    """Return True for admin, login, search, feed, or non-page URLs."""
    parsed = urlparse(url)
    if not is_same_site(url):
        return True
    lower_path = parsed.path.lower()
    for prefix in SKIP_PATH_PREFIXES:
        if lower_path.startswith(prefix):
            return True
    if "/feed" in lower_path or lower_path.endswith(SKIP_PATH_SUFFIXES):
        return True
    ext = posixpath.splitext(lower_path)[1]
    if ext in ASSET_EXTENSIONS:
        return True
    # Skip WordPress search / tracking / replytocom queries
    if parsed.query:
        q_lower = parsed.query.lower()
        for bad in ("s=", "replytocom=", "add-to-cart=", "fbclid=", "utm_", "preview="):
            if bad in q_lower:
                return True
    return False


def is_asset_url(url: str) -> bool:
    parsed = urlparse(url)
    ext = posixpath.splitext(parsed.path.lower())[1]
    if ext in ASSET_EXTENSIONS:
        return True
    host = parsed.netloc.lower()
    if host in ("fonts.googleapis.com", "fonts.gstatic.com"):
        return True
    return False


def sanitize_segment(seg: str) -> str:
    seg = unquote(seg)
    seg = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", seg)
    return seg.strip() or "_"


def page_url_to_relpath(url: str) -> str:
    """Map an internal HTML page URL to a relative path inside SITE_DIR."""
    parsed = urlparse(url)
    path = parsed.path.strip("/")
    parts = [sanitize_segment(p) for p in path.split("/") if p]
    if parsed.query:
        q_hash = hashlib.md5(parsed.query.encode("utf-8")).hexdigest()[:8]
        parts.append(f"q_{q_hash}.html")
    else:
        parts.append("index.html")
    return "/".join(parts)


def guess_ext_from_content_type(content_type: str) -> str:
    ct = (content_type or "").split(";")[0].strip().lower()
    mapping = {
        "text/css": ".css",
        "application/javascript": ".js",
        "text/javascript": ".js",
        "application/x-javascript": ".js",
        "image/jpeg": ".jpg",
        "image/png": ".png",
        "image/webp": ".webp",
        "image/gif": ".gif",
        "image/svg+xml": ".svg",
        "image/x-icon": ".ico",
        "font/woff2": ".woff2",
        "font/woff": ".woff",
        "application/font-woff": ".woff",
        "font/ttf": ".ttf",
        "application/pdf": ".pdf",
        "video/mp4": ".mp4",
    }
    if ct in mapping:
        return mapping[ct]
    guessed = mimetypes.guess_extension(ct) or ""
    return guessed


def asset_url_to_relpath(url: str, content_type: str = "") -> str:
    """Map an asset URL (same-site or external) to a relative path inside SITE_DIR."""
    parsed = urlparse(url)
    host = parsed.netloc.lower()
    raw_path = parsed.path.lstrip("/")
    parts = [sanitize_segment(p) for p in raw_path.split("/") if p]
    if not parts:
        parts = ["asset"]

    filename = parts[-1]
    stem, ext = posixpath.splitext(filename)
    if not ext or ext.lower() not in ASSET_EXTENSIONS:
        inferred = guess_ext_from_content_type(content_type)
        if inferred:
            filename = f"{stem}{inferred}"

    # Differentiate query-parameterized dynamic assets (like Google Fonts CSS)
    if parsed.query and (host not in ALLOWED_HOSTS or not ext):
        q_hash = hashlib.md5(parsed.query.encode("utf-8")).hexdigest()[:10]
        s_part, e_part = posixpath.splitext(filename)
        filename = f"{s_part}_{q_hash}{e_part}"

    parts[-1] = filename
    if host in ALLOWED_HOSTS:
        rel = "/".join(parts)
    else:
        rel = "/".join(["_external", sanitize_segment(host)] + parts)
    return rel


def rel_link(from_relpath: str, to_relpath: str) -> str:
    """Compute relative POSIX URL path between two paths inside SITE_DIR."""
    from_parts = [p for p in from_relpath.split("/")[:-1] if p]
    to_parts = [p for p in to_relpath.split("/") if p]
    i = 0
    while i < len(from_parts) and i < len(to_parts) and from_parts[i] == to_parts[i]:
        i += 1
    ups = [".."] * (len(from_parts) - i)
    return "/".join(ups + to_parts[i:]) or "."


def strip_fragment(url: str) -> Tuple[str, str]:
    parsed = urlparse(url)
    frag = f"#{parsed.fragment}" if parsed.fragment else ""
    base = urlunparse((parsed.scheme, parsed.netloc, parsed.path, parsed.params, parsed.query, ""))
    return base, frag


def parse_srcset(value: str) -> List[Tuple[str, str]]:
    """Parse an HTML srcset attribute into [(url, descriptor), ...]."""
    entries: List[Tuple[str, str]] = []
    for part in value.split(","):
        item = part.strip()
        if not item:
            continue
        tokens = item.split()
        if len(tokens) == 1:
            entries.append((tokens[0], ""))
        else:
            entries.append((tokens[0], " ".join(tokens[1:])))
    return entries


class SiteCrawler:
    def __init__(self) -> None:
        self.limiter = RateLimiter(REQUEST_DELAY_SECONDS)
        self.session = requests.Session()
        self.session.headers.update({"User-Agent": USER_AGENT})

        self.page_map: Dict[str, str] = {}  # canonical page URL -> relpath
        self.asset_map: Dict[str, str] = {}  # canonical asset URL -> relpath
        self.asset_types: Dict[str, str] = {}  # canonical asset URL -> content-type
        self.failed_downloads: List[Dict[str, str]] = []
        self.captured_responses: Dict[str, Tuple[bytes, str]] = {}
        self.raw_html_pages: Dict[str, str] = {}  # canonical page URL -> raw rendered html
        self.discovered_internal_links: Set[str] = set()

    def _get(self, url: str) -> Optional[requests.Response]:
        self.limiter.wait()
        try:
            resp = self.session.get(url, timeout=30, allow_redirects=True)
            return resp
        except Exception as exc:
            self.failed_downloads.append({"url": url, "reason": str(exc)})
            return None

    def discover_sitemaps(self) -> List[str]:
        """Fetch /sitemap.xml, /sitemap_index.xml, /wp-sitemap.xml recursively."""
        seed_sitemaps = [
            f"{BASE_ORIGIN}/sitemap.xml",
            f"{BASE_ORIGIN}/sitemap_index.xml",
            f"{BASE_ORIGIN}/wp-sitemap.xml",
        ]
        seen_sitemaps: Set[str] = set()
        queue = deque(seed_sitemaps)
        found_urls: List[str] = []
        seen_urls: Set[str] = set()

        while queue:
            sm_url = queue.popleft()
            if sm_url in seen_sitemaps:
                continue
            seen_sitemaps.add(sm_url)

            resp = self._get(sm_url)
            if not resp or resp.status_code != 200:
                continue
            ct = resp.headers.get("content-type", "").lower()
            if "xml" not in ct and not resp.text.lstrip().startswith("<?xml"):
                continue

            soup = BeautifulSoup(resp.text, "xml")
            # Check nested sitemaps
            for sm in soup.find_all("sitemap"):
                loc = sm.find("loc")
                if loc and loc.text:
                    norm = normalize_url(loc.text.strip())
                    if norm and norm not in seen_sitemaps:
                        queue.append(norm)
            # Check urlset entries
            for url_tag in soup.find_all("url"):
                loc = url_tag.find("loc")
                if loc and loc.text:
                    norm = normalize_url(loc.text.strip())
                    if norm and norm not in seen_urls and not should_skip_page_url(norm):
                        seen_urls.add(norm)
                        found_urls.append(norm)
        return found_urls

    def save_bytes(self, relpath: str, data: bytes) -> None:
        dest = SITE_DIR / relpath
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(data)

    def ensure_asset(self, raw_url: str, base_url: str, force_download: bool = False) -> Optional[str]:
        """Ensure an asset URL is downloaded and return its local relpath."""
        norm = normalize_url(raw_url, base_url)
        if not norm:
            return None
        parsed = urlparse(norm)
        host = parsed.netloc.lower()
        if not force_download and host in EXTERNAL_SKIP_HOSTS:
            return None
        if norm in self.asset_map:
            return self.asset_map[norm]

        # Avoid downloading HTML pages as assets unless explicitly forced
        ext = posixpath.splitext(parsed.path.lower())[1]
        if host in ALLOWED_HOSTS and not ext and not force_download:
            return None

        if norm in self.captured_responses:
            data, ct = self.captured_responses[norm]
        else:
            resp = self._get(norm)
            if not resp:
                return None
            if resp.status_code >= 400:
                self.failed_downloads.append(
                    {"url": norm, "reason": f"HTTP {resp.status_code}"}
                )
                return None
            ct = resp.headers.get("content-type", "")
            data = resp.content

        relpath = asset_url_to_relpath(norm, ct)
        # Avoid path collision if two distinct URLs map to same relpath
        if relpath in self.asset_map.values():
            existing = [k for k, v in self.asset_map.items() if v == relpath]
            if existing and existing[0] != norm:
                h = hashlib.md5(norm.encode("utf-8")).hexdigest()[:6]
                stem, e = posixpath.splitext(relpath)
                relpath = f"{stem}_{h}{e}"

        self.asset_map[norm] = relpath
        self.asset_types[norm] = ct
        self.save_bytes(relpath, data)

        # If CSS, recursively download url(...) and @import resources and rewrite CSS
        if relpath.lower().endswith(".css") or "text/css" in ct.lower():
            try:
                css_text = data.decode("utf-8", errors="replace")
                rewritten_css = self.process_css(css_text, norm, relpath)
                self.save_bytes(relpath, rewritten_css.encode("utf-8"))
            except Exception as exc:
                self.failed_downloads.append({"url": norm, "reason": f"CSS parse error: {exc}"})

        return relpath

    def process_css(self, css_text: str, css_url: str, css_relpath: str) -> str:
        """Download assets referenced in CSS and rewrite url()/@import to relative paths."""

        def replace_import(match: re.Match) -> str:
            quote = match.group(1)
            target = match.group(2).strip()
            if not target or target.startswith(("data:", "http://", "https://")) and urlparse(target).netloc.lower() in EXTERNAL_SKIP_HOSTS:
                return match.group(0)
            norm = normalize_url(target, css_url)
            if not norm:
                return match.group(0)
            local = self.ensure_asset(norm, css_url, force_download=True)
            if not local:
                return match.group(0)
            rel = rel_link(css_relpath, local)
            return f"@import {quote}{rel}{quote}"

        css_text = CSS_IMPORT_RE.sub(replace_import, css_text)

        def replace_url(match: re.Match) -> str:
            quote = match.group(1) or '"'
            target = match.group(2).strip()
            if not target or target.startswith(("data:", "blob:", "#")):
                return match.group(0)
            norm = normalize_url(target, css_url)
            if not norm:
                return match.group(0)
            local = self.ensure_asset(norm, css_url, force_download=True)
            if not local:
                return match.group(0)
            rel = rel_link(css_relpath, local)
            return f"url({quote}{rel}{quote})"

        return CSS_URL_RE.sub(replace_url, css_text)

    def crawl_pages(self, seed_urls: List[str]) -> None:
        """Render every discovered internal page using Playwright and scroll to load lazy content."""
        queue = deque(seed_urls)
        visited: Set[str] = set()
        visited_relpaths: Set[str] = set()

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(
                user_agent=USER_AGENT,
                viewport={"width": 1440, "height": 900},
            )
            page = context.new_page()

            def on_response(response) -> None:
                try:
                    req = response.request
                    if req.method != "GET":
                        return
                    u = normalize_url(response.url)
                    if not u:
                        return
                    if response.status >= 400:
                        if is_same_site(u) or "fonts." in u:
                            self.failed_downloads.append(
                                {"url": u, "reason": f"HTTP {response.status} (during page load)"}
                            )
                        return
                    ct = response.headers.get("content-type", "")
                    if "text/html" in ct.lower():
                        return
                    if u not in self.captured_responses:
                        body = response.body()
                        self.captured_responses[u] = (body, ct)
                except Exception:
                    pass

            page.on("response", on_response)

            while queue:
                url = queue.popleft()
                if url in visited or should_skip_page_url(url):
                    continue
                visited.add(url)
                relpath = page_url_to_relpath(url)
                if relpath in visited_relpaths:
                    self.page_map[url] = relpath
                    continue

                print(f"[PAGE {len(visited_relpaths) + 1}] Crawling {url}", flush=True)
                self.limiter.wait()
                try:
                    resp = page.goto(url, wait_until="networkidle", timeout=60000)
                except Exception:
                    try:
                        resp = page.goto(url, wait_until="load", timeout=60000)
                    except Exception as exc:
                        self.failed_downloads.append({"url": url, "reason": f"Playwright goto failed: {exc}"})
                        continue

                if resp and resp.status >= 400:
                    self.failed_downloads.append({"url": url, "reason": f"HTTP {resp.status}"})
                    continue

                # Scroll incrementally to trigger lazy-loaded images, galleries, and counters
                try:
                    page.evaluate(
                        """async () => {
                            const delay = ms => new Promise(r => setTimeout(r, ms));
                            let total = document.body.scrollHeight;
                            let y = 0;
                            while (y < total) {
                                window.scrollTo(0, y);
                                await delay(120);
                                y += 600;
                                total = document.body.scrollHeight;
                            }
                            window.scrollTo(0, total);
                            await delay(500);
                            window.scrollTo(0, 0);
                            await delay(200);
                        }"""
                    )
                    try:
                        page.wait_for_load_state("networkidle", timeout=4000)
                    except Exception:
                        pass
                except Exception:
                    pass

                html = page.content()
                final_url = normalize_url(page.url) or url
                if final_url != url and not should_skip_page_url(final_url):
                    visited.add(final_url)

                final_relpath = page_url_to_relpath(final_url)
                visited_relpaths.add(relpath)
                visited_relpaths.add(final_relpath)
                self.page_map[url] = relpath
                if final_url not in self.page_map:
                    self.page_map[final_url] = relpath
                self.raw_html_pages[url] = html

                # Discover all internal links (including pagination & project pages)
                soup = BeautifulSoup(html, "lxml")
                for a in soup.find_all("a", href=True):
                    href = a["href"].strip()
                    norm_href = normalize_url(href, url)
                    if not norm_href:
                        continue
                    base_href, _ = strip_fragment(norm_href)
                    if not is_same_site(base_href):
                        continue
                    ext = posixpath.splitext(urlparse(base_href).path.lower())[1]
                    if ext in MEDIA_EXTENSIONS:
                        continue
                    if not should_skip_page_url(base_href):
                        self.discovered_internal_links.add(base_href)
                        if base_href not in visited and base_href not in queue:
                            queue.append(base_href)

            browser.close()

    def process_all_pages_and_assets(self) -> None:
        """Download every referenced asset and rewrite HTML files for offline use."""
        total_pages = len(self.raw_html_pages)
        for idx, (page_url, html) in enumerate(self.raw_html_pages.items(), 1):
            if idx % 10 == 1 or idx == total_pages:
                print(f"[REWRITE {idx}/{total_pages}] {page_url} (assets so far: {len(self.asset_map)})", flush=True)
            page_relpath = self.page_map[page_url]
            soup = BeautifulSoup(html, "lxml")

            # Remove <base> tags if any so relative paths resolve against local file
            for base_tag in soup.find_all("base"):
                base_tag.decompose()

            # 1. Stylesheets & icons in <link>
            for link in soup.find_all("link", href=True):
                rels = [r.lower() for r in (link.get("rel") or [])]
                href = link["href"]
                if any(r in ("stylesheet", "icon", "shortcut icon", "apple-touch-icon", "preload", "prefetch") for r in rels):
                    # Skip dns-prefetch / preconnect / external fonts preconnect
                    local = self.ensure_asset(href, page_url, force_download=("stylesheet" in rels))
                    if local:
                        link["href"] = rel_link(page_relpath, local)
                elif any(r in ("canonical", "shortlink") for r in rels):
                    norm = normalize_url(href, page_url)
                    if norm and norm in self.page_map:
                        link["href"] = rel_link(page_relpath, self.page_map[norm])

            # 2. Scripts
            for script in soup.find_all("script", src=True):
                src = script["src"]
                local = self.ensure_asset(src, page_url, force_download=False)
                if local:
                    script["src"] = rel_link(page_relpath, local)

            # 3. Images and lazy-loading attributes
            img_attrs = ["src", "data-src", "data-orig-src", "data-lazy-src", "data-bg", "data-background-image", "data-awb-background-image"]
            srcset_attrs = ["srcset", "data-srcset"]

            for tag in soup.find_all(True):
                for attr in img_attrs:
                    val = tag.get(attr)
                    if val and isinstance(val, str):
                        local = self.ensure_asset(val, page_url, force_download=True)
                        if local:
                            tag[attr] = rel_link(page_relpath, local)

                # Prefer data-orig-src / data-src as src if src is a data: placeholder
                if tag.name == "img":
                    cur_src = tag.get("src", "")
                    if not cur_src or cur_src.startswith("data:"):
                        for fallback in ("data-orig-src", "data-src", "data-lazy-src"):
                            if tag.get(fallback) and not str(tag.get(fallback)).startswith("data:"):
                                tag["src"] = tag[fallback]
                                break

                for s_attr in srcset_attrs:
                    val = tag.get(s_attr)
                    if val and isinstance(val, str):
                        new_entries = []
                        for item_url, desc in parse_srcset(val):
                            local = self.ensure_asset(item_url, page_url, force_download=True)
                            rewritten = rel_link(page_relpath, local) if local else item_url
                            new_entries.append(f"{rewritten} {desc}".strip())
                        tag[s_attr] = ", ".join(new_entries)

                # Inline style background-image url(...)
                style_val = tag.get("style")
                if style_val and isinstance(style_val, str) and "url(" in style_val.lower():
                    def repl_inline(m: re.Match) -> str:
                        q = m.group(1) or '"'
                        u = m.group(2).strip()
                        if not u or u.startswith(("data:", "blob:", "#")):
                            return m.group(0)
                        local = self.ensure_asset(u, page_url, force_download=True)
                        if not local:
                            return m.group(0)
                        return f"url({q}{rel_link(page_relpath, local)}{q})"
                    tag["style"] = CSS_URL_RE.sub(repl_inline, style_val)

            # 4. Inline <style> blocks
            for style_tag in soup.find_all("style"):
                if style_tag.string:
                    style_tag.string.replace_with(
                        self.process_css(style_tag.string, page_url, page_relpath)
                    )

            # 5. Videos, audio, sources, objects, embeds
            for media in soup.find_all(["video", "audio", "source", "track", "embed"]):
                for attr in ("src", "poster"):
                    val = media.get(attr)
                    if val:
                        local = self.ensure_asset(val, page_url, force_download=True)
                        if local:
                            media[attr] = rel_link(page_relpath, local)
            for obj in soup.find_all("object", data=True):
                local = self.ensure_asset(obj["data"], page_url, force_download=True)
                if local:
                    obj["data"] = rel_link(page_relpath, local)

            # 6. Anchor links: internal pages & downloadable PDFs/videos/images
            for a in soup.find_all("a", href=True):
                raw_href = a["href"].strip()
                if not raw_href or raw_href.startswith(("#", "mailto:", "tel:", "sms:", "whatsapp:", "javascript:")):
                    continue
                norm = normalize_url(raw_href, page_url)
                if not norm:
                    continue
                base_href, frag = strip_fragment(norm)
                ext = posixpath.splitext(urlparse(base_href).path.lower())[1]
                if ext in MEDIA_EXTENSIONS:
                    local = self.ensure_asset(base_href, page_url, force_download=True)
                    if local:
                        a["href"] = rel_link(page_relpath, local) + frag
                else:
                    target_rel = (
                        self.page_map.get(base_href)
                        or self.page_map.get(base_href.rstrip("/") + "/")
                        or self.page_map.get(base_href.rstrip("/"))
                    )
                    if target_rel:
                        a["href"] = rel_link(page_relpath, target_rel) + frag

            out_html = str(soup)
            if not out_html.lstrip().lower().startswith("<!doctype"):
                out_html = "<!DOCTYPE html>\n" + out_html
            self.save_bytes(page_relpath, out_html.encode("utf-8"))

    def write_manifest(self) -> None:
        manifest = {
            "base_origin": BASE_ORIGIN,
            "pages": self.page_map,
            "assets": self.asset_map,
            "asset_types": self.asset_types,
            "failed_downloads": self.failed_downloads,
        }
        META_PATH.write_text(json.dumps(manifest, indent=2), encoding="utf-8")


def main() -> None:
    if SITE_DIR.exists() and any(SITE_DIR.iterdir()):
        raise RuntimeError(f"{SITE_DIR} already exists and is not empty!")
    SITE_DIR.mkdir(parents=True, exist_ok=True)

    crawler = SiteCrawler()
    print("Discovering XML sitemaps...", flush=True)
    sitemap_urls = crawler.discover_sitemaps()
    if f"{BASE_ORIGIN}/" not in sitemap_urls:
        sitemap_urls.insert(0, f"{BASE_ORIGIN}/")
    print(f"Found {len(sitemap_urls)} URLs from sitemaps.", flush=True)

    crawler.crawl_pages(sitemap_urls)
    print(f"Crawled {len(crawler.raw_html_pages)} HTML pages. Processing assets and rewriting links...", flush=True)
    crawler.process_all_pages_and_assets()
    crawler.write_manifest()
    print(
        f"Done! Pages: {len(crawler.raw_html_pages)}, "
        f"Assets: {len(crawler.asset_map)}, "
        f"Failed downloads: {len(crawler.failed_downloads)}",
        flush=True,
    )


if __name__ == "__main__":
    main()
