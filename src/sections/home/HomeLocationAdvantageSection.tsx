'use client';

import { useEffect, useRef, useState } from 'react';
import './home-location.css';

interface Destination {
  name: string;
  route: string;
  distance: string;
  commute: string;
  /** mid-point distance in km — drives the length of the bar */
  km: number;
}

const DESTINATIONS: Destination[] = [
  { name: 'Kokapet Neopolis & SEZ', route: 'Beside Allu Studios & Kokapet Core', distance: '2 – 4 km', commute: '5 – 8 min', km: 3 },
  { name: 'ORR Exit 1 & 2', route: 'Outer Ring Road access', distance: '3 – 5 km', commute: '5 – 8 min', km: 4 },
  { name: 'Narsingi & Manchirevula', route: 'via Osman Sagar Road', distance: '3 – 6 km', commute: '6 – 10 min', km: 4.5 },
  { name: 'Financial District', route: 'via Kokapet – Nanakramguda', distance: '7 – 9 km', commute: '12 – 15 min', km: 8 },
  { name: 'HITEC City & Mindspace', route: 'Direct IT corridor drive', distance: '12 – 14 km', commute: '20 – 25 min', km: 13 },
  { name: 'Rajiv Gandhi Intl. Airport', route: 'Seamless ORR express drive', distance: '24 – 26 km', commute: '25 – 30 min', km: 25 },
];

const MAX_KM = 26;
const widthFor = (km: number) => Math.max(6, Math.round(Math.sqrt(km / MAX_KM) * 100));

export function HomeLocationAdvantageSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="lm-section" aria-labelledby="home-location-heading">
      <div className="page-wide lm-inner">
        <header className="lm-head">
          <p className="lm-eyebrow">Kokapet Highlight</p>
          <h2 id="home-location-heading" className="lm-title">
            Kokapet – Narsingi – Manchirevula <em>Corridor</em>
          </h2>
          <p className="lm-lead">
            Headquartered beside Allu Studios in Kokapet—home to our flagship Saanvi Altius, Saanvi
            Anvaya, and Saanvi Sri Nilayam communities with effortless access to Financial District
            and Neopolis.
          </p>
        </header>

        <ol ref={listRef} className={`lm-grid${seen ? ' is-seen' : ''}`}>
          {DESTINATIONS.map((d, i) => (
            <li
              key={d.name}
              className="lm-card"
              style={{ '--w': `${widthFor(d.km)}%`, '--i': i } as React.CSSProperties}
            >
              <div className="lm-card-top">
                <span className="lm-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="lm-dist">{d.distance}</span>
              </div>
              <h3>{d.name}</h3>
              <p className="lm-route">{d.route}</p>
              <div className="lm-track" aria-hidden="true">
                <span className="lm-bar" />
              </div>
              <p className="lm-time">{d.commute}</p>
            </li>
          ))}
        </ol>

        <p className="lm-note">Distances and drive times measured from Saanvi HQ, Kokapet.</p>
      </div>
    </section>
  );
}
