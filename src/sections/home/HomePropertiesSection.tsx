'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PROPERTIES_DATA, PropertyCard } from '../properties/PropertiesListingSection';
import './home-properties.css';

type HomeFilterKey = 'all' | 'ongoing' | 'upcoming' | 'completed';

const HOME_FILTERS: { key: HomeFilterKey; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'ongoing', label: 'Ongoing' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'completed', label: 'Completed' },
];

const LOGO_DIR = '/images/saanvi/project-logos';

/** `logo` = the project's own logo, taken from its brochure. Projects without one keep a text mark. */
const FEATURED_CORRIDOR_MARKS: {
  name: string;
  micro: string;
  href: string;
  logo?: string;
}[] = [
  { name: 'Saanvi Altius', micro: 'Kokapet · Flagship', href: '/property/saanvi-altius', logo: `${LOGO_DIR}/saanvi-altius-logo.png` },
  { name: 'Saanvi Avigna', micro: 'Manchirevula', href: '/property/saanvi-avigna-homes' },
  { name: 'Saanvi Altrix', micro: 'Narsingi Belt', href: '/property/saanvi-altrix-homes', logo: `${LOGO_DIR}/saanvi-altrix-logo.png` },
  { name: 'Saanvi Anvaya', micro: 'Kokapet', href: '/property/saanvi-anvaya-homes' },
  { name: 'Saanvi Antalya', micro: 'Kokapet · Narsingi', href: '/property/saanvi-antalya-homes', logo: `${LOGO_DIR}/saanvi-antalya-logo.png` },
  { name: 'Saanvi Sri Nilayam', micro: 'Kokapet HQ', href: '/property/saanvi-sri-nilayam', logo: `${LOGO_DIR}/saanvi-sri-nilayam-logo.png` },
];

export function HomePropertiesSection() {
  const [activeFilter, setActiveFilter] = useState<HomeFilterKey>('all');
  const [slideIdx, setSlideIdx] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const syncCardsPerView = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 992) setCardsPerView(2);
      else setCardsPerView(3);
    };
    syncCardsPerView();
    window.addEventListener('resize', syncCardsPerView);
    return () => window.removeEventListener('resize', syncCardsPerView);
  }, []);

  const filteredProperties =
    activeFilter === 'all'
      ? PROPERTIES_DATA
      : PROPERTIES_DATA.filter((p) => p.categorySlug === activeFilter);

  const maxIdx = Math.max(0, filteredProperties.length - cardsPerView);
  const safeIdx = Math.min(slideIdx, maxIdx);

  const handleFilterChange = (key: HomeFilterKey) => {
    setActiveFilter(key);
    setSlideIdx(0);
  };

  return (
    <section id="Properties" className="section home-properties-section">
      <div className="w-layout-blockcontainer container w-container">
        <div className="section-title-box center">
          <div className="subtitle-box">
            <div className="subtitle-icon">
              <img
                src="/images/6ac4a1873c3838069f5e8736_icon.svg"
                loading="lazy"
                alt=""
                className="subtitle-icon-img"
              />
            </div>
            <p className="section-subtitle">Explore Our Projects</p>
          </div>
          <h2 className="section-title">
            Signature Residences in<span className="sectitle-br"> </span>West Hyderabad
          </h2>
        </div>

        {/* Ananda-style status filter tabs */}
        <div className="home-proj-filters" role="tablist" aria-label="Filter projects by status">
          {HOME_FILTERS.map((f) => {
            const count =
              f.key === 'all'
                ? PROPERTIES_DATA.length
                : PROPERTIES_DATA.filter((p) => p.categorySlug === f.key).length;
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(f.key)}
                className={`home-proj-filter-pill${isActive ? ' is-active' : ''}`}
              >
                <span>{f.label}</span>
                <span className="home-proj-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="home-projects-slider" aria-label="Featured projects carousel">
          <button
            type="button"
            className="home-projects-slider__arrow"
            aria-label="Previous projects"
            disabled={safeIdx === 0}
            onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>

          <div className="home-projects-slider__viewport">
            <div
              role="list"
              className="home-projects-slider__track"
              style={{
                transform: `translate3d(-${(safeIdx * 100) / cardsPerView}%, 0, 0)`,
              }}
            >
              {filteredProperties.map((property) => (
                <div
                  key={property.slug}
                  className="home-projects-slider__slide"
                  style={{ flex: `0 0 ${100 / cardsPerView}%` }}
                >
                  <PropertyCard property={property} variant="home" />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="home-projects-slider__arrow"
            aria-label="Next projects"
            disabled={safeIdx >= maxIdx}
            onClick={() => setSlideIdx((i) => Math.min(maxIdx, i + 1))}
          >
            <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        {/* Flagship project identity strip beneath cards */}
        <div className="home-proj-logos-strip" aria-label="Featured Saanvi Communities">
          {FEATURED_CORRIDOR_MARKS.map((mark) => (
            <Link key={mark.href} href={mark.href} className="home-proj-logo-badge">
              <span className="home-proj-logo-slot">
                {mark.logo ? (
                  <img
                    className="home-proj-logo-img"
                    src={mark.logo}
                    alt={mark.name}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="home-proj-logo-title">{mark.name}</span>
                )}
              </span>
              {mark.logo && <span className="home-proj-logo-name">{mark.name}</span>}
              <span className="home-proj-logo-sub">{mark.micro}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
