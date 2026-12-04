'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, HardHat, Ruler, Star, Users, type LucideIcon } from 'lucide-react';

interface StatCardConfig {
  target: number;
  suffix: string;
  label: string;
  description: string;
  icon: LucideIcon;
  variant: 'light' | 'dark';
  badge?: string;
}

const AUTHOR_AVATARS = [
  { src: '/images/saanvi/pages/naresh-testimonial.jpeg' },
  { src: '/images/saanvi/pages/ramaraju-testimonial.jpg' },
  { src: '/images/69e9e6a9e0392815c0a32cca_3.avif' },
  { src: '/images/69e9e6a6782c6deb7cb4d09d_4.avif' },
  { src: '/images/69e9e6a7f57e9021ae28555e_5.avif' },
];

const STAT_CARDS: StatCardConfig[] = [
  {
    target: 13,
    suffix: '+',
    label: 'Years Experience',
    description: 'Delivering quality homes in Hyderabad since 2012.',
    icon: Building2,
    variant: 'light',
  },
  {
    target: 500,
    suffix: '+',
    label: 'Happy Customers',
    description: 'Families across Kokapet, Narsingi & Alkapur Township.',
    icon: Users,
    variant: 'light',
  },
  {
    target: 600,
    suffix: 'K+',
    label: 'Sq. Ft. Developed',
    description: 'Boutique and gated homes handed over on schedule.',
    icon: Ruler,
    variant: 'light',
  },
  {
    target: 150,
    suffix: 'K+',
    label: 'Sq. Ft. Underway',
    description: 'Saanvi Altius, Avigna & Altrix.',
    icon: HardHat,
    variant: 'dark',
    badge: 'Ongoing',
  },
];

const COUNT_DURATION_MS = 1500;

export function HomeTrackRecordSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimatedRef = useRef(false);
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => STAT_CARDS.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setIsVisible(true);

      if (prefersReducedMotion) {
        setCounts(STAT_CARDS.map((card) => card.target));
        return;
      }

      const startTime = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - startTime) / COUNT_DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(STAT_CARDS.map((card) => Math.round(card.target * eased)));

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setCounts(STAT_CARDS.map((card) => card.target));
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    if (prefersReducedMotion) {
      runAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="track-record"
      aria-labelledby="track-record-heading"
      className="relative overflow-hidden bg-[#FAF8F4] py-16 md:py-20 lg:py-[120px]"
    >
      {/* Subtle decorative geometric grid behind content on tablet & desktop */}
      <img
        src="/images/69e9e5be5cf71b73608b601a_Union.avif"
        loading="lazy"
        alt=""
        aria-hidden="true"
        className="hidden md:block pointer-events-none select-none absolute bottom-6 left-0 z-0 max-w-[440px] opacity-[0.06]"
      />

      <div className="page-wide relative z-10 mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-10 lg:gap-16">
          {/* Left Column: Tight Editorial Header, Supporting Line, CTA & Trust Row */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#B88848]" aria-hidden="true" />
              <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.18em] text-[#B88848]">
                OUR TRACK RECORD
              </span>
            </div>

            <h2
              id="track-record-heading"
              className="font-display text-[clamp(36px,4vw,56px)] leading-[1.1] font-normal tracking-[-0.02em] text-[#0F2744] mb-4"
            >
              <span className="block">Building Inspiring Spaces</span>
              <span className="block text-[#B88848]">Since 2012</span>
            </h2>

            <p className="font-sans text-[16px] leading-[1.6] text-[#4A5568] max-w-[420px] mb-6">
              HMDA &amp; TG-RERA compliant homes across Kokapet, Narsingi and Alkapur Township.
            </p>

            <Link
              href="/projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0F2744] px-7 py-3.5 font-sans text-[15px] font-medium text-white no-underline shadow-[0_6px_18px_rgba(15,39,68,0.16)] transition-all duration-200 hover:bg-[#183860] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88848]"
            >
              <span>View Our Projects</span>
              <ArrowRight
                size={16}
                strokeWidth={1.8}
                className="text-[#D4A76A] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <div className="mt-8 pt-6 w-full max-w-[420px] border-t border-[#E7E1D6] flex flex-wrap items-center gap-3.5">
              <div className="flex items-center -space-x-2.5 shrink-0" aria-hidden="true">
                {AUTHOR_AVATARS.map((avatar, i) => (
                  <img
                    key={i}
                    src={avatar.src}
                    loading="lazy"
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-[#FAF8F4] object-cover shadow-xs"
                  />
                ))}
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-[#B88848] text-[#B88848]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-sans text-[14px] font-medium text-[#10243E] m-0 leading-snug">
                  Trusted by 500+ families
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 2x2 Stat Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 auto-rows-fr">
            {STAT_CARDS.map((card, index) => {
              const Icon = card.icon;
              const isDark = card.variant === 'dark';

              return (
                <div
                  key={card.label}
                  className={`h-full transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                  style={{ transitionDelay: isVisible ? `${index * 80}ms` : '0ms' }}
                >
                  <article
                    className={`h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between border transition-all duration-200 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
                      isDark
                        ? 'bg-[#0F2744] border-[#1E3F6B] shadow-[0_10px_28px_rgba(15,39,68,0.16)] hover:border-[#B88848] hover:shadow-[0_16px_34px_rgba(15,39,68,0.24)]'
                        : 'bg-white border-[#E7E1D6] shadow-[0_4px_20px_rgba(15,39,68,0.04)] hover:border-[#B88848] hover:shadow-[0_12px_30px_rgba(15,39,68,0.08)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                          isDark
                            ? 'bg-[#B88848]/20 border border-[#B88848]/35 text-[#E2B87D]'
                            : 'bg-[#B88848]/12 text-[#B88848]'
                        }`}
                      >
                        <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                      </span>

                      {card.badge ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B88848]/20 border border-[#B88848]/40 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E2B87D]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#E2B87D]" aria-hidden="true" />
                          {card.badge}
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-6">
                      <p
                        className={`font-display text-[clamp(44px,4vw,60px)] font-normal leading-none tracking-normal [font-variant-numeric:proportional-nums] whitespace-nowrap mb-2 ${
                          isDark ? 'text-white' : 'text-[#0F2744]'
                        }`}
                      >
                        {counts[index]}
                        {card.suffix}
                      </p>

                      <h3
                        className={`font-sans text-[13px] font-semibold uppercase tracking-[0.14em] leading-snug mb-2 ${
                          isDark ? 'text-[#E2B87D]' : 'text-[#B88848]'
                        }`}
                      >
                        {card.label}
                      </h3>

                      <p
                        className={`font-sans text-[15px] leading-[1.55] m-0 ${
                          isDark ? 'text-[#FAF8F4]/80' : 'text-[#5A6472]'
                        }`}
                      >
                        {card.description}
                      </p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
