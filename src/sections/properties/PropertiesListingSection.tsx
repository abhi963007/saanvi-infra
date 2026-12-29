'use client';

import { Fragment, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ZoomableImage } from '../../components/ZoomableImage';
import { ProjectEnquiry } from '../../components/ProjectEnquiry';
import { useParams, usePathname } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { CATEGORY_LINKS } from '../../types/site';
import {
  PROPERTIES_DATA,
  findPropertyBySlug,
  projectMapUrl,
  type PropertyItem,
} from '../../data/saanviProjects';
import '../home/home-properties.css';
import './property-detail-panel.css';

export { PROPERTIES_DATA, type PropertyItem };

const LEGACY_CATEGORY_MAP: Record<string, string> = {
  'villas-ongoing': 'ongoing',
  apartments: 'ongoing',
  'villas-upcoming': 'upcoming',
  'plots-coming-soon': 'upcoming',
  'villas-completed': 'completed',
};

const TO_BE_ANNOUNCED = 'To be announced';

/** One line per block, so one-block and two-block projects read the same way. */
function SpecLines({ lines }: { lines: string[] }) {
  return (
    <span className="prop-detail__spec-val">
      {lines.map((line) => (
        <span key={line} className="prop-detail__spec-line">
          {/* a long number may only wrap after a slash */}
          {line.split('/').map((part, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <>
                  /<wbr />
                </>
              )}
              {part}
            </Fragment>
          ))}
        </span>
      ))}
    </span>
  );
}

type SpecGroup = { title: string; items: string[] };

/**
 * Shares the specification cards between four columns of near-equal length (longest card
 * first, always into the shortest column) so the columns can finish on the same line.
 */
function specColumns(groups: SpecGroup[]): { group: SpecGroup; order: number }[][] {
  const height = (g: SpecGroup) => 4 + g.items.reduce((sum, i) => sum + 0.7 + Math.ceil(i.length / 45), 0);
  const columns = Array.from({ length: 4 }, () => ({ total: 0, cards: [] as { group: SpecGroup; order: number }[] }));
  groups
    .map((group, order) => ({ group, order }))
    .sort((a, b) => height(b.group) - height(a.group))
    .forEach((card) => {
      const shortest = columns.reduce((min, col) => (col.total < min.total ? col : min));
      shortest.cards.push(card);
      shortest.total += height(card.group);
    });
  return columns
    .map((col) => col.cards.sort((a, b) => a.order - b.order))
    .filter((cards) => cards.length > 0)
    .sort((a, b) => a[0].order - b[0].order);
}

function normalizeCategorySlug(raw: string): string {
  return LEGACY_CATEGORY_MAP[raw] ?? raw;
}

/**
 * Classifies a card photo once it has loaded so the CSS can pick the best fit:
 * very wide banners keep the "fill" look (a building would shrink to a thin strip),
 * and dark night renders get a gentle brightness lift.
 */

