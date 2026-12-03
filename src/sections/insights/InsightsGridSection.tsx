'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Search } from 'lucide-react';
import './insights-section.css';

export type BlogCategory = 'All' | 'Market Trends' | 'Buyer Guide' | 'Architecture & Specs' | 'Delivered Landmarks';

export interface InsightArticle {
  slug: string;
  readTime: string;
  date: string;
  category: Exclude<BlogCategory, 'All'>;
  title: string;
  summary: string;
  body: string[];
  image: string;
  srcSet: string;
}

const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Market Trends',
  'Buyer Guide',
  'Architecture & Specs',
  'Delivered Landmarks',
];

const ARTICLES_PER_PAGE = 3;

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'kokapet-narsingi-west-hyderabad-growth-corridor',
    readTime: '5 min read',
    date: '2026',
    category: 'Market Trends',
    title: 'Why Kokapet & Narsingi Lead West Hyderabad Luxury Living',
    summary:
      'From 5-minute ORR connectivity and Neopolis IT hubs to premier international schools, discover why Kokapet–Narsingi commands long-term value.',
    body: [
      'Positioned beside Neopolis, the Outer Ring Road, and the Financial District, Kokapet and Narsingi have emerged as Hyderabad’s most sought-after residential destinations for families and professionals.',
      'Since 2012, Saanvi Infra Properties has delivered 15 residential projects across Kokapet, Narsingi, Manchirevula, and Alkapur Township—totaling over 600,000+ sq. ft. of completed space.',
      'With flagship launches like Saanvi Altius (TG-RERA: P02400009567) alongside Avigna, Altrix, Anvaya, and Antalya, homeowners enjoy low-density neighborhood serenity paired with rapid workplace and airport connectivity.',
    ],
    image: '/images/saanvi/projects/saanvi-altius/elevation-view_1.jpg',
    srcSet: '/images/saanvi/projects/saanvi-altius/elevation-view_1.jpg 1200w',
  },
  {
    slug: 'saanvi-altius-signature-living-kokapet-narsingi',
    readTime: '6 min read',
    date: '2026',
    category: 'Architecture & Specs',
    title: 'Inside Saanvi Altius: 15-Floor Signature 3 BHK Living',
    summary:
      'Explore the corner-plot architecture, clubhouse leisure decks, and 2,330–2,430 Sft floor plans behind Saanvi Infra Properties’ flagship residential launch.',
    body: [
      'Planned along 40 ft and 60 ft corner avenues in the Kokapet / Narsingi corridor, Saanvi Altius brings 80 exclusive 3 BHK residences ranging from 2,330 to 2,430 sq. ft.',
      'Every home is engineered for cross-ventilation, Vaastu alignment, expansive sit-out balconies, and zero wasted corridor space, complemented by swimming pool, gym, indoor games, and landscaped open greens.',
      'Backed by TG-RERA registration (P02400009567) and structural design by Udbhava Architects & Design G Engineers, Altius embodies our founding promise: Trust, It’s What We Build.',
    ],
    image: '/images/saanvi/projects/saanvi-altius/swimming-pool.jpg',
    srcSet: '/images/saanvi/projects/saanvi-altius/swimming-pool.jpg 1200w',
  },
  {
    slug: 'definitive-homebuyer-checklist-tg-rera-communities',
    readTime: '5 min read',
    date: '2026',
    category: 'Buyer Guide',
    title: 'The Homebuyer Checklist for TG-RERA Approved Communities',
    summary:
      'Every statutory verification step—from active TG-RERA registration IDs and HMDA sanctions to clean title documentation across West Hyderabad.',
    body: [
      'Confirming statutory compliance is essential before reserving an under-construction residence. Buyers should verify HMDA building sanctions alongside official Telangana RERA registration numbers.',
      'Saanvi Infra Properties maintains transparent TG-RERA disclosures across our ongoing portfolio—including Saanvi Altius (P02400009567), Saanvi Altrix Homes (P02400010399 / P02400010435), Saanvi Anvaya Homes (P02400009258), Saanvi Antalya Homes (P02400007820 / P02400007869), and Saanvi Arena Homes (P02400008864).',
      'Visit our headquarters at Saanvi Sri Nilayam beside Allu Studios, Kokapet to review full approval dockets, floor plans, and clear legal titles with our advisory team.',
    ],
    image: '/images/saanvi/pages/get-a-quote.jpg',
    srcSet: '/images/saanvi/pages/get-a-quote.jpg 1200w',
  },
  {
    slug: 'material-quality-associated-brands-saanvi-homes',
    readTime: '4 min read',
    date: '2026',
    category: 'Architecture & Specs',
    title: 'Built to Endure: The 15 Material Brands Inside Every Saanvi Home',
    summary:
      'Why Saanvi Infra Properties partners with UltraTech, Finolex, Jaquar, Grohe, Schindler, Legrand, and Asian Paints across every square foot.',
    body: [
      'A lasting home starts with uncompromising structural and finishing partners. From UltraTech, Bharathi, and Penna cement with Shree and Radha TMT steel at the structural core, durability is engineered from foundation to terrace.',
      'Inside each residence, residents experience Varmora & Qutone flooring, Jaquar, Grohe & Cera sanitaryware, Finolex wiring, Legrand modular switches, Schindler high-speed elevators, and Birla White & Asian Paints finishes.',
      'Combined with experienced in-house supervision led by Founder Madhu Saddukuti and Partner Madhavi Saddikuti, our material standards ensure lasting value well beyond handover.',
    ],
    image: '/images/saanvi/pages/construction_hat_materials.jpg',
    srcSet: '/images/saanvi/pages/construction_hat_materials.jpg 1200w',
  },
  {
    slug: 'manchirevula-osman-sagar-boutique-living',
    readTime: '4 min read',
    date: '2026',
    category: 'Market Trends',
    title: 'Osman Sagar Road & Manchirevula: Boutique Calm Meets Urban Speed',
    summary:
      'Why families seeking low-density 20-unit communities like Saanvi Altrix Homes and Arena Homes are choosing Osman Sagar Road and Puppalaguda.',
    body: [
      'While mega high-rise clusters continue expanding, discerning families increasingly value low-density boutique apartments with fewer neighbors, generous light, and peaceful surroundings.',
      'Projects such as Saanvi Altrix Homes (20 units, 1,977 Sft) and Saanvi Arena Homes (20 units, 2,025–2,030 Sft) pair private-floor layouts with modern club amenities right along Osman Sagar Road and Narsingi.',
      'Residents reach the Outer Ring Road, Financial District, and Gachibowli in under 15 minutes while returning home to breezy greenery.',
    ],
    image: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-homes-feature.jpg',
    srcSet: '/images/saanvi/projects/saanvi-altrix-homes/saanvi-altrix-homes-feature.jpg 1200w',
  },
  {
    slug: 'thirteen-years-fifteen-delivered-landmarks',
    readTime: '5 min read',
    date: '2026',
    category: 'Delivered Landmarks',
    title: '13+ Years & 15 Completed Communities: A Record of On-Time Delivery',
    summary:
      'From Saanvi Aurelia and Sri Nilayam in Kokapet to Sparrow Nest in Alkapur Township, look back at the communities entrusted to 500+ happy families.',
    body: [
      'Since 2012, Saanvi Infra Properties has built its reputation on a straightforward principle: honor commitments on schedule and stand behind every brick laid.',
      'Across 15 delivered landmarks—including Saanvi Aurelia, Saanvi Sri Nilayam, Saanvi Athena, Saanvi Auroville, Saanvi Avasa, Saanvi Harmony, and Saanvi Sparrow Nest—over 500 families now call our developments home.',
      'With 600K+ sq. ft. delivered and 150K+ sq. ft. under active development, we invite you to meet existing residents and inspect our completed craftsmanship firsthand.',
    ],
    image: '/images/saanvi/projects/saanvi-aurelia/saanvi-aurelia-aerial-view.jpg',
    srcSet: '/images/saanvi/projects/saanvi-aurelia/saanvi-aurelia-aerial-view.jpg 1200w',
  },
];

