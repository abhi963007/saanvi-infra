"""
Exports per-page text and image lists to ./website/content/*.json and
generates ./website/report.md from crawl, verification, and static analysis.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any, Dict, List, Set
from urllib.parse import unquote

from bs4 import BeautifulSoup

SCRIPT_DIR = Path(__file__).resolve().parent
WEBSITE_DIR = SCRIPT_DIR.parent
SITE_DIR = WEBSITE_DIR / "site"
CONTENT_DIR = WEBSITE_DIR / "content"
MANIFEST_PATH = SCRIPT_DIR / "crawl_manifest.json"
VERIFY_PATH = SCRIPT_DIR / "verify_results.json"
API_KEYS_PATH = SCRIPT_DIR / "api_keys_found.json"
REPORT_PATH = WEBSITE_DIR / "report.md"

# Patterns for exposed API keys (report filename + type ONLY, never secret value)
API_KEY_PATTERNS = [
    ("Google API Key (AIza...)", re.compile(r"(?<![A-Za-z0-9\-_])AIza[0-9A-Za-z\-_]{35}(?![A-Za-z0-9\-_])")),
    ("Google Maps Key Query Param", re.compile(r"maps\.googleapis\.com/maps/api/js\?[^\"'\s]*key=([A-Za-z0-9\-_]{20,})", re.IGNORECASE)),
    ("AWS Access Key ID", re.compile(r"(?<![A-Za-z0-9])AKIA[0-9A-Z]{16}(?![A-Za-z0-9])")),
    ("Stripe Publishable/Secret Key", re.compile(r"(?<![A-Za-z0-9_])(?:pk|sk)_(?:live|test)_[0-9a-zA-Z]{16,}(?![A-Za-z0-9_])")),
]


def relpath_to_json_filename(relpath: str) -> str:
    """Convert a site relpath (e.g. 'about/index.html') to a clean JSON filename."""
    clean = relpath
    if clean == "index.html":
        return "home.json"
    if clean.endswith("/index.html"):
        clean = clean[: -len("/index.html")]
    elif clean.endswith(".html"):
        clean = clean[: -len(".html")]
    slug = clean.replace("/", "__")
    slug = re.sub(r"[^A-Za-z0-9._-]+", "_", slug)
    if len(slug) > 160:
        import hashlib
        h = hashlib.md5(relpath.encode("utf-8")).hexdigest()[:8]
        slug = f"{slug[:145]}_{h}"
    return f"{slug}.json"


def export_page_content(html_path: Path, orig_url: str) -> Dict[str, Any]:
    """Extract clean text, headings, and images from a mirrored HTML page."""
    rel = html_path.relative_to(SITE_DIR).as_posix()
    raw = html_path.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(raw, "lxml")

    title = soup.title.get_text(" ", strip=True) if soup.title else ""
    meta_desc_tag = soup.find("meta", attrs={"name": re.compile(r"^description$", re.I)})
    meta_desc = meta_desc_tag.get("content", "").strip() if meta_desc_tag else ""

    headings = []
    for lvl in ("h1", "h2", "h3", "h4", "h5", "h6"):
        for h in soup.find_all(lvl):
            txt = h.get_text(" ", strip=True)
            if txt:
                headings.append({"level": lvl, "text": txt})

    images: List[Dict[str, Any]] = []
    seen_imgs: Set[str] = set()
    for img in soup.find_all("img"):
        src = (img.get("src") or "").strip()
        orig_src = (img.get("data-orig-src") or img.get("data-src") or "").strip()
        alt = (img.get("alt") or "").strip()
        srcset = (img.get("srcset") or "").strip()
        chosen = src if src and not src.startswith("data:") else orig_src
        key = f"{chosen}|{alt}"
        if not chosen or key in seen_imgs:
            continue
        seen_imgs.add(key)
        resolved_local = None
        if chosen and not chosen.startswith(("http://", "https://", "data:")):
            target = (html_path.parent / unquote(chosen.split("?", 1)[0])).resolve()
            if target.exists() and SITE_DIR in target.parents:
                resolved_local = target.relative_to(SITE_DIR).as_posix()
        images.append(
            {
                "src": src,
                "alt": alt,
                "local_file": resolved_local,
                "srcset": srcset or None,
            }
        )

    # Remove non-visible tags before extracting text
    text_soup = BeautifulSoup(raw, "lxml")
    for junk in text_soup(["script", "style", "noscript", "svg"]):
        junk.decompose()

    text_blocks = []
    for el in text_soup.find_all(["h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "blockquote"]):
        t = el.get_text(" ", strip=True)
        if t:
            text_blocks.append({"tag": el.name, "text": t})

    full_text = "\n".join(line for line in (ln.strip() for ln in text_soup.get_text("\n").splitlines()) if line)

    data = {
        "url": orig_url,
        "local_file": rel,
        "title": title,
        "meta_description": meta_desc,
        "headings": headings,
        "text": full_text,
        "text_blocks": text_blocks,
        "images": images,
    }
    return data


def scan_exposed_api_keys() -> List[Dict[str, str]]:
    """Scan downloaded HTML/JS/CSS files for exposed API keys (filename + type only)."""
    findings: List[Dict[str, str]] = []
    seen: Set[tuple] = set()
    if API_KEYS_PATH.exists():
        for item in json.loads(API_KEYS_PATH.read_text(encoding="utf-8")):
            key = (item["file"], item["key_type"])
            if key not in seen:
                seen.add(key)
                findings.append(item)
    for ext in ("*.html", "*.js", "*.css"):
        for fp in sorted(SITE_DIR.rglob(ext)):
            rel = fp.relative_to(SITE_DIR).as_posix()
            try:
                text = fp.read_text(encoding="utf-8", errors="replace")
            except Exception:
                continue
            for label, pattern in API_KEY_PATTERNS:
                if pattern.search(text):
                    key = (rel, label)
                    if key not in seen:
                        seen.add(key)
                        findings.append({"file": rel, "key_type": label})
    return sorted(findings, key=lambda x: (x["file"], x["key_type"]))


def detect_server_features(html_files: List[Path]) -> Dict[str, List[str]]:
    """Identify features on mirrored pages that require a live server or third-party backend."""
    features: Dict[str, Set[str]] = {
        "Lead / Enquiry Forms (WordPress / Avada / CF7 / AJAX)": set(),
        "Site Search (WordPress `?s=` query)": set(),
        "WordPress AJAX (`admin-ajax.php`) / Infinite Scroll": set(),
        "WordPress REST API (`wp-json`)": set(),
        "Google Maps Embed / JS API": set(),
        "YouTube Video Embeds": set(),
        "Analytics / Tracking (Google Tag Manager / Analytics)": set(),
    }

    for fp in html_files:
        rel = fp.relative_to(SITE_DIR).as_posix()
        raw = fp.read_text(encoding="utf-8", errors="replace")
        low = raw.lower()
        soup = BeautifulSoup(raw, "lxml")

        for form in soup.find_all("form"):
            classes = " ".join(form.get("class") or []).lower()
            action = (form.get("action") or "").lower()
            if "search" in classes or form.find("input", attrs={"name": "s"}):
                features["Site Search (WordPress `?s=` query)"].add(rel)
            elif "fusion-form" in classes or "wpcf7" in classes or "admin-ajax" in action or form.find("input", attrs={"type": "email"}) or form.find("textarea"):
                features["Lead / Enquiry Forms (WordPress / Avada / CF7 / AJAX)"].add(rel)
            else:
                features["Lead / Enquiry Forms (WordPress / Avada / CF7 / AJAX)"].add(rel)

        if "admin-ajax.php" in low:
            features["WordPress AJAX (`admin-ajax.php`) / Infinite Scroll"].add(rel)
        if "wp-json" in low:
            features["WordPress REST API (`wp-json`)"].add(rel)
        if "maps.googleapis.com" in low or "google.com/maps" in low or "fusion-google-map" in low:
            features["Google Maps Embed / JS API"].add(rel)
        if "youtube.com/embed" in low or "youtu.be" in low:
            features["YouTube Video Embeds"].add(rel)
        if "googletagmanager.com" in low or "google-analytics.com" in low:
            features["Analytics / Tracking (Google Tag Manager / Analytics)"].add(rel)

    return {k: sorted(v) for k, v in features.items() if v}


def main() -> None:
    if not MANIFEST_PATH.exists():
        raise RuntimeError(f"Missing {MANIFEST_PATH}")
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    verify_data = json.loads(VERIFY_PATH.read_text(encoding="utf-8")) if VERIFY_PATH.exists() else {}

    CONTENT_DIR.mkdir(parents=True, exist_ok=True)
    html_files = sorted(SITE_DIR.rglob("*.html"))

    # Invert page_map to prefer canonical URL per relpath
    rel_to_url: Dict[str, str] = {}
    for orig_url, rel in manifest.get("pages", {}).items():
        if rel not in rel_to_url or len(orig_url) < len(rel_to_url[rel]):
            rel_to_url[rel] = orig_url

    exported_files: List[Dict[str, Any]] = []
    for fp in html_files:
        rel = fp.relative_to(SITE_DIR).as_posix()
        orig_url = rel_to_url.get(rel, "")
        data = export_page_content(fp, orig_url)
        json_name = relpath_to_json_filename(rel)
        (CONTENT_DIR / json_name).write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
        exported_files.append({"url": orig_url, "local_file": rel, "content_json": f"content/{json_name}"})

    api_findings = scan_exposed_api_keys()
    server_features = detect_server_features(html_files)
    raw_failed = manifest.get("failed_downloads", [])
    seen_failed_urls: Set[str] = set()
    failed = []
    for item in raw_failed:
        u = item.get("url", "")
        if u not in seen_failed_urls:
            seen_failed_urls.add(u)
            failed.append(item)
    v_summary = verify_data.get("summary", {})
    v_disk = verify_data.get("disk_issues", [])
    v_pages = verify_data.get("pages", [])

    lines: List[str] = [
        "# Website Mirror & Verification Report",
        "",
        f"- **Source Website:** `{manifest.get('base_origin', 'https://www.saanviproperties.com')}`",
        f"- **Total Mirrored HTML Pages:** {len(html_files)}",
        f"- **Total Local Static Assets Saved:** {len(manifest.get('assets', {}))}",
        f"- **Content JSON Exports:** {len(exported_files)} files in `./website/content/`",
        "",
        "## 1. Local HTTP Server Verification Summary",
        "",
    ]
    if v_summary:
        for k, v in v_summary.items():
            lines.append(f"- **{k}:** {v}")
        if v_disk:
            lines.append(f"- **Unresolved static disk issues:** {len(v_disk)}")
    else:
        lines.append("- Verification data not found.")

    lines.extend([
        "",
        "## 2. All Mirrored Pages (Old URL -> Local File)",
        "",
        "| # | Original URL | Local File | Content JSON |",
        "| ---: | :--- | :--- | :--- |",
    ])
    for idx, row in enumerate(exported_files, 1):
        lines.append(
            f"| {idx} | `{row['url']}` | `site/{row['local_file']}` | `{row['content_json']}` |"
        )

    lines.extend([
        "",
        "## 3. Failed Downloads / Broken Live URLs",
        "",
    ])
    if failed:
        lines.append("| # | URL | Reason |")
        lines.append("| ---: | :--- | :--- |")
        for idx, item in enumerate(failed, 1):
            lines.append(f"| {idx} | `{item.get('url', '')}` | {item.get('reason', '')} |")
    else:
        lines.append("None — all discovered URLs and assets downloaded cleanly.")

    if v_disk:
        lines.extend([
            "",
            "### Remaining Broken Local References (if any)",
            "",
            "| Page | Issue Type | Target |",
            "| :--- | :--- | :--- |",
        ])
        for item in v_disk:
            lines.append(f"| `site/{item['page']}` | `{item['type']}` | `{item['target']}` |")

    pages_with_errs = [
        p for p in v_pages
        if p.get("console_errors") or p.get("page_errors") or p.get("failed_local_requests") or p.get("broken_images")
    ]
    if pages_with_errs:
        lines.extend([
            "",
            "### Remaining Runtime / Browser Verification Findings",
            "",
        ])
        for p in pages_with_errs:
            lines.append(
                f"- `site/{p['local_file']}`: console_errors={len(p['console_errors'])}, "
                f"page_errors={len(p['page_errors'])}, failed_local={len(p['failed_local_requests'])}, "
                f"broken_images={len(p['broken_images'])}"
            )

    lines.extend([
        "",
        "## 4. Features Requiring a Server or Live Backend",
        "",
    ])
    if server_features:
        for feat, page_list in server_features.items():
            sample = ", ".join(f"`{p}`" for p in page_list[:6])
            more = f" (+{len(page_list) - 6} more)" if len(page_list) > 6 else ""
            lines.append(f"- **{feat}** ({len(page_list)} pages): {sample}{more}")
    else:
        lines.append("None detected.")

    lines.extend([
        "",
        "## 5. Exposed API Keys (Listed by File Name Only)",
        "",
        "> Secret values are intentionally omitted for security.",
        "",
    ])
    if api_findings:
        lines.append("| # | File Name (relative to `./website/site/`) | Key Type |")
        lines.append("| ---: | :--- | :--- |")
        for idx, item in enumerate(api_findings, 1):
            lines.append(f"| {idx} | `{item['file']}` | {item['key_type']} |")
    else:
        lines.append("No exposed API keys matched the scan patterns.")

    REPORT_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Wrote {REPORT_PATH} and {len(exported_files)} JSON files in {CONTENT_DIR}", flush=True)


if __name__ == "__main__":
    main()
