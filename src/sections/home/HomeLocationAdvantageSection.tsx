'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Briefcase, Building, Building2, Clock, Compass, Globe, Route } from 'lucide-react';
import './home-location.css';

interface Destination {
  name: string;
  short: string;
  distance: string;
  commute: string;
  route: string;
  /** mid-point distance in km — drives how far from HQ the dot sits */
  km: number;
  /** direction on the radar, degrees clockwise from north */
  angle: number;
  icon: typeof Building;
}

const DESTINATIONS: Destination[] = [
  {
    name: 'Kokapet Neopolis & SEZ',
    short: 'Neopolis & SEZ',
    distance: '2 – 4 km',
    commute: '5 – 8 Mins',
    route: 'Beside Allu Studios & Kokapet Core',
    km: 3,
    angle: 322,
    icon: Building,
  },
  {
    name: 'ORR Exit 1 & 2',
    short: 'ORR Exit 1 & 2',
    distance: '3 – 5 km',
    commute: '5 – 8 Mins',
    route: 'Outer Ring Road Access',
    km: 4,
    angle: 28,
    icon: Compass,
  },
  {
    name: 'Narsingi & Manchirevula',
    short: 'Narsingi & Manchirevula',
    distance: '3 – 6 km',
    commute: '6 – 10 Mins',
    route: 'via Osman Sagar Road',
    km: 4.5,
    angle: 236,
    icon: Briefcase,
  },
  {
    name: 'Financial District',
    short: 'Financial District',
    distance: '7 – 9 km',
    commute: '12 – 15 Mins',
    route: 'via Kokapet – Nanakramguda',
    km: 8,
    angle: 72,
    icon: Building2,
  },
  {
    name: 'HITEC City & Mindspace',
    short: 'HITEC City',
    distance: '12 – 14 km',
    commute: '20 – 25 Mins',
    route: 'Direct IT Corridor Drive',
    km: 13,
    angle: 292,
    icon: Globe,
  },
  {
    name: 'Rajiv Gandhi Intl. Airport',
    short: 'Airport',
    distance: '24 – 26 km',
    commute: '25 – 30 Mins',
    route: 'Seamless ORR Express Drive',
    km: 25,
    angle: 152,
    icon: Route,
  },
];

const C = 300; // radar centre (viewBox 600×600)
const MAX_KM = 27;
const MAX_R = 268;
const RINGS = [5, 10, 15, 25];
const radiusFor = (km: number) => MAX_R * Math.sqrt(km / MAX_KM);
const pointFor = (km: number, angle: number) => {
  const r = radiusFor(km);
  const a = (angle * Math.PI) / 180;
  return { x: C + r * Math.sin(a), y: C - r * Math.cos(a), r };
};

