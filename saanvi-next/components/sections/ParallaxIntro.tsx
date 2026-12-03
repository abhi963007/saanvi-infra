"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutData, homeData } from "@/data/pages";
import { getGsap } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ParallaxIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    if (!section || !media) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        media,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border-subtle bg-navy shadow-xl">
            <div ref={mediaRef} className="absolute -inset-6">
              <Image
                src={aboutData.heroImage}
                alt="Saanvi Infra Properties residential development in West Hyderabad"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/45 to-transparent p-6 text-alabaster">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                Since 2012
              </p>
              <p className="mt-1 font-heading text-lg font-semibold">
                West Hyderabad Residential Craft
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <SectionHeading
            eyebrow="West Hyderabad Specialists"
            title={homeData.introTitle}
            subtitle={homeData.introBody}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {homeData.housingCategories.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group rounded-2xl border border-border-subtle bg-surface-card p-5 transition-all hover:border-brass hover:shadow-md"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                  {cat.subtitle}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-semibold text-ink group-hover:text-brass transition-colors">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {cat.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink group-hover:text-brass">
                  Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
