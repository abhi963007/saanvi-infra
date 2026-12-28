import './page-banner-hero.css';

interface PageBannerSectionProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  image?: string;
  singleLine?: boolean;
  /** On tablet and phone, show only the title (the details are repeated right below). */
  hideMetaOnSmall?: boolean;
  /** Plain banner for projects without their own renders yet (never show another project's building). */
  imagesComingSoon?: boolean;
}

const DEFAULT_SUBTITLES: Record<string, string> = {
  'About Us': 'Trust, It’s What We Build — 14+ Years Across West Hyderabad',
  Properties: 'Explore TG-RERA & HMDA registered luxury residences across Kokapet, Narsingi & Manchirevula.',
  'Projects':
    'Explore ongoing, upcoming, and 13 delivered residential projects across Kokapet, Narsingi & Manchirevula.',
  Gallery: 'Explore architectural elevations, amenity decks, and completed landmarks across Kokapet & Narsingi.',
  Insights: 'Market perspectives, TG-RERA checklists, and architectural notes across Kokapet & Narsingi.',
  Blogs: 'Insights, Real Estate Trends & Kokapet–Narsingi Market Analysis.',
  'Contact Us': 'Visit our Kokapet headquarters or connect directly with our advisory team.',
  'Channel Partner': 'Register as a Saanvi Infra Properties channel partner and grow with our West Hyderabad portfolio.',
  Careers: 'Grow your career with a West Hyderabad builder trusted by families since 2012.',
  Disclaimer: 'Important legal disclosures, project representation terms, and TG-RERA compliance notices.',
  'Privacy Policy': 'How Saanvi Infra Properties collects, safeguards, and uses your inquiry information.',
};

const PAGE_HERO_IMAGES: Record<string, string> = {
  'About Us': '/images/heroes/about-hero.webp',
  Properties: '/images/heroes/projects-hero.webp',
  'Projects': '/images/heroes/projects-hero.webp',
  Gallery: '/images/heroes/gallery-hero.webp',
  Insights: '/images/heroes/blogs-hero.webp',
  Blogs: '/images/heroes/blogs-hero.webp',
  'Contact Us': '/images/heroes/contact-hero.webp',
  'Channel Partner': '/images/heroes/contact-hero.webp',
  Careers: '/images/heroes/about-hero.webp',
  Disclaimer: '/images/heroes/about-hero.webp',
  'Privacy Policy': '/images/heroes/contact-hero.webp',
};

const PAGE_HERO_VIDEOS: Record<string, string> = {
  'About Us': '/video/about-hero.mp4',
  Properties: '/video/project-hero.mp4',
  Projects: '/video/project-hero.mp4',
  Gallery: '/video/gallery-hero.mp4',
  Insights: '/video/blog-hero.mp4',
  Blogs: '/video/blog-hero.mp4',
  'Contact Us': '/video/contact-hero.mp4',
  Careers: '/video/about-hero.mp4',
  Disclaimer: '/video/about-hero.mp4',
  'Privacy Policy': '/video/contact-hero.mp4',
};

const FALLBACK_VIDEO = '/video/project-hero.mp4';

const FALLBACK_POSTER = '/images/heroes/projects-hero.webp';

export function PageBannerSection({
  title,
  subtitle,
  eyebrow,
  image,
  singleLine = false,
  hideMetaOnSmall = false,
  imagesComingSoon = false,
}: PageBannerSectionProps) {
  const resolvedSubtitle = subtitle ?? DEFAULT_SUBTITLES[title] ?? '';
  const resolvedImage = image || PAGE_HERO_IMAGES[title] || FALLBACK_POSTER;
  // Pages with their own image (single property / article) keep the still photo.
  const resolvedVideo = image || imagesComingSoon ? undefined : PAGE_HERO_VIDEOS[title] || FALLBACK_VIDEO;
  const isWideWrap = singleLine || title.length > 18;
  const titleModifierClass = singleLine
    ? ' page-hero__title--single'
    : title.length > 38
      ? ' page-hero__title--article'
      : title.length > 18
        ? ' page-hero__title--project'
        : '';

  return (
    <section className={`page-hero${hideMetaOnSmall ? ' page-hero--hide-meta-small' : ''}`}>
      <div key={title} className="page-hero__box">
        {imagesComingSoon ? (
          <p className="page-hero__soon">Images coming soon</p>
        ) : (
          <img
            className="page-hero__video"
            src={resolvedImage}
            alt={title}
            loading="eager"
          />
        )}
        {!imagesComingSoon && resolvedImage.startsWith('/images/saanvi/projects/') && (
          <span className="render-caption">Artist’s impression</span>
        )}
        {resolvedVideo && (
          <video
            key={resolvedVideo}
            className="page-hero__video page-hero__video--clip"
            src={resolvedVideo}
            poster={resolvedImage}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            disablePictureInPicture
            tabIndex={-1}
          />
        )}
        <div className="page-hero__shade" />
        <div className="page-hero__content">
          <div
            className={`page-hero__text-wrap${
              singleLine
                ? ' page-hero__text-wrap--single'
                : isWideWrap
                  ? ' page-hero__text-wrap--wide'
                  : ''
            }`}
          >
            {eyebrow && (
              <span className={`page-hero__eyebrow${singleLine ? ' page-hero__eyebrow--single' : ''}`}>
                {eyebrow}
              </span>
            )}
            {resolvedSubtitle && (
              <p className={`page-hero__subtitle${singleLine ? ' page-hero__subtitle--single' : ''}`}>
                {resolvedSubtitle}
              </p>
            )}
            <div className={`page-hero__title-mask${/[JQ]/i.test(title) ? ' page-hero__title-mask--descender' : ''}`}>
              <h1
                className={`page-hero__title${titleModifierClass}`}
                style={
                  singleLine
                    ? ({ '--hero-title-chars': Math.max(16, title.length) } as React.CSSProperties)
                    : undefined
                }
              >
                {title}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
