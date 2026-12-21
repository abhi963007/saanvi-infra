'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { getConsent, OPEN_SETTINGS_EVENT, saveConsent } from '@/lib/consent';
import './cookie-banner.css';

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const firstBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const existing = getConsent();
    if (!existing) setOpen(true);
    const reopen = () => {
      const c = getConsent();
      setAnalytics(Boolean(c?.analytics));
      setMarketing(Boolean(c?.marketing));
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (open && custom) firstBtn.current?.focus();
  }, [open, custom]);

  if (!open) return null;

  const choose = (a: boolean, m: boolean) => {
    saveConsent({ analytics: a, marketing: m });
    setOpen(false);
    setCustom(false);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-modal="false" aria-labelledby="cookie-banner-title" aria-describedby="cookie-banner-text">
      <p id="cookie-banner-title" className="cookie-banner__title">
        Cookies on this website
      </p>
      <p id="cookie-banner-text" className="cookie-banner__text">
        We use essential cookies to run this site and keep our enquiry forms secure. With your permission we would also
        use analytics and marketing cookies to understand visits and improve our ads. See our{' '}
        <Link href="/privacy-policy" className="cookie-banner__link">
          Privacy Policy
        </Link>
        .
      </p>

      {custom && (
        <fieldset className="cookie-banner__prefs">
          <legend className="sr-only-cookie">Cookie preferences</legend>
          <label className="cookie-banner__pref">
            <input type="checkbox" checked disabled />
            <span>
              <strong>Essential</strong> — always on. Needed for forms, security and remembering this choice.
            </span>
          </label>
          <label className="cookie-banner__pref">
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
            <span>
              <strong>Analytics</strong> — anonymous visit statistics.
            </span>
          </label>
          <label className="cookie-banner__pref">
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
            <span>
              <strong>Marketing</strong> — measure and personalise our ads.
            </span>
          </label>
        </fieldset>
      )}

      <div className="cookie-banner__actions">
        {custom ? (
          <>
            <button ref={firstBtn} type="button" className="cookie-banner__btn cookie-banner__btn--primary" onClick={() => choose(analytics, marketing)}>
              Save choices
            </button>
            <button type="button" className="cookie-banner__btn" onClick={() => choose(true, true)}>
              Accept all
            </button>
          </>
        ) : (
          <>
            <button type="button" className="cookie-banner__btn cookie-banner__btn--primary" onClick={() => choose(true, true)}>
              Accept all
            </button>
            <button type="button" className="cookie-banner__btn" onClick={() => choose(false, false)}>
              Essential only
            </button>
            <button type="button" className="cookie-banner__btn cookie-banner__btn--link" onClick={() => setCustom(true)}>
              Customise
            </button>
          </>
        )}
      </div>
    </div>
  );
}
