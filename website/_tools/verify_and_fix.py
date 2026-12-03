"""
Verification script for the offline mirror in ./website/site.

Starts `python -m http.server` serving ./website/site, opens every mirrored
HTML page in Playwright, checks for broken local links, missing/broken images,
HTTP >= 400 responses, failed local requests, and console/page errors.
Writes detailed results to ./website/_tools/verify_results.json.
"""

from __future__ import annotations

import json
import socket
import subprocess
import sys
import time
from pathlib import Path
from typing import Any, Dict, List
from urllib.parse import unquote, urlparse

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

SCRIPT_DIR = Path(__file__).resolve().parent
WEBSITE_DIR = SCRIPT_DIR.parent
SITE_DIR = WEBSITE_DIR / "site"
MANIFEST_PATH = SCRIPT_DIR / "crawl_manifest.json"
RESULTS_PATH = SCRIPT_DIR / "verify_results.json"


def find_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def check_disk_links(html_files: List[Path]) -> List[Dict[str, str]]:
    """Verify every relative href/src in local HTML files resolves to a file in SITE_DIR."""
    issues: List[Dict[str, str]] = []
    for html_path in html_files:
        rel_page = html_path.relative_to(SITE_DIR).as_posix()
        soup = BeautifulSoup(html_path.read_text(encoding="utf-8", errors="replace"), "lxml")

        for a in soup.find_all("a", href=True):
            href = a["href"].strip()
            if not href or href.startswith(("#", "http://", "https://", "mailto:", "tel:", "sms:", "whatsapp:", "javascript:")):
                if href.startswith(("https://www.saanviproperties.com", "http://www.saanviproperties.com", "https://saanviproperties.com", "http://saanviproperties.com")):
                    issues.append({"page": rel_page, "type": "unrewritten_internal_link", "target": href})
                continue
            path_part = unquote(href.split("#", 1)[0].split("?", 1)[0])
            if not path_part:
                continue
            target = (html_path.parent / path_part).resolve()
            if target.is_dir():
                target = target / "index.html"
            if not target.exists():
                issues.append({"page": rel_page, "type": "missing_local_link_target", "target": href})

        for tag in soup.find_all(["img", "script", "link", "source", "video"]):
            attr = "href" if tag.name == "link" else "src"
            val = tag.get(attr)
            if not val or not isinstance(val, str):
                continue
            val = val.strip()
            if val.startswith(("data:", "blob:", "http://", "https://", "//")):
                continue
            path_part = unquote(val.split("#", 1)[0].split("?", 1)[0])
            if not path_part:
                continue
            target = (html_path.parent / path_part).resolve()
            if not target.exists():
                issues.append({"page": rel_page, "type": f"missing_local_{tag.name}_{attr}", "target": val})
    return issues


def main() -> None:
    if not SITE_DIR.exists():
        raise RuntimeError(f"{SITE_DIR} does not exist yet.")

    html_files = sorted(SITE_DIR.rglob("*.html"))
    print(f"Found {len(html_files)} HTML files in {SITE_DIR}", flush=True)

    disk_issues = check_disk_links(html_files)
    print(f"Static disk check issues: {len(disk_issues)}", flush=True)

    port = find_free_port()
    base_url = f"http://127.0.0.1:{port}"
    server = subprocess.Popen(
        [sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"],
        cwd=str(SITE_DIR),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    time.sleep(1.5)

    page_reports: List[Dict[str, Any]] = []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={"width": 1440, "height": 900})
            page = context.new_page()

            for idx, html_path in enumerate(html_files, 1):
                rel = html_path.relative_to(SITE_DIR).as_posix()
                url = f"{base_url}/{rel}"

                console_errors: List[str] = []
                page_errors: List[str] = []
                failed_local_reqs: List[Dict[str, str]] = []
                failed_external_reqs: List[Dict[str, str]] = []

                def on_console(msg) -> None:
                    if msg.type == "error":
                        console_errors.append(msg.text)

                def on_pageerror(err) -> None:
                    page_errors.append(str(err))

                def on_response(resp) -> None:
                    if resp.status >= 400:
                        host = urlparse(resp.url).netloc
                        entry = {"url": resp.url, "status": str(resp.status)}
                        if host.startswith("127.0.0.1"):
                            failed_local_reqs.append(entry)
                        else:
                            failed_external_reqs.append(entry)

                def on_req_failed(req) -> None:
                    host = urlparse(req.url).netloc
                    entry = {"url": req.url, "reason": req.failure or "failed"}
                    if host.startswith("127.0.0.1"):
                        failed_local_reqs.append(entry)
                    else:
                        failed_external_reqs.append(entry)

                page.on("console", on_console)
                page.on("pageerror", on_pageerror)
                page.on("response", on_response)
                page.on("requestfailed", on_req_failed)

                try:
                    page.goto(url, wait_until="networkidle", timeout=30000)
                except Exception:
                    try:
                        page.goto(url, wait_until="load", timeout=30000)
                    except Exception as exc:
                        page_errors.append(f"Navigation failed: {exc}")

                try:
                    page.evaluate(
                        """async () => {
                            const delay = ms => new Promise(r => setTimeout(r, ms));
                            window.scrollTo(0, document.body.scrollHeight);
                            await delay(300);
                            window.scrollTo(0, 0);
                            await delay(150);
                        }"""
                    )
                except Exception:
                    pass

                broken_images = page.evaluate(
                    """() => {
                        const imgs = Array.from(document.querySelectorAll('img'));
                        const bad = [];
                        for (const img of imgs) {
                            const src = img.getAttribute('src') || '';
                            if (!img.complete || img.naturalWidth === 0) {
                                bad.push({
                                    src: src,
                                    dataOrig: img.getAttribute('data-orig-src') || '',
                                    dataSrc: img.getAttribute('data-src') || '',
                                    alt: img.getAttribute('alt') || ''
                                });
                            }
                        }
                        return bad;
                    }"""
                )

                page.remove_listener("console", on_console)
                page.remove_listener("pageerror", on_pageerror)
                page.remove_listener("response", on_response)
                page.remove_listener("requestfailed", on_req_failed)

                report_entry = {
                    "local_file": rel,
                    "console_errors": console_errors,
                    "page_errors": page_errors,
                    "failed_local_requests": failed_local_reqs,
                    "failed_external_requests": failed_external_reqs,
                    "broken_images": broken_images,
                }
                page_reports.append(report_entry)

                if idx % 20 == 0 or idx == len(html_files):
                    print(f"[VERIFY {idx}/{len(html_files)}] {rel}", flush=True)

            browser.close()
    finally:
        server.terminate()
        server.wait(timeout=5)

    summary = {
        "total_html_pages": len(html_files),
        "static_disk_issues_count": len(disk_issues),
        "pages_with_console_errors": sum(1 for r in page_reports if r["console_errors"]),
        "pages_with_page_errors": sum(1 for r in page_reports if r["page_errors"]),
        "pages_with_failed_local_requests": sum(1 for r in page_reports if r["failed_local_requests"]),
        "pages_with_broken_images": sum(1 for r in page_reports if r["broken_images"]),
    }
    RESULTS_PATH.write_text(
        json.dumps({"summary": summary, "disk_issues": disk_issues, "pages": page_reports}, indent=2),
        encoding="utf-8",
    )
    print("Verification summary:", json.dumps(summary, indent=2), flush=True)


if __name__ == "__main__":
    main()