export function BlogCard({
  article,
  variant = 'insights',
}: {
  article: InsightArticle;
  variant?: 'home' | 'insights';
}) {
  const sizes =
    variant === 'home' ? '100vw' : '(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px';
  return (
    <div role="listitem" className="w-dyn-item blog-item-col">
      <Link
        data-animate="blog-slide-in-up"
        href={`/blogs/${article.slug}`}
        className="blog-box w-inline-block"
      >
        <div className="blog-image-box">
          <div className="parallax-wrapper">
            <img
              src={article.image}
              loading="lazy"
              alt={article.title}
              sizes={sizes}
              srcSet={article.srcSet}
              className="parallax-image"
            />
          </div>
          <div className="blog-read-box">
            <img
              src="/images/69e7373d29fe8702ef3a3758_Vector.svg"
              loading="lazy"
              alt=""
              className="blog-read-icon"
            />
            <p className="blog-read-text">{article.readTime}</p>
          </div>
        </div>
        <div className="blog-content">
          <p className="blog-date">
            {article.category} · {article.date}
          </p>
          {variant === 'home' ? (
            <h3 className="blog-title">{article.title}</h3>
          ) : (
            <h2 className="blog-title">{article.title}</h2>
          )}
        </div>
        <div className="primary-button blog">
          <div className="primary-button-flex">
            <div className="primary-button-text-wrap">
              <div className="primary-button-text">Read More</div>
              <div className="primary-button-text-hover">Read More</div>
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
                  className="primary-button-arrow-hover dark"
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export function InsightsGridSection() {
  const pathname = usePathname() || '/';
  const params = useParams<{ slug?: string }>();
  const slug = typeof params?.slug === 'string' ? params.slug : undefined;
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [isCatMenuOpen, setIsCatMenuOpen] = useState(false);
  const catMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isCatMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setIsCatMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isCatMenuOpen]);

  const selectedArticle =
    (pathname.startsWith('/insights/') || pathname.startsWith('/blogs/')) && slug
      ? INSIGHT_ARTICLES.find((a) => a.slug === slug)
      : undefined;

  const baseArticles = selectedArticle
    ? INSIGHT_ARTICLES.filter((a) => a.slug !== selectedArticle.slug)
    : INSIGHT_ARTICLES;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const filteredArticles = selectedArticle
    ? baseArticles
    : baseArticles.filter((article) => {
        const catMatch = activeCategory === 'All' || article.category === activeCategory;
        if (!catMatch) return false;
        if (!trimmedQuery) return true;
        return (
          article.title.toLowerCase().includes(trimmedQuery) ||
          article.summary.toLowerCase().includes(trimmedQuery) ||
          article.category.toLowerCase().includes(trimmedQuery)
        );
      });

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const gridArticles = selectedArticle
    ? filteredArticles
    : filteredArticles.slice((safePage - 1) * ARTICLES_PER_PAGE, safePage * ARTICLES_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory, slug]);

  useEffect(() => {
    if (selectedArticle) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedArticle]);

  return (
    <section className="section insight">
      <div className="w-layout-blockcontainer container w-container">
        {selectedArticle && (
          <article className="ins-reader">
            <div className="ins-reader__top">
              <Link href="/blogs" className="ins-reader__back">
                ← All Blogs
              </Link>
              <span className="ins-reader__pill">
                {selectedArticle.category} · {selectedArticle.date} · {selectedArticle.readTime}
              </span>
            </div>

            <div className="ins-reader__grid">
              <div className="ins-reader__img-wrap">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="ins-reader__img"
                />
              </div>

              <div className="ins-reader__content">
                <div className="ins-reader__body">
                  {selectedArticle.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="ins-reader__actions">
                  <Link href="/contact-us" className="ins-reader__btn-primary">
                    <span>Schedule a Site Visit</span>
                    <span className="ins-reader__btn-arrow" aria-hidden="true">
                      <ArrowRight size={14} strokeWidth={1.7} />
                    </span>
                  </Link>
                  <Link href="/properties" className="ins-reader__btn-secondary">
                    <span>Explore Projects</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        )}

        {selectedArticle ? (
          <h2 className="ins-more-heading">More Articles &amp; Market Guides</h2>
        ) : (
          <div className="ins-toolbar" aria-label="Filter and search blogs">
            <div className="ins-categories" role="tablist" aria-label="Blog categories">
              {BLOG_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                const count =
                  category === 'All'
                    ? INSIGHT_ARTICLES.length
                    : INSIGHT_ARTICLES.filter((a) => a.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`ins-cat-btn${active ? ' is-active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{category}</span>
                    <span className="ins-cat-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="ins-mobile-filter" ref={catMenuRef}>
              <button
                type="button"
                className={`ins-mobile-select-btn${isCatMenuOpen ? ' is-open' : ''}`}
                aria-expanded={isCatMenuOpen}
                aria-haspopup="listbox"
                onClick={() => setIsCatMenuOpen((prev) => !prev)}
              >
                <span className="ins-mobile-select-text">
                  Category: <strong>{activeCategory}</strong> (
                  {activeCategory === 'All'
                    ? INSIGHT_ARTICLES.length
                    : INSIGHT_ARTICLES.filter((a) => a.category === activeCategory).length}
                  )
                </span>
                <ChevronDown
                  className={`ins-mobile-select-chevron${isCatMenuOpen ? ' is-open' : ''}`}
                  size={14}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
              {isCatMenuOpen && (
                <ul className="ins-mobile-dropdown" role="listbox" aria-label="Blog categories">
                  {BLOG_CATEGORIES.map((category) => {
                    const active = activeCategory === category;
                    const count =
                      category === 'All'
                        ? INSIGHT_ARTICLES.length
                        : INSIGHT_ARTICLES.filter((a) => a.category === category).length;
                    return (
                      <li key={category} role="option" aria-selected={active}>
                        <button
                          type="button"
                          className={`ins-mobile-option${active ? ' is-active' : ''}`}
                          onClick={() => {
                            setActiveCategory(category);
                            setIsCatMenuOpen(false);
                          }}
                        >
                          <span>{category}</span>
                          <span className="ins-mobile-option-count">{count}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="ins-search-wrap">
              <Search
                className="ins-search-icon"
                size={16}
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                type="search"
                className="ins-search-input"
                aria-label="Search blogs"
                placeholder="Search blogs (Kokapet, RERA, Altius...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        )}

        {gridArticles.length > 0 ? (
          <div className="w-dyn-list">
            <div role="list" className="blog-cms w-dyn-items">
              {gridArticles.map((article) => (
                <BlogCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        ) : (
          <div className="ins-empty" role="status">
            <p className="ins-empty__text">No articles matched your search or category filter.</p>
            <button
              type="button"
              className="ins-cat-btn is-active"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}

        {!selectedArticle && totalPages > 1 && (
          <nav className="ins-pagination" aria-label="Blog pagination">
            <button
              type="button"
              className="ins-page-btn"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                aria-current={pageNum === safePage ? 'page' : undefined}
                className={`ins-page-btn ins-page-btn--num${pageNum === safePage ? ' is-active' : ''}`}
                onClick={() => setCurrentPage(pageNum)}
              >
                {pageNum}
              </button>
            ))}
            <button
              type="button"
              className="ins-page-btn"
              disabled={safePage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