export function PropertyCard({
  property,
  variant = 'properties',
  onSelect,
}: {
  property: PropertyItem;
  variant?: 'home' | 'properties';
  /** When given, opening the card shows its details in place instead of navigating. */
  onSelect?: (slug: string) => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const totalSlides = property.slides.length;
  const safeIdx = totalSlides > 0 ? slideIdx % totalSlides : 0;
  const sizes =
    variant === 'home' ? '100vw' : '(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px';
  const detailPath = `/property/${property.slug}`;

  const handleOpen = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onSelect) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onSelect(property.slug);
  };

  const showPrevSlide = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (totalSlides <= 1) return;
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const showNextSlide = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (totalSlides <= 1) return;
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  };

  const isTextOnly = totalSlides === 0;
  const isOngoing = property.categorySlug === 'ongoing';

  return (
    <div role="listitem" className="w-dyn-item">
      <div className={`property-box${isTextOnly ? ' property-box--text-only' : ''}`}>
        {isTextOnly ? (
          <div className="property-text-card">
            <div className="property-text-card__header">
              <div className="property-badge property-badge--inline">{property.badge}</div>
              <Link href={detailPath} onClick={handleOpen} className="property-name-link w-inline-block">
                {variant === 'home' ? (
                  <h3 className="property-name">{property.name}</h3>
                ) : (
                  <h2 className="property-name">{property.name}</h2>
                )}
              </Link>
              <div className="property-location-row">
                <img
                  loading="lazy"
                  src="/images/6ad5f0689b764b5bab687967_maps-and-flags.png"
                  alt=""
                  className="property-icon property-icon--loc"
                />
                <p className="property-loc">{property.location}</p>
              </div>
            </div>

            <div className="property-text-card__body">
              <div className="property-text-card__tags">
                {property.rooms && (
                  <span className="property-text-card__tag">
                    <img
                      loading="lazy"
                      src="/images/6849015224030513cdc67ac9_Property%20Icon-3.svg"
                      alt=""
                      className="property-icon"
                    />
                    <span>{property.rooms}</span>
                  </span>
                )}
                {property.sqft && (
                  <span className="property-text-card__tag">
                    <img
                      loading="lazy"
                      src="/images/6849015224030513cdc67ac5_Property%20Icon-1.svg"
                      alt=""
                      className="property-icon"
                    />
                    <span>{property.sqft}</span>
                  </span>
                )}
              </div>

              <ul className="property-text-card__highlights">
                {property.highlights.slice(0, 3).map((item) => (
                  <li key={item}>
                    <Check size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="property-price-box property-text-card__footer">
                <p className="property-price">{property.price}</p>
                {property.sublabel && <p className="property-price-info">{property.sublabel}</p>}
                {property.rera && <p className="property-price-info property-rera">{property.rera}</p>}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="property-image-box">
              <div className={`property-badge${property.isNewLaunch ? ' property-badge--new-launch' : ''}`}>
                {property.badge}
              </div>
              <div className="prop-card-slider">
                <span className="render-caption">Artist’s impression</span>
                <div
                  className="prop-card-slider__track"
                  style={{ transform: `translate3d(-${safeIdx * 100}%, 0, 0)` }}
                >
                  {property.slides.map((slide, idx) => (
                    <div key={slide.src + idx} className="prop-card-slider__slide">
                      <img
                        loading="lazy"
                        src={slide.src}
                        alt={`${property.name}, ${property.location} — artist’s impression ${idx + 1} of ${totalSlides}`}
                        sizes={sizes}
                        srcSet={slide.srcSet}
                        className="property-gallery-image"
                      />
                    </div>
                  ))}
                </div>
                {totalSlides > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label={`Previous image of ${property.name}`}
                      className="property-arrow left prop-card-slider__arrow prop-card-slider__arrow--left"
                      onClick={showPrevSlide}
                    >
                      <span className="property-arrow-icon" aria-hidden="true">
                        <ArrowLeft size={16} strokeWidth={2} />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Next image of ${property.name}`}
                      className="property-arrow right prop-card-slider__arrow prop-card-slider__arrow--right"
                      onClick={showNextSlide}
                    >
                      <span className="property-arrow-icon" aria-hidden="true">
                        <ArrowRight size={16} strokeWidth={2} />
                      </span>
                    </button>
                  </>
                )}
              </div>
            </div>
            <div className="property-content">
              <div className="property-card-head">
                <Link href={detailPath} onClick={handleOpen} className="property-name-link w-inline-block">
                  {variant === 'home' ? (
                    <h3 className="property-name">{property.name}</h3>
                  ) : (
                    <h2 className="property-name">{property.name}</h2>
                  )}
                </Link>
                <div className="property-location-row">
                  <img
                    loading="lazy"
                    src="/images/6ad5f0689b764b5bab687967_maps-and-flags.png"
                    alt=""
                    className="property-icon property-icon--loc"
                  />
                  <p className="property-loc">{property.location}</p>
                </div>
              </div>

              <div className="property-text-card__tags property-card-tags">
                {property.rooms && (
                  <span className="property-text-card__tag">
                    <img
                      loading="lazy"
                      src="/images/6849015224030513cdc67ac9_Property%20Icon-3.svg"
                      alt=""
                      className="property-icon"
                    />
                    <span>{property.rooms}</span>
                  </span>
                )}
                {property.sqft && (
                  <span className="property-text-card__tag">
                    <img
                      loading="lazy"
                      src="/images/6849015224030513cdc67ac5_Property%20Icon-1.svg"
                      alt=""
                      className="property-icon"
                    />
                    <span>{property.sqft}</span>
                  </span>
                )}
              </div>

              <div className="property-price-box property-card-footer">
                <p className={`property-price${isOngoing ? ' property-price--location' : ''}`}>
                  {property.price}
                </p>
                {property.sublabel && <p className="property-price-info">{property.sublabel}</p>}
                {property.rera && <p className="property-price-info property-rera">{property.rera}</p>}
              </div>
            </div>
          </>
        )}
        <Link href={detailPath} onClick={handleOpen} className="primary-button card w-inline-block">
          <div className="primary-button-flex property">
            <div className="primary-button-text-wrap">
              <div className="primary-button-text">View Details</div>
              <div className="primary-button-text-hover">View Details</div>
            </div>
            <div className="primary-button-arrow-wrapper">
              <div className="primary-button-arrow-wrap">
                <img
                  loading="lazy"
                  src="/images/69e723100025a4ae58731b6a_0.svg"
                  alt=""
                  className="primary-button-arrow dark"
                />
                <img
                  loading="lazy"
                  src="/images/69e723100025a4ae58731b6a_0.svg"
                  alt=""
                  className="primary-button-arrow-hover"
                />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}

export function PropertiesListingSection({
  onCategoryChange,
}: {
  onCategoryChange?: (category: string) => void;
}) {
  const pathname = usePathname() || '/';
  const params = useParams<{ slug?: string }>();
  const slug = typeof params?.slug === 'string' ? params.slug : undefined;

  const isDetailRoute = pathname.startsWith('/property/') && Boolean(slug);
  const routeProperty = isDetailRoute ? findPropertyBySlug(slug) : undefined;
  const [inlineSlug, setInlineSlug] = useState<string | null>(null);
  const inlineProperty = !isDetailRoute && inlineSlug ? findPropertyBySlug(inlineSlug) : undefined;
  const selectedProperty = routeProperty ?? inlineProperty;
  const [query, setQuery] = useState('');
  const detailRef = useRef<HTMLDivElement>(null);

  const initialCat =
    !isDetailRoute && (slug || pathname.startsWith('/category/'))
      ? normalizeCategorySlug(slug || pathname.replace('/category/', ''))
      : 'all';
  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [lightbox, setLightbox] = useState<{
    items: { src: string; label: string }[];
    index: number;
  } | null>(null);

  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 640) setCardsPerView(1);
      else if (window.innerWidth < 992) setCardsPerView(2);
      else setCardsPerView(3);
    };
    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, []);

  useEffect(() => {
    setCarouselIdx(0);
    setActiveSlideIdx(0);
    setLightbox(null);
    setInlineSlug(null);
    setQuery('');
    if (isDetailRoute) {
      // Open a project at its hero banner (project name, details and photo).
      const toTop = () => window.scrollTo({ top: 0, behavior: 'auto' });
      toTop();
      // Next.js resets scroll after navigation; make sure the hero is what stays in view.
      const t1 = window.setTimeout(toTop, 120);
      return () => window.clearTimeout(t1);
    }
    if (slug) {
      setActiveCategory(normalizeCategorySlug(slug));
    } else if (pathname === '/properties' || pathname === '/projects') {
      setActiveCategory('all');
    }
  }, [slug, pathname, isDetailRoute]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const mobileFilterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMobileFilterOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (mobileFilterRef.current && !mobileFilterRef.current.contains(e.target as Node)) {
        setIsMobileFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isMobileFilterOpen]);

  // Filters and search work in place: the page, banner and scroll position stay put.
  const handleFilterClick = (categorySlug: string) => {
    setActiveCategory(categorySlug);
    setQuery('');
    setIsMobileFilterOpen(false);
    onCategoryChange?.(categorySlug);
  };

  useEffect(() => {
    if (!inlineSlug) return;
    const el = detailRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, [inlineSlug]);

  const isAll = activeCategory === 'all';
  const searchTokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const isSearching = searchTokens.length > 0;
  const visibleProperties = isSearching
    ? PROPERTIES_DATA.filter((p) => {
        const hay = [p.name, p.location, p.price, p.badge, p.categorySlug, p.slug.replace(/-/g, ' ')]
          .join(' ')
          .toLowerCase();
        return searchTokens.every((tok) => hay.includes(tok));
      })
    : isAll
      ? PROPERTIES_DATA
      : PROPERTIES_DATA.filter((p) => p.categorySlug === activeCategory);

  const otherProperties = routeProperty
    ? PROPERTIES_DATA.filter((p) => p.slug !== routeProperty.slug)
    : [];
  const maxCarouselIdx = Math.max(0, otherProperties.length - cardsPerView);
  const safeCarouselIdx = Math.min(carouselIdx, maxCarouselIdx);

  const detailGalleryItems = selectedProperty
    ? selectedProperty.slides.map((s, idx) => ({
        src: s.src,
        label: `${selectedProperty.name} — View ${idx + 1} · Artist’s impression`,
      }))
    : [];
  const safeSlideIdx = selectedProperty
    ? Math.min(activeSlideIdx, selectedProperty.slides.length - 1)
    : 0;

  return (
    <section className="section home-properties-section projects-listing">
      <div className="w-layout-blockcontainer container w-container">
        {selectedProperty && (
          <div className="prop-detail" ref={detailRef}>
            <div className="prop-detail__top">
              {routeProperty ? (
                <Link href="/properties" className="prop-detail__back">
                  ← All Projects
                </Link>
              ) : (
                <button
                  type="button"
                  className="prop-detail__back"
                  onClick={() => setInlineSlug(null)}
                >
                  ← All Projects
                </button>
              )}
              <span className="prop-detail__status">{selectedProperty.handover}</span>
            </div>

            {/* One template for every project: gallery, overview, specifications, highlights, actions, floor plans. */}
            <div
              className={`prop-detail__hero-grid prop-detail__hero-grid--project${
                selectedProperty.credits?.length ? ' prop-detail__hero-grid--detailed' : ''
              }${selectedProperty.brochure ? ' prop-detail__hero-grid--long' : ''}`}
            >
              {selectedProperty.slides.length > 0 ? (
                <div className="prop-detail__gallery-wrap">
                  <button
                    type="button"
                    className="prop-detail__main-stage"
                    onClick={() => setLightbox({ items: detailGalleryItems, index: safeSlideIdx })}
                    aria-label={`Zoom ${selectedProperty.name} image`}
                  >
                    <img
                      src={selectedProperty.slides[safeSlideIdx].src}
                      alt={`${selectedProperty.name}, ${selectedProperty.location} — artist’s impression ${safeSlideIdx + 1} of ${selectedProperty.slides.length}`}
                      className="prop-detail__main-img"
                    />
                    <span className="render-caption">Artist’s impression</span>
                    <span className="prop-detail__zoom-pill">Click to Zoom</span>
                  </button>
                  <div className="prop-detail__thumbs">
                    {selectedProperty.slides.map((s, i) => (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => setActiveSlideIdx(i)}
                        className={`prop-detail__thumb${i === safeSlideIdx ? ' is-active' : ''}`}
                        aria-label={`Show image ${i + 1}`}
                      >
                        <img
                          src={s.src}
                          alt=""
                          className="prop-detail__thumb-img"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="prop-detail__soon">
                  <p className="prop-detail__soon-title">{selectedProperty.name}</p>
                  <p className="prop-detail__soon-text">Project images will be shared soon</p>
                </div>
              )}

              <div className="prop-detail__info">
                <p className="prop-detail__loc">Project Overview &amp; Specifications</p>
                <p className="prop-detail__overview">{selectedProperty.overview}</p>

                <div className="prop-detail__specs">
                  <div>
                    <span className="prop-detail__spec-label">Configuration</span>
                    <span className="prop-detail__spec-val">{selectedProperty.rooms || TO_BE_ANNOUNCED}</span>
                  </div>
                  <div>
                    <span className="prop-detail__spec-label">Super built-up area</span>
                    <span className="prop-detail__spec-val">{selectedProperty.sqft || TO_BE_ANNOUNCED}</span>
                  </div>
                  {selectedProperty.carpetArea && (
                    <div>
                      <span className="prop-detail__spec-label">Carpet area</span>
                      <span className="prop-detail__spec-val">{selectedProperty.carpetArea}</span>
                    </div>
                  )}
                  <div>
                    <span className="prop-detail__spec-label">Project Scale</span>
                    <span className="prop-detail__spec-val">{selectedProperty.scale || TO_BE_ANNOUNCED}</span>
                  </div>
                  <div>
                    <span className="prop-detail__spec-label">Status</span>
                    <span className="prop-detail__spec-val">{selectedProperty.handover}</span>
                  </div>
                  <div className="prop-detail__spec--ids">
                    <span className="prop-detail__spec-label">TG-RERA</span>
                    <SpecLines lines={(selectedProperty.rera || '—').replace(/^TG-RERA:\s*/, '').split(' · ')} />
                  </div>
                  <div className="prop-detail__spec--ids">
                    <span className="prop-detail__spec-label">Building permission</span>
                    <SpecLines lines={selectedProperty.permission ?? [TO_BE_ANNOUNCED]} />
                  </div>
                  {selectedProperty.reraCompletion && (
                    <div>
                      <span className="prop-detail__spec-label">
                        {selectedProperty.categorySlug === 'ongoing' ? 'RERA completion date' : 'Possession'}
                      </span>
                      <span className="prop-detail__spec-val">{selectedProperty.reraCompletion}</span>
                    </div>
                  )}
                  {selectedProperty.expectedHandover && (
                    <div>
                      <span className="prop-detail__spec-label">Expected handover</span>
                      <span className="prop-detail__spec-val">{selectedProperty.expectedHandover}</span>
                    </div>
                  )}
                  <div className="prop-detail__spec--wide">
                    <span className="prop-detail__spec-label">Location</span>
                    <span className="prop-detail__spec-val">{selectedProperty.address || selectedProperty.location}</span>
                  </div>
                  {selectedProperty.credits?.map((c) => (
                    <div key={c.role}>
                      <span className="prop-detail__spec-label">{c.role}</span>
                      <span className="prop-detail__spec-val">{c.name}</span>
                    </div>
                  ))}
                  {selectedProperty.banks && selectedProperty.banks.length > 0 && (
                    <div>
                      <span className="prop-detail__spec-label">Home loans approved by</span>
                      <span className="prop-detail__spec-val">{selectedProperty.banks.join(' · ')}</span>
                    </div>
                  )}
                </div>

                <div className="prop-detail__chips">
                  {selectedProperty.highlights.map((h) => (
                    <span key={h} className="prop-detail__chip">
                      {h}
                    </span>
                  ))}
                </div>

                <div className="prop-detail__actions">
                  <Link href="/contact-us" className="prop-detail__btn-primary">
                    Schedule a Site Visit →
                  </Link>
                  <a
                    href={projectMapUrl(selectedProperty)}
                    target="_blank"
                    rel="noreferrer"
                    className="prop-detail__btn-secondary"
                  >
                    Open in Google Maps
                  </a>
                  {selectedProperty.brochure && (
                    <a
                      href={selectedProperty.brochure}
                      target="_blank"
                      rel="noreferrer"
                      download
                      className="prop-detail__btn-secondary"
                    >
                      Download Brochure
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div
              className={
                selectedProperty.unitMix?.length && selectedProperty.amenities?.length ? 'prop-extra__pair' : undefined
              }
            >
              {selectedProperty.unitMix && selectedProperty.unitMix.length > 0 && (
                <div className="prop-detail__plans prop-extra">
                  <div className="prop-detail__plans-header">
                    <h3 className="prop-detail__plans-title">Unit Mix</h3>
                    <span className="prop-detail__plans-hint">Typical floor · saleable area</span>
                  </div>
                  <div className="prop-extra__table-wrap">
                    <table className="prop-extra__table">
                      <thead>
                        <tr>
                          <th scope="col">Flat No.</th>
                          <th scope="col">Type</th>
                          <th scope="col">Facing</th>
                          <th scope="col">Saleable area</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedProperty.unitMix.map((u) => (
                          <tr key={u.flat}>
                            <td>{u.flat}</td>
                            <td>{u.type}</td>
                            <td>{u.facing}</td>
                            <td>{u.size}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {selectedProperty.amenities && selectedProperty.amenities.length > 0 && (
                <div className="prop-detail__plans prop-extra">
                  <div className="prop-detail__plans-header">
                    <h3 className="prop-detail__plans-title">Amenities</h3>
                  </div>
                  <ul className="prop-extra__amenities">
                    {selectedProperty.amenities.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {selectedProperty.specifications && selectedProperty.specifications.length > 0 && (
              <div className="prop-detail__plans prop-extra">
                <div className="prop-detail__plans-header">
                  <h3 className="prop-detail__plans-title">Specifications</h3>
                </div>
                <div className="prop-extra__specs">
                  {specColumns(selectedProperty.specifications).map((cards) => (
                    <div key={cards[0].group.title} className="prop-extra__spec-col">
                      {cards.map(({ group, order }) => (
                        <div
                          key={group.title}
                          className="prop-extra__nearby-group prop-extra__spec-group"
                          style={{ order }}
                        >
                          <p className="prop-extra__nearby-title">{group.title}</p>
                          <ul>
                            {group.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedProperty.videos && selectedProperty.videos.length > 0 && (
              <div className="prop-detail__plans prop-extra">
                <div className="prop-detail__plans-header">
                  <h3 className="prop-detail__plans-title">Walkthrough</h3>
                  <span className="prop-detail__plans-hint">Artist’s impression</span>
                </div>
                <div className="prop-extra__videos">
                  {selectedProperty.videos.map((v) => (
                    <figure key={v.src} className="prop-extra__video">
                      <video controls preload="none" playsInline poster={v.poster} src={v.src} />
                      <figcaption>{v.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {selectedProperty.nearby && selectedProperty.nearby.length > 0 && (
              <div className="prop-detail__plans prop-extra">
                <div className="prop-detail__plans-header">
                  <h3 className="prop-detail__plans-title">Nearby</h3>
                  <span className="prop-detail__plans-hint">Distance in km · approx. drive time</span>
                </div>
                <div className="prop-extra__nearby">
                  {selectedProperty.nearby.map((g) => (
                    <div key={g.label} className="prop-extra__nearby-group">
                      <p className="prop-extra__nearby-title">{g.label}</p>
                      <ul>
                        {g.items.map(([place, km, min]) => (
                          <li key={place}>
                            <span>{place}</span>
                            <span className="prop-extra__nearby-dist">
                              {km} km · {min} min
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* A single plan shares the row with the enquiry form instead of sitting alone in the middle. */}
            <div
              className={routeProperty && (selectedProperty.floorPlans?.length ?? 0) <= 1 ? 'prop-extra__pair' : undefined}
            >
              {selectedProperty.floorPlans && selectedProperty.floorPlans.length > 0 ? (
                <div className="prop-detail__plans">
                  <div className="prop-detail__plans-header">
                    <h3 className="prop-detail__plans-title">Floor Plans &amp; Master Layout</h3>
                    <span className="prop-detail__plans-hint">Click any plan to view full size</span>
                  </div>
                  <div className="prop-detail__plans-grid">
                    {selectedProperty.floorPlans.map((plan, idx) => (
                      <button
                        key={plan.src}
                        type="button"
                        className="prop-detail__plan-card"
                        onClick={() =>
                          setLightbox({
                            items: selectedProperty.floorPlans ?? [],
                            index: idx,
                          })
                        }
                      >
                        <div className="prop-detail__plan-img-box">
                          <img
                            src={plan.src}
                            alt={plan.label}
                            className="prop-detail__plan-img"
                            loading="lazy"
                          />
                          <span className="prop-detail__plan-zoom">Zoom Plan</span>
                        </div>
                        <p className="prop-detail__plan-label">{plan.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="prop-detail__plans">
                  <div className="prop-detail__plans-header">
                    <h3 className="prop-detail__plans-title">Floor Plans &amp; Master Layout</h3>
                    <span className="prop-detail__plans-hint">
                      {selectedProperty.categorySlug === 'upcoming'
                        ? 'Floor plans will be shared soon.'
                        : 'Contact us for the floor plans of this project.'}
                    </span>
                  </div>
                  <div className="prop-detail__plans-grid">
                    <div className="prop-detail__plan-card prop-detail__plan-card--empty">
                      <div className="prop-detail__plan-img-box">
                        <span className="prop-detail__plan-empty">
                          {selectedProperty.categorySlug === 'upcoming' ? 'Coming soon' : 'Available on request'}
                        </span>
                      </div>
                      <p className="prop-detail__plan-label">Typical Floor Plan</p>
                    </div>
                  </div>
                </div>
              )}

              {routeProperty && <ProjectEnquiry projectName={routeProperty.name} />}
            </div>
          </div>
        )}

        {routeProperty ? (
          <div className="prop-carousel">
            <div className="prop-carousel__header">
              <div>
                <p className="prop-detail__loc">Continue Exploring</p>
                <h3 className="prop-carousel__title">Other Saanvi Communities</h3>
              </div>
              <div className="prop-carousel__arrows">
                <button
                  type="button"
                  aria-label="Previous projects"
                  className="prop-carousel__arrow-btn"
                  disabled={safeCarouselIdx === 0}
                  onClick={() => setCarouselIdx((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft size={18} strokeWidth={1.8} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next projects"
                  className="prop-carousel__arrow-btn"
                  disabled={safeCarouselIdx >= maxCarouselIdx}
                  onClick={() => setCarouselIdx((i) => Math.min(maxCarouselIdx, i + 1))}
                >
                  <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="prop-carousel__viewport">
              <div
                role="list"
                className="prop-carousel__track"
                style={{
                  transform: `translate3d(-${(safeCarouselIdx * 100) / cardsPerView}%, 0, 0)`,
                }}
              >
                {otherProperties.map((property) => (
                  <div
                    key={property.slug}
                    className="prop-carousel__slide"
                    style={{ flex: `0 0 ${100 / cardsPerView}%` }}
                  >
                    <PropertyCard property={property} variant="properties" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="prop-toolbar">
            <div className="prop-filters" role="navigation" aria-label="Filter projects by category">
              <Link
                href="/properties"
                aria-current={isAll ? 'page' : undefined}
                className={`prop-filter-btn${isAll ? ' is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleFilterClick('all');
                }}
              >
                <span>All Projects</span>
                <span className="prop-filter-count">{PROPERTIES_DATA.length}</span>
              </Link>
              {CATEGORY_LINKS.map((cat) => {
                const catSlug = cat.to.replace('/category/', '');
                const active = activeCategory === catSlug;
                const count = PROPERTIES_DATA.filter((p) => p.categorySlug === catSlug).length;
                return (
                  <Link
                    key={cat.to}
                    href={cat.to}
                    aria-current={active ? 'page' : undefined}
                    className={`prop-filter-btn${active ? ' is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleFilterClick(catSlug);
                    }}
                  >
                    <span>{cat.label}</span>
                    <span className="prop-filter-count">{count}</span>
                  </Link>
                );
              })}
            </div>
            <div className="prop-mobile-filter" ref={mobileFilterRef}>
              {(() => {
                const activeLabel = isAll
                  ? 'All Projects'
                  : CATEGORY_LINKS.find((c) => c.to.replace('/category/', '') === activeCategory)
                      ?.label ?? 'All Projects';
                const activeCount = isAll
                  ? PROPERTIES_DATA.length
                  : PROPERTIES_DATA.filter((p) => p.categorySlug === activeCategory).length;
                return (
                  <>
                    <button
                      type="button"
                      className={`prop-mobile-select-btn${isMobileFilterOpen ? ' is-open' : ''}`}
                      aria-expanded={isMobileFilterOpen}
                      aria-haspopup="listbox"
                      onClick={() => setIsMobileFilterOpen((prev) => !prev)}
                    >
                      <span className="prop-mobile-select-text">
                        Projects: <strong>{activeLabel}</strong> ({activeCount})
                      </span>
                      <ChevronDown
                        className={`prop-mobile-select-chevron${isMobileFilterOpen ? ' is-open' : ''}`}
                        size={14}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </button>
                    {isMobileFilterOpen && (
                      <ul
                        className="prop-mobile-dropdown"
                        role="listbox"
                        aria-label="Project categories"
                      >
                        <li role="option" aria-selected={isAll}>
                          <button
                            type="button"
                            className={`prop-mobile-option${isAll ? ' is-active' : ''}`}
                            onClick={() => handleFilterClick('all')}
                          >
                            <span>All Projects</span>
                            <span className="prop-mobile-option-count">
                              {PROPERTIES_DATA.length}
                            </span>
                          </button>
                        </li>
                        {CATEGORY_LINKS.map((cat) => {
                          const catSlug = cat.to.replace('/category/', '');
                          const active = activeCategory === catSlug;
                          const count = PROPERTIES_DATA.filter(
                            (p) => p.categorySlug === catSlug
                          ).length;
                          return (
                            <li key={cat.to} role="option" aria-selected={active}>
                              <button
                                type="button"
                                className={`prop-mobile-option${active ? ' is-active' : ''}`}
                                onClick={() => handleFilterClick(catSlug)}
                              >
                                <span>{cat.label}</span>
                                <span className="prop-mobile-option-count">{count}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </>
                );
              })()}
            </div>
            <div className="prop-search">
              <Search size={16} strokeWidth={1.8} aria-hidden="true" className="prop-search__icon" />
              <input
                type="text"
                className="prop-search__input"
                placeholder="Search projects"
                aria-label="Search projects"
                autoComplete="off"
                enterKeyHint="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setQuery('');
                }}
              />
              {query && (
                <button
                  type="button"
                  className="prop-search__clear"
                  aria-label="Clear search"
                  onClick={() => setQuery('')}
                >
                  <X size={14} strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </div>
            </div>
            {visibleProperties.length > 0 ? (
              isAll || isSearching ? (
                (() => {
                  const mediaProperties = visibleProperties.filter((p) => p.slides.length > 0);
                  const upcomingTextProperties = visibleProperties.filter((p) => p.slides.length === 0);
                  return (
                    <div className="w-dyn-list">
                      {mediaProperties.length > 0 && (
                        <div role="list" className="property-grid w-dyn-items">
                          {mediaProperties.map((property) => (
                            <PropertyCard
                              key={property.slug}
                              property={property}
                              variant="properties"
                            />
                          ))}
                        </div>
                      )}
                      {upcomingTextProperties.length > 0 && (
                        <div role="list" className="property-grid property-grid--upcoming-row w-dyn-items">
                          {upcomingTextProperties.map((property) => (
                            <PropertyCard
                              key={property.slug}
                              property={property}
                              variant="properties"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <div className="w-dyn-list">
                  <div role="list" className="property-grid w-dyn-items">
                    {visibleProperties.map((property) => (
                      <PropertyCard
                              key={property.slug}
                              property={property}
                              variant="properties"
                            />
                    ))}
                  </div>
                </div>
              )
            ) : isSearching ? (
              <div className="prop-search-empty" role="status" aria-live="polite">
                <p className="prop-search-empty__title">No projects found</p>
                <p className="prop-search-empty__text">
                  Try a project name or a location such as Kokapet, Narsingi or Manchirevula.
                </p>
                <button type="button" className="prop-search-empty__btn" onClick={() => setQuery('')}>
                  Clear search
                </button>
              </div>
            ) : (
              (() => {
                const comingSoon = {
                  status: 'Upcoming · Coming Soon',
                  eyebrow: 'Saanvi Infra Properties',
                  title: 'New Community Launching Soon',
                  description:
                    'Architectural master plans for this community are currently underway. Connect with our advisory team for pre-launch details or explore our active gated enclaves.',
                  image: '/images/saanvi/pages/get-a-quote.jpg',
                  specs: [
                    { label: 'Location', value: 'Kokapet · Narsingi · Manchirevula' },
                    { label: 'Standards', value: 'HMDA & TG-RERA Compliant' },
                    { label: 'Status', value: 'Pre-Launch · Coming Soon' },
                    { label: 'Advisory', value: 'Early Access Open' },
                  ],
                };
                return (
                  <div className="prop-detail prop-detail--upcoming" role="status" aria-live="polite">
                    <div className="prop-detail__top">
                      <Link href="/properties" className="prop-detail__back">
                        ← All Projects
                      </Link>
                      <span className="prop-detail__status">{comingSoon.status}</span>
                    </div>

                    <div className="prop-detail__hero-grid">
                      <div className="prop-detail__main-stage prop-detail__main-stage--static">
                        <img
                          src={comingSoon.image}
                          alt={comingSoon.title}
                          className="prop-detail__main-img"
                        />
                      </div>

                      <div className="prop-detail__info">
                        <div>
                          <p className="prop-detail__loc">{comingSoon.eyebrow}</p>
                          <h2 className="prop-detail__title prop-detail__title--upcoming">
                            {comingSoon.title}
                          </h2>
                        </div>
                        <p className="prop-detail__overview">{comingSoon.description}</p>

                        <div className="prop-detail__specs">
                          {comingSoon.specs.map((spec) => (
                            <div key={spec.label}>
                              <span className="prop-detail__spec-label">{spec.label}</span>
                              <span className="prop-detail__spec-val">{spec.value}</span>
                            </div>
                          ))}
                        </div>

                        <div className="prop-detail__actions">
                          <Link href="/contact-us" className="prop-detail__btn-primary">
                            Enquire for Pre-Launch →
                          </Link>
                          <Link href="/properties" className="prop-detail__btn-secondary">
                            Explore Active Projects
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()
            )}
          </>
        )}

        {lightbox && lightbox.items[lightbox.index] && (
          <div
            className="prop-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.items[lightbox.index].label}
            onClick={() => setLightbox(null)}
          >
            <div className="prop-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="prop-lightbox__close"
                aria-label="Close zoom view"
                onClick={() => setLightbox(null)}
              >
                ×
              </button>

              <div className="prop-lightbox__stage">
                {lightbox.items.length > 1 && (
                  <button
                    type="button"
                    className="prop-lightbox__nav prop-lightbox__nav--prev"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? { ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }
                          : null
                      )
                    }
                  >
                    ‹
                  </button>
                )}

                <ZoomableImage
                  key={lightbox.items[lightbox.index].src}
                  src={lightbox.items[lightbox.index].src}
                  alt={lightbox.items[lightbox.index].label}
                  className="prop-lightbox__img"
                />

                {lightbox.items.length > 1 && (
                  <button
                    type="button"
                    className="prop-lightbox__nav prop-lightbox__nav--next"
                    aria-label="Next image"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.items.length } : null
                      )
                    }
                  >
                    ›
                  </button>
                )}
              </div>

              <div className="prop-lightbox__caption">
                <span>{lightbox.items[lightbox.index].label}</span>
                {lightbox.items.length > 1 && (
                  <span className="prop-lightbox__counter">
                    {lightbox.index + 1} / {lightbox.items.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
