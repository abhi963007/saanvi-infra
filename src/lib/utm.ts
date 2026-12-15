'use client';

const KEY = 'saanvi-utm';
const FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'] as const;

/** Remember campaign parameters from the first page a visitor lands on (kept for this browser tab). */
export function captureUtm(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const f of FIELDS) {
      const v = params.get(f);
      if (v) found[f] = v.slice(0, 120);
    }
    if (Object.keys(found).length === 0 && sessionStorage.getItem(KEY)) return;
    if (Object.keys(found).length === 0) {
      found.landing = window.location.pathname;
      if (document.referrer) found.referrer = document.referrer.slice(0, 200);
    } else {
      found.landing = window.location.pathname;
    }
    sessionStorage.setItem(KEY, JSON.stringify(found));
  } catch {
    /* storage unavailable: tracking is optional */
  }
}

/** Campaign details as one short line, e.g. "utm_source=google · utm_campaign=altius". Empty if none. */
export function utmLine(): string {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return '';
    const data = JSON.parse(raw) as Record<string, string>;
    return Object.entries(data)
      .map(([k, v]) => `${k}=${v}`)
      .join(' · ');
  } catch {
    return '';
  }
}
