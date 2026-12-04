import './about-story-redesign.css';

const STATS = [
  {
    num: '13',
    suffix: '+ Yrs',
    label: 'Delivering quality HMDA & TG-RERA homes in Hyderabad since 2012',
  },
  {
    num: '500',
    suffix: '+ Families',
    label: 'Happy homeowners across Kokapet, Narsingi, Manchirevula & Alkapur Township',
  },
  {
    num: '600',
    suffix: 'K+ Sft',
    label: '6,00,000+ sq. ft. delivered across 15+ completed residential developments',
  },
  {
    num: '150',
    suffix: 'K+ Sft',
    label: '1,50,000+ sq. ft. active development led by Saanvi Altius, Avigna & Altrix',
  },
];

const IMAGES = [
  {
    src: '/images/saanvi/projects/saanvi-altius/elevation-view_1.webp',
    alt: 'Saanvi Altius — Flagship 3 BHK Gated Community in Kokapet',
    tall: true,
  },
  {
    src: '/images/saanvi/projects/saanvi-sri-nilayam/saanvi-sri-nilayam-elevation-scaled.webp',
    alt: 'Saanvi Sri Nilayam beside Allu Studios, Kokapet',
    tall: false,
  },
  {
    src: '/images/saanvi/projects/saanvi-avigna-homes/saanvi-avigna-homes-feature.webp',
    alt: 'Saanvi Avigna Homes in Manchirevula, Narsingi',
    tall: false,
  },
];

export function AboutStorySection() {
  return (
    <section className="section abt-story">
      <div className="abt-story__inner">
        {/* ── LEFT COLUMN ── */}
        <div className="abt-story__left">
          <div className="abt-story__pill">
            <div className="abt-story__pill-dot">
              <img src="/images/6ac4a1873c3838069f5e8736_icon.svg" alt="" />
            </div>
            <p className="abt-story__pill-text">About Saanvi</p>
          </div>

          <h2 className="abt-story__heading">
            Building Inspiring Spaces With Quality &amp; On-Time Commitment
          </h2>

          <p className="abt-story__body">
            Incorporated in 2012 by a dynamic and driven team, Saanvi Infra Properties has established a trusted reputation across West Hyderabad. Every residential community we plan and execute adheres strictly to HMDA and TG-RERA norms—combining thoughtful architecture, durable craftsmanship, and punctual handovers.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#183860]/12 bg-white p-5">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-[#B88848] mb-2">
                Our Vision
              </span>
              <p className="text-[14.5px] leading-relaxed text-[#444] mb-0">
                To be a reputed property developer recognised for delivering sustainable and affordable living spaces with high standards of construction—creating environmentally responsible, socially equitable communities.
              </p>
            </div>
            <div className="rounded-2xl border border-[#183860]/12 bg-white p-5">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-[#B88848] mb-2">
                Our Mission
              </span>
              <p className="text-[14.5px] leading-relaxed text-[#444] mb-0">
                To deliver living spaces on time with quality construction at competitive prices—creating homes that are functional, refined, and enrich our residents&apos; everyday well-being.
              </p>
            </div>
          </div>

          <div className="abt-story__stats">
            {STATS.map((s) => (
              <div key={s.num + s.suffix} className="abt-story__stat">
                <p className="abt-story__stat-num">
                  {s.num}
                  <span>{s.suffix}</span>
                </p>
                <p className="abt-story__stat-label">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN — image collage ── */}
        <div className="abt-story__right">
          {IMAGES.map((img) => (
            <div
              key={img.src}
              className={`abt-story__img-wrap${img.tall ? ' abt-story__img-wrap--tall' : ''}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