export function HomeLocationAdvantageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const radarRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const radar = radarRef.current;
      const stacked = window.innerWidth < 992;
      const top = stacked && radar ? radar.getBoundingClientRect().bottom : 0;
      const line = top + (vh - top) * 0.5;
      let best = 0;
      let bestDist = Infinity;
      rowRefs.current.forEach((row, i) => {
        if (!row) return;
        const r = row.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - line);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive((prev) => (prev === best ? prev : best));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const focusRow = useCallback((index: number) => {
    const row = rowRefs.current[index];
    if (!row) return;
    const radar = radarRef.current;
    const stacked = window.innerWidth < 992;
    const top = stacked && radar ? radar.getBoundingClientRect().bottom : 0;
    const line = top + (window.innerHeight - top) * 0.5;
    const r = row.getBoundingClientRect();
    window.scrollTo({
      top: window.scrollY + r.top + r.height / 2 - line,
      behavior: 'smooth',
    });
  }, []);

  const current = DESTINATIONS[active];

  return (
    <section
      ref={sectionRef}
      className="lc-section"
      aria-labelledby="home-location-heading"
    >
      <div className="page-wide lc-inner">
        <header className="lc-header">
          <div className="lc-eyebrow">
            <img
              src="/images/6ac4a1873c3838069f5e8736_icon.svg"
              loading="lazy"
              alt=""
              className="lc-eyebrow-icon"
            />
            <span>Kokapet Highlight</span>
          </div>
          <h2 id="home-location-heading" className="lc-title">
            Kokapet – Narsingi – Manchirevula Corridor
          </h2>
          <p className="lc-lead">
            Headquartered beside Allu Studios in Kokapet—home to our flagship Saanvi Altius, Saanvi
            Anvaya, and Saanvi Sri Nilayam communities with effortless access to Financial District
            and Neopolis.
          </p>
        </header>

        <div className="lc-layout">
          {/* ── sticky distance radar ── */}
          <div className="lc-radar-col">
            <div ref={radarRef} className="lc-radar" aria-hidden="true">
              <div className="lc-readout">
                <span className="lc-readout-label">From Saanvi HQ, Kokapet</span>
                <span key={active} className="lc-readout-time">
                  {current.commute}
                </span>
                <span className="lc-readout-sub">
                  {current.short} · {current.distance}
                </span>
              </div>

              <svg viewBox="0 0 600 600" className="lc-svg" role="presentation">
                <defs>
                  <radialGradient id="lc-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#e7c98a" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#e7c98a" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="lc-sweep" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#e7c98a" stopOpacity="0" />
                    <stop offset="100%" stopColor="#e7c98a" stopOpacity="0.28" />
                  </linearGradient>
                </defs>

                <circle cx={C} cy={C} r={MAX_R + 14} fill="url(#lc-glow)" />

                {RINGS.map((km) => (
                  <g key={km}>
                    <circle
                      cx={C}
                      cy={C}
                      r={radiusFor(km)}
                      className={`lc-ring${km === 25 ? ' lc-ring--outer' : ''}`}
                    />
                    <text x={C + radiusFor(km) * 0.7071 + 4} y={C + radiusFor(km) * 0.7071 + 12} className="lc-ring-label">
                      {km} km
                    </text>
                  </g>
                ))}
                <line x1={C} y1={C - MAX_R - 8} x2={C} y2={C + MAX_R + 8} className="lc-axis" />
                <line x1={C - MAX_R - 8} y1={C} x2={C + MAX_R + 8} y2={C} className="lc-axis" />

                <g className="lc-sweep">
                  <path
                    d={`M ${C} ${C} L ${C} ${C - MAX_R} A ${MAX_R} ${MAX_R} 0 0 1 ${
                      C + MAX_R * Math.sin(0.62)
                    } ${C - MAX_R * Math.cos(0.62)} Z`}
                    fill="url(#lc-sweep)"
                  />
                </g>

                {DESTINATIONS.map((d, i) => {
                  const pt = pointFor(d.km, d.angle);
                  const isActive = i === active;
                  const reached = i < active;
                  const labelW = d.short.length * 7.6 + 22;
                  const flip = pt.x + 16 + labelW > 592;
                  const lx = pt.x < C || flip ? -16 - labelW : 16;
                  return (
                    <g key={d.name}>
                      <line
                        x1={C}
                        y1={C}
                        x2={pt.x}
                        y2={pt.y}
                        pathLength={1}
                        className={`lc-route${isActive ? ' is-active' : ''}`}
                      />
                      <g transform={`translate(${pt.x} ${pt.y})`}>
                        <circle
                          r={7}
                          className={`lc-dot${isActive ? ' is-active' : ''}${
                            reached ? ' is-reached' : ''
                          }`}
                        />
                        {isActive && <circle r={7} className="lc-pulse" />}
                        <g className={`lc-label${isActive ? ' is-active' : ''}`}>
                          <rect x={lx} y={-14} width={labelW} height={28} rx={14} />
                          <text x={lx + labelW / 2} y={5} textAnchor="middle">
                            {d.short}
                          </text>
                        </g>
                      </g>
                    </g>
                  );
                })}

                <circle cx={C} cy={C} r={20} className="lc-hq-halo" />
                <circle cx={C} cy={C} r={9} className="lc-hq" />
                <text x={C} y={C + 34} className="lc-hq-label">
                  SAANVI HQ
                </text>
              </svg>
            </div>
          </div>

          {/* ── scroll steps ── */}
          <div className="lc-steps" role="list" aria-label="Kokapet & West Hyderabad Commutes">
            {DESTINATIONS.map((d, i) => {
              const Icon = d.icon;
              const isActive = i === active;
              return (
                <article
                  key={d.name}
                  role="listitem"
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  className={`lc-step${isActive ? ' is-active' : ''}${i < active ? ' is-past' : ''}`}
                  onClick={() => focusRow(i)}
                >
                  <div className="lc-step-top">
                    <span className="lc-step-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="lc-step-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <span className="lc-step-dist">{d.distance}</span>
                  </div>
                  <h3 className="lc-step-name">{d.name}</h3>
                  <div className="lc-step-bottom">
                    <span className="lc-step-time">
                      <Clock size={18} strokeWidth={1.9} aria-hidden="true" />
                      {d.commute}
                    </span>
                    <span className="lc-step-route">{d.route}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <ul className="lc-strip" aria-label="Saanvi Kokapet Advantage">
          <li>Beside Allu Studios · Kokapet HQ</li>
          <li>12 Mins to Financial District</li>
          <li>Leading International Schools &amp; Hospitals</li>
        </ul>
      </div>
    </section>
  );
}
