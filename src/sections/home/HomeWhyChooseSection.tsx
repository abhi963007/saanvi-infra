'use client';

import Link from 'next/link';
import { useEffect, useRef, type CSSProperties } from 'react';
import './home-why-choose.css';

const IMG = '/images/saanvi/projects/saanvi-altius';

const PILLARS = [
  {
    num: '01',
    title: 'Strategic Location',
    text: 'Thoughtfully chosen addresses in Kokapet, Narsingi, Manchirevula & Alkapur Township with swift links to the Financial District & ORR.',
    image: `${IMG}/landscape-aerial-view.webp`,
    alt: 'Aerial view of a Saanvi community with landscaped gardens and play area',
    cta: 'View Projects',
    href: '/properties',
  },
  {
    num: '02',
    title: 'Experience & Affordability',
    text: 'Over 14 years since 2012 delivering luxury 3 BHK residences at transparent, competitive pricing with lasting asset value.',
    image: `${IMG}/front-view-night-wide.webp`,
    alt: 'Saanvi Altius towers glowing at dusk',
    cta: 'Our Story',
    href: '/about',
  },
  {
    num: '03',
    title: 'Modern Living',
    text: '100% Vaastu-compliant layouts designed for maximum natural light, cross-ventilation, privacy, and contemporary family life.',
    image: `${IMG}/balcony-view.webp`,
    alt: 'Sunlit balconies with timber screens at Saanvi Altius',
    cta: 'Explore Homes',
    href: '/properties',
  },
  {
    num: '04',
    title: 'Uncompromising Quality',
    text: 'HMDA & TG-RERA compliant engineering using RCC frames, Karimnagar red brick, TMT steel, and trusted architectural finishes.',
    image: `${IMG}/elevation-view_1.webp`,
    alt: 'Elevation of Saanvi Altius against a clear sky',
    cta: 'See Gallery',
    href: '/gallery',
  },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The four cards stack with plain CSS sticky, so they move exactly with the
 * scroll. The script only adds depth, using transforms (no layout work).
 */
export function HomeWhyChooseSection() {
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cards = Array.from(deck.querySelectorAll<HTMLElement>('.home-why-card'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const rects = cards.map((card) => card.getBoundingClientRect());
      const view = window.innerHeight;
      cards.forEach((card, i) => {
        const rect = rects[i];
        const stuckAt = parseFloat(getComputedStyle(card).top) || 0;
        // 1 while the card is still below its resting place, 0 once it has arrived
        const enter = clamp((rect.top - stuckAt) / (view - stuckAt));
        // how much of this card the next one has covered
        const next = rects[i + 1];
        const covered = next ? clamp((rect.bottom - next.top) / rect.height) : 0;
        card.style.setProperty('--enter', enter.toFixed(3));
        card.style.setProperty('--covered', covered.toFixed(3));
      });
    };
    const queue = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="home-why-section" aria-labelledby="home-why-heading">
      <h2 id="home-why-heading" className="home-why-sr">
        Why Choose Saanvi Infra Properties
      </h2>
      <div ref={deckRef} className="home-why-deck">
        {PILLARS.map((pillar, index) => (
          <article key={pillar.num} className="home-why-card" style={{ '--i': index } as CSSProperties}>
            <div className="home-why-panel">
              <img
                className="home-why-image"
                src={pillar.image}
                alt={pillar.alt}
                loading="lazy"
                decoding="async"
              />
              <div className="home-why-shade" aria-hidden="true" />
              <div className="home-why-content">
                <p className="home-why-eyebrow">
                  <span className="home-why-num">{pillar.num}</span>
                  {index === 0 && <span className="home-why-eyebrow-label">Why Choose Us</span>}
                </p>
                <div className="home-why-bottom">
                  <h3 className="home-why-title">{pillar.title}</h3>
                  <div className="home-why-details">
                    <p className="home-why-text">{pillar.text}</p>
                    <Link href={pillar.href} className="home-why-btn">
                      {pillar.cta}
                    </Link>
                  </div>
                </div>
              </div>
              <div className="home-why-dim" aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
