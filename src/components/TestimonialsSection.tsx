'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import './testimonials-redesign.css';

interface TestimonialItem {
  id: string;
  projectTag: string;
  text: string;
  name: string;
  initials: string;
  designation: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'ravi',
    projectTag: 'Supportive Team',
    text: 'I’ve purchased the flat in Saanvi on Road No. 22. The builder Madhu garu is nice and very cooperative of the asks around the construction. His team Seshu garu, Manohar were very helpful during the sales and were available for any queries about the properties, providing the required documents etc. Overall it is a good experience.',
    name: 'Ravi Chandra',
    initials: 'RC',
    designation: 'Home Owner',
  },
  {
    id: 'venkat',
    projectTag: 'Elevation & Finishing',
    text: 'I bought a flat in Saanvi Infra Properties Advaitha Homes. Excellent construction! I have seen so many properties in Alkapur township, but I haven’t seen this type of elevation and finishing. Mr. Madhu garu is one of the best builders.',
    name: 'Vemulapalli Venkat',
    initials: 'VV',
    designation: 'Home Owner · Saanvi Advaitha',
  },
  {
    id: 'prudhvi',
    projectTag: 'Delivered On Time',
    text: 'I purchased a 3 BHK flat in Saanvi Ayla Homes, Puppalguda, Hyderabad. The construction quality is excellent, and Builder Mr. Madhu garu and Sales Manager Seshu garu, Manohar and bank side Kiran and Ranadeep was very professional and delivered on time. Highly appreciate, highly reliable and trustworthy on “Saanvi Infra Properties”.',
    name: 'Prudhvi Chowhan',
    initials: 'PC',
    designation: 'Home Owner · Saanvi Ayla',
  },
  {
    id: 'panitha',
    projectTag: 'Smooth Experience',
    text: 'I recently bought a flat through Saanvi Infra. The builder, Madhu garu, was very friendly and helpful during the whole process. He responded well to any requests about the construction. His team, Seshu garu and Manohar, were also very supportive. They answered all my questions and gave all the documents on time. Overall, it was a good and smooth experience.',
    name: 'Chowdary Panitha',
    initials: 'CP',
    designation: 'Home Owner',
  },
  {
    id: 'sowjanya',
    projectTag: 'Worth the Price',
    text: 'The quality of construction is outstanding, and the sales persons Seshu garu and Manohar are very cooperative in the ongoing process. Quality and worth for price. We’re happy to have our 1st together home with Saanvi Infra Properties.',
    name: 'Sowjanya Tangella',
    initials: 'ST',
    designation: 'Home Owner',
  },
  {
    id: 'srimukhi',
    projectTag: 'On-Time Handover',
    text: 'We have bought a flat in Saanvi Infra Properties. Madhu, the owner is a gem of a person. He has handed over our flat on time even when there were multiple lockdowns due to COVID. The construction quality is so good. We have a happy and lovable home because of Saanvis. 100% reliable and trustworthy!',
    name: 'Srimukhi Syamala',
    initials: 'SS',
    designation: 'Home Owner · Saanvi Athena',
  },
  {
    id: 'naresh',
    projectTag: 'Quality Construction',
    text: 'We have purchased a flat from Mr. Madhu, Saanvi Properties. The quality is really good and the material used was of high quality. He is a genuine builder. I have referred this to one of my best friends.',
    name: 'Kokkula Naresh',
    initials: 'KN',
    designation: 'Home Owner · Saanvi Athena',
  },
  {
    id: 'ramaraju',
    projectTag: 'Repeat Investor',
    text: 'I was skeptical to invest in a flat with Saanvi initially, but when I met Mr. Madhu my perception changed and after he showed the completed projects there was no second thought. Invested in a flat and referred my friends and relatives too—very reliable, transparent and committed builder in Hyderabad.',
    name: 'Rama Raju',
    initials: 'RR',
    designation: 'Property Investor · Saanvi Avigna',
  },
  {
    id: 'ramakrishna',
    projectTag: 'Build Quality',
    text: 'I am very happy to have a flat in Saanvi. They have maintained very good quality in building each and every part of the apartment with trusted, high-grade materials.',
    name: 'Rama Krishna',
    initials: 'RK',
    designation: 'Home Owner',
  },
];

const STAR_INDICES = [0, 1, 2, 3, 4];

export function TestimonialsSection({
  variant = 'home',
}: {
  variant?: 'home' | 'properties';
}) {
  const [pageIdx, setPageIdx] = useState(0);
  const [perPage, setPerPage] = useState(3);

  useEffect(() => {
    const syncPerPage = () => {
      if (window.innerWidth < 640) setPerPage(1);
      else if (window.innerWidth <= 1024) setPerPage(2);
      else setPerPage(3);
    };
    syncPerPage();
    window.addEventListener('resize', syncPerPage);
    return () => window.removeEventListener('resize', syncPerPage);
  }, []);

  const total = TESTIMONIALS.length;
  const count = Math.min(perPage, total);
  const safePageIdx = pageIdx % total;
  const visibleItems = Array.from(
    { length: count },
    (_, k) => TESTIMONIALS[(safePageIdx + k) % total],
  );
  const goPrev = () => setPageIdx((p) => (p - 1 + total) % total);
  const goNext = () => setPageIdx((p) => (p + 1) % total);

  return (
    <section
      className={`section abt-testimonials${variant === 'properties' ? ' abt-testimonials--compact' : ''}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="abt-testimonials__inner">
        <div className="abt-testimonials__header">
          <div>
            <div className="abt-testimonials__pill">
              <div className="abt-testimonials__pill-dot">
                <img src="/images/6ac4a1873c3838069f5e8736_icon.svg" alt="" />
              </div>
              <p className="abt-testimonials__pill-text">Our Customers Say</p>
            </div>
            <h2 id="testimonials-heading" className="abt-testimonials__title">
              Voices From Our Homeowners
            </h2>
          </div>

          <p className="abt-testimonials__lead">
            Real stories from 250+ happy families living across Saanvi Infra Properties communities in Kokapet, Narsingi, and Alkapur Township.
          </p>
        </div>

        <div className="abt-testimonials__grid" role="list">
          {visibleItems.map((item) => (
            <article key={item.id} className="abt-testimonials__card" role="listitem">
              <div>
                <div className="abt-testimonials__card-top">
                  <div className="abt-testimonials__stars" aria-label="5 out of 5 stars">
                    {STAR_INDICES.map((i) => (
                      <Star
                        key={i}
                        size={15}
                        fill="currentColor"
                        stroke="none"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="abt-testimonials__tag">{item.projectTag}</span>
                </div>
              </div>

              <p className="abt-testimonials__quote">&ldquo;{item.text}&rdquo;</p>

              <footer className="abt-testimonials__author">
                <span className="abt-testimonials__avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <div className="abt-testimonials__author-meta">
                  <p className="abt-testimonials__name">{item.name}</p>
                  <p className="abt-testimonials__designation">{item.designation}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>

        {total > count && (
          <div className="abt-testimonials__nav" aria-label="Testimonial pagination">
            <button
              type="button"
              className="abt-testimonials__arrow"
              aria-label="Previous testimonial"
              onClick={goPrev}
            >
              <ChevronLeft size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>

            <div className="abt-testimonials__dots" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={i === safePageIdx}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`abt-testimonials__dot${i === safePageIdx ? ' is-active' : ''}`}
                  onClick={() => setPageIdx(i)}
                />
              ))}
            </div>

            <button
              type="button"
              className="abt-testimonials__arrow"
              aria-label="Next testimonial"
              onClick={goNext}
            >
              <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
