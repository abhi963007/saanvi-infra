'use client';

import { useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, HelpCircle, Minus, Plus } from 'lucide-react';

interface FaqSectionProps {
  variant?: 'home' | 'about';
  ptZero?: boolean;
}

interface FaqItem {
  q: string;
  a: string;
  chips?: readonly string[];
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'Where is Saanvi Altius located and what configurations does it offer?',
    a: 'Saanvi Altius is our flagship gated 3 BHK residential community located in Kokapet (Puppalaguda / Narsingi border), Hyderabad. Spread across 4,547 sq. yards (2 Basements + Stilt + 11 Floors), it offers 80 East & West facing 3 BHK apartments ranging from 2,440 Sft to 2,800 Sft.',
    chips: [
      '4,547 Sq. Yards',
      '2B + Stilt + 11 Floors',
      '80 Apartments',
      '3 BHK · 2,440–2,800 Sft',
    ],
  },
  {
    q: 'Are Saanvi Infra Properties projects HMDA and TG-RERA approved?',
    a: 'Yes. Every ongoing and delivered community adheres strictly to HMDA & TG-RERA statutory norms—including Saanvi Altius (P02400010511), Saanvi Avigna Homes (P02400010424), Saanvi Altrix Homes (P02400010399 / P02400010435), Saanvi Anvaya Homes (P02400009258), and Saanvi Antalya Homes (P02400007820).',
  },
  {
    q: 'What construction materials and specifications are used in Saanvi homes?',
    a: 'All Saanvi residences feature RCC framed structures with Karimnagar red brick masonry, Radha/Shree TMT steel, UltraTech/Bharathi/Penna cement, 800x1600mm Varmora vitrified tiles, Grohe/Jaquar CP fittings, Finolex wiring, Legrand switchgear, Schindler/KONE lifts, solar fencing, and generator backup.',
  },
  {
    q: 'How can I schedule a site visit or connect with Saanvi Infra Properties?',
    a: 'You can submit an enquiry through our Contact page, call +91 99084 80222 / +91 90001 11485, or visit our Kokapet Headquarters at Flat No. 601, Saanvi Srinilayam, Beside Allu Studios, Kokapet, Hyderabad – 500075 (9:30 AM – 7:00 PM).',
  },
];

