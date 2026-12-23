'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import './whatsapp-button.css';

/** True once the page hero has scrolled past the middle of the screen (or if the page has no hero). */
function usePastHero(): boolean {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const hero = document.querySelector('.scroll-hero, .page-hero');
      setPast(!hero || hero.getBoundingClientRect().bottom < window.innerHeight * 0.5);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [pathname]);
  return past;
}

export function WhatsAppLink({ text, label }: { text: string; label: string }) {
  const visible = usePastHero();
  return (
    <a
      href={`https://wa.me/919000111485?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noreferrer"
      className={`wa-float${visible ? ' is-visible' : ''}`}
      aria-label={label}
    >
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="currentColor">
        <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3zm0 23.62c-2.02 0-3.99-.54-5.71-1.57l-.41-.24-3.96 1.04 1.06-3.86-.27-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.6 4.77 10.6 10.63 0 5.87-4.76 10.62-10.6 10.62zm5.83-7.96c-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37z" />
      </svg>
    </a>
  );
}

/** Site-wide floating button. Project pages show their own, with the project name in the message. */
export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith('/property/')) return null;
  return <WhatsAppLink text="Hi, I’m interested in Saanvi Infra Properties" label="Chat with us on WhatsApp" />;
}
