"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, MessageSquare } from "lucide-react";
import type { Project } from "@/data/types";
import { formatSqftRange } from "@/lib/links";
import { getGsap } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useEnquiry } from "@/components/layout/EnquiryContext";

export function FeaturedProjectsScroll({ projects }: { projects: Project[] }) {
  const { openDrawer } = useEnquiry();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    // Pinned horizontal scroll on desktop (>= 768px) when reduced-motion is off;
    // vertical stack on mobile (< 768px) and reduced motion.
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - wrapper.clientWidth + 32);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 88px",
            end: () => `+=${Math.max(400, getScrollDistance())}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });

        ScrollTrigger.refresh();
      }
    );

    return () => mm.revert();
  }, [projects.length]);

  return (
    <section className="bg-surface-muted/60 py-16 overflow-x-clip">
      <div
        ref={wrapperRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading
          eyebrow="Featured Residences"
          title="Explore Our Communities"
          subtitle="Spacious 2 & 3 BHK residences across Kokapet, Narsingi, Manchirevula, and Peeramcheru."
          actions={
            <Button href="/projects" variant="secondary" size="md">
              View All Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
        />

        {/* Vertical stack on mobile (< md); horizontal flex track on desktop (>= md) */}
        <div
          ref={trackRef}
          className="mt-10 flex flex-col gap-6 md:flex-row md:gap-6 md:will-change-transform"
        >
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-card transition-colors hover:border-brass/60 md:w-[370px] lg:w-[400px] md:shrink-0"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted block"
              >
                <Image
                  src={project.heroImage}
                  alt={`${project.name} — ${project.microMarket}`}
                  fill
                  sizes="(max-width: 767px) 100vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/80 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs font-medium text-alabaster">
                  <MapPin className="h-3.5 w-3.5 text-brass shrink-0" aria-hidden="true" />
                  <span className="truncate">{project.microMarket}</span>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="font-heading text-xl font-semibold text-ink hover:text-brass transition-colors">
                    {project.name}
                  </h3>
                </Link>
                <p className="mt-1 text-sm text-ink-muted">{project.propertyType}</p>

                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-border-subtle pt-4 text-xs">
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-ink-muted">
                      Configuration
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ink">
                      {project.configurations.join(" / ") || "On Request"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-ink-muted">
                      Sizes
                    </dt>
                    <dd className="mt-0.5 font-semibold text-ink tabular-nums">
                      {formatSqftRange(project.unitSizesSqft)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center gap-2 pt-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-subtle px-3.5 py-2.5 text-sm font-semibold text-ink hover:border-brass hover:text-brass transition-colors min-h-11"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openDrawer(project.name)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brass px-3.5 py-2.5 text-sm font-semibold text-navy hover:bg-[#a6813d] transition-colors min-h-11 cursor-pointer"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
