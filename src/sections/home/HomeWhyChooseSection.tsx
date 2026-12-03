import { Check } from 'lucide-react';
import './home-why-choose.css';

const STRATEGIC_PILLARS = [
  {
    num: '01',
    title: 'Strategic Location',
    text: 'Thoughtfully chosen addresses in Kokapet, Narsingi, Manchirevula & Alkapur Township with swift links to the Financial District & ORR.',
  },
  {
    num: '02',
    title: 'Experience & Affordability',
    text: 'Over 13 years since 2012 delivering luxury 3 BHK residences at transparent, competitive pricing with lasting asset value.',
  },
  {
    num: '03',
    title: 'Modern Living',
    text: '100% Vaastu-compliant layouts designed for maximum natural light, cross-ventilation, privacy, and contemporary family life.',
  },
  {
    num: '04',
    title: 'Uncompromising Quality',
    text: 'HMDA & TG-RERA compliant engineering using RCC frames, Karimnagar red brick, TMT steel, and trusted architectural finishes.',
  },
];

const CONSOLIDATED_VALUES = [
  {
    title: 'Aspiring Future-Ready Vision',
    text: 'Scaling from boutique neighbourhood landmarks to flagship gated communities like Saanvi Altius in Kokapet.',
  },
  {
    title: '100% Statutory Compliance',
    text: 'Every development follows strict HMDA layout sanctions and transparent TG-RERA registrations.',
  },
  {
    title: 'Renowned Architectural Partners',
    text: 'Collaborating with Design G Architects and Udbhava Architects for refined elevations and functional floor plans.',
  },
  {
    title: 'On-Time Handover Discipline',
    text: '15+ completed residential communities delivered across West Hyderabad—including uninterrupted pandemic-era handovers.',
  },
  {
    title: 'Curated Materials & Fittings',
    text: 'Built with UltraTech/Bharathi cement, Varmora tiles, Grohe/Jaquar sanitaryware, Finolex wiring, and Legrand switchgear.',
  },
  {
    title: 'Direct Promoter Accountability',
    text: 'Personal site-visit guidance, clear documentation, and post-possession support led by Founder Madhu Saddukuti.',
  },
];

export function HomeWhyChooseSection() {
  return (
    <section className="section home-why-section" aria-labelledby="home-why-heading">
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
            <p className="section-subtitle">Why Choose Us</p>
          </div>
          <h2 id="home-why-heading" className="section-title">
            Why Choose Saanvi Infra Properties
          </h2>
          <p className="home-why-lead">
            An aspiring future-ready developer crafting boutique &amp; gated residences across Kokapet, Narsingi, and Manchirevula on four enduring pillars.
          </p>
        </div>

        <div className="home-pillars-grid">
          {STRATEGIC_PILLARS.map((pillar) => (
            <article key={pillar.num} className="home-pillar-card">
              <div className="home-pillar-top">
                <span className="home-pillar-num">{pillar.num}</span>
                <span className="home-pillar-line" aria-hidden="true" />
              </div>
              <h3 className="home-pillar-title">{pillar.title}</h3>
              <p className="home-pillar-text">{pillar.text}</p>
            </article>
          ))}
        </div>

        <div className="home-values-grid" aria-label="Saanvi Construction Advantages">
          {CONSOLIDATED_VALUES.map((item) => (
            <div key={item.title} className="home-value-card">
              <span className="home-value-check" aria-hidden="true">
                <Check size={14} strokeWidth={2} />
              </span>
              <div className="home-value-body">
                <h4 className="home-value-title">{item.title}</h4>
                <p className="home-value-text">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
