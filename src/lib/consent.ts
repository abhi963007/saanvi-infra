/**
 * Cookie consent for the website.
 *
 * Essential storage (form spam protection, the visitor's own consent choice, and the
 * session-only record of how a visitor reached the site that is attached to an enquiry
 * they submit) is always on. Analytics and marketing tags (e.g. Google Analytics,
 * Meta Pixel) must only be loaded when `hasConsent('analytics')` / `hasConsent('marketing')`
 * is true, or after the `saanvi:consent` event fires with that category enabled.
 */
export type ConsentCategory = 'analytics' | 'marketing';

export interface ConsentState {
  version: 1;
  analytics: boolean;
  marketing: boolean;
  /** ISO timestamp of the visitor's choice. */
  at: string;
}

const KEY = 'saanvi-cookie-consent';
const COOKIE = 'saanvi_consent';
const MAX_AGE_DAYS = 180;
export const CONSENT_EVENT = 'saanvi:consent';
export const OPEN_SETTINGS_EVENT = 'saanvi:open-cookie-settings';

export function getConsent(): ConsentState | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentState;
    if (parsed?.version !== 1) return null;
    const age = Date.now() - new Date(parsed.at).getTime();
    if (!Number.isFinite(age) || age > MAX_AGE_DAYS * 864e5) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function hasConsent(category: ConsentCategory): boolean {
  const c = getConsent();
  return Boolean(c && c[category]);
}

export function saveConsent(choice: { analytics: boolean; marketing: boolean }): ConsentState {
  const state: ConsentState = { version: 1, analytics: choice.analytics, marketing: choice.marketing, at: new Date().toISOString() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable: the choice still applies for this page view */
  }
  try {
    const value = `a${state.analytics ? 1 : 0}m${state.marketing ? 1 : 0}`;
    document.cookie = `${COOKIE}=${value}; Max-Age=${MAX_AGE_DAYS * 86400}; Path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_EVENT, { detail: state }));
  return state;
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