export function FaqSection({ variant: _variant = 'home', ptZero = false }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown') nextIdx = (idx + 1) % FAQ_ITEMS.length;
    else if (e.key === 'ArrowUp') nextIdx = (idx - 1 + FAQ_ITEMS.length) % FAQ_ITEMS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = FAQ_ITEMS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      document.getElementById(`faq-trigger-${nextIdx}`)?.focus();
    }
  };

  return (
    <section
      id="faqs"
      aria-labelledby="faq-sec-heading"
      className={`relative overflow-x-clip bg-[#FAF8F4] scroll-mt-[120px] ${
        ptZero ? 'pt-0 pb-[72px] lg:pb-[120px]' : 'py-[72px] lg:py-[120px]'
      }`}
    >
      <div className="page-wide mx-auto max-w-[1200px] px-6 lg:px-12">
        {/* Centered Header: 16px -> 16px -> 56px */}
        <header className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-white px-4 py-1.5 shadow-[0_2px_10px_rgba(15,39,68,0.04)] mb-4">
            <HelpCircle size={14} strokeWidth={1.8} className="text-[#B88848]" aria-hidden="true" />
            <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-[#183860]">
              FAQS
            </span>
          </div>

          <h2
            id="faq-sec-heading"
            className="font-display max-w-[760px] [text-wrap:balance] text-[clamp(32px,3.6vw,48px)] font-normal leading-[1.15] tracking-[-0.02em] text-[#0F2744] mb-4"
          >
            Questions Before You Make Your Move?
          </h2>

          <p className="font-sans max-w-[580px] text-[16px] leading-[1.6] text-[#5A6472] m-0">
            Clear answers on Kokapet &amp; Narsingi connectivity, TG-RERA approvals, construction specs, and Saanvi Altius bookings.
          </p>
        </header>

        {/* Main Content Grid: Desktop 4/8 top-aligned 40px gap; Mobile accordion first, card below */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-start gap-8 lg:gap-10">
          {/* Contact / Advisor Card (Desktop Left 4 cols sticky; <1024px below accordion, non-sticky) */}
          <aside className="order-2 lg:order-1 lg:col-span-4 lg:sticky lg:top-[120px] rounded-[20px] border border-[#E7E1D6] bg-white p-4 shadow-[0_8px_28px_rgba(15,39,68,0.05)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFECE4]">
              <Image
                src="/images/faq-advisor.webp"
                alt="Property advisor presenting residential floor plans to a couple in a sunlit modern Kokapet consultation lounge"
                fill
                sizes="(max-width: 1023px) 100vw, 360px"
                className="object-cover"
              />
            </div>

            <div className="px-2 pt-5 pb-2">
              <h3 className="font-display text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#0F2744] mb-2">
                Speak with Our Kokapet Desk
              </h3>

              <p className="font-sans text-[14.5px] leading-[1.6] text-[#5A6472] mb-5">
                Connect with our Kokapet advisory desk for Saanvi Altius floor plans, RERA documentation, or a guided site tour.
              </p>

              <Link
                href="/contact-us"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0F2744] px-6 py-3.5 font-sans text-[14.5px] font-medium text-white no-underline shadow-[0_6px_18px_rgba(15,39,68,0.16)] transition-all duration-200 hover:bg-[#183860] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88848]"
              >
                <span>Ask your Question</span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.8}
                  className="text-[#D4A76A] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/contact-us#site-visit"
                className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 font-sans text-[13.5px] font-medium text-[#183860] underline decoration-[#B88848]/60 underline-offset-4 transition-colors duration-200 hover:text-[#B88848] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88848]"
              >
                <Calendar size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Schedule a Site Visit</span>
              </Link>
            </div>
          </aside>

          {/* Accordion List (Desktop Right 8 cols; <1024px first) */}
          <div className="order-1 lg:order-2 lg:col-span-8 flex flex-col gap-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const triggerId = `faq-trigger-${idx}`;
              const panelId = `faq-panel-${idx}`;

              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-300 motion-reduce:transition-none ${
                    isOpen
                      ? 'bg-white border-[#B88848] shadow-[0_12px_32px_rgba(15,39,68,0.07)]'
                      : 'bg-white/75 border-[#E7E1D6] hover:bg-white hover:border-[#D4C7B0]'
                  }`}
                >
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                    onKeyDown={(e) => handleTriggerKeyDown(e, idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 sm:gap-6 rounded-2xl p-4 sm:p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B88848]"
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-sans text-[13px] font-semibold tracking-[0.06em] transition-colors duration-200 ${
                          isOpen
                            ? 'bg-[#B88848] text-white'
                            : 'bg-[#EFECE4] text-[#183860]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[16px] sm:text-[18px] font-semibold leading-[1.4] tracking-[-0.01em] text-[#0F2744]">
                        {item.q}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#0F2744] border-[#0F2744] text-white'
                          : 'bg-white border-[#E2DACB] text-[#183860]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={16} strokeWidth={1.9} />
                      ) : (
                        <Plus size={16} strokeWidth={1.9} />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="px-4 pb-5 sm:pl-[80px] sm:pr-[88px] sm:pb-7">
                        <p className="font-sans max-w-[65ch] text-[16px] leading-[1.75] text-[#444950] m-0">
                          {item.a}
                        </p>

                        {item.chips && item.chips.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.chips.map((chip) => (
                              <span
                                key={chip}
                                className="inline-flex items-center rounded-full border border-[#E7E1D6] bg-[#FAF8F4] px-3 py-1 font-sans text-[12.5px] font-medium text-[#183860]"
                              >
                                {chip}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
