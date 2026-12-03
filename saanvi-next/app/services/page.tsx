import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { servicesData } from "@/data/pages";
import { partnerBrands } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JointDevBanner } from "@/components/sections/JointDevBanner";

export const metadata: Metadata = {
  title: "Services & Joint Development",
  description:
    "End-to-end residential development services: land acquisition, architectural design, construction management, amenities, sales advisory, and Joint Development.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-alabaster">
        <div className="absolute inset-0">
          <Image
            src={servicesData.heroImage}
            alt="Construction planning and engineering materials"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 to-navy" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
            Capabilities
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold sm:text-5xl">
            {servicesData.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-alabaster/85">
            {servicesData.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="2026 Company Profile"
          title="Six Pillars of Residential Delivery"
          subtitle={servicesData.overviewLead}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col rounded-2xl border border-border-subtle bg-surface-card p-6"
            >
              <span className="font-heading text-3xl font-semibold text-brass">
                {pillar.number}
              </span>
              <h3 className="mt-3 font-heading text-xl font-semibold text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                {pillar.summary}
              </p>
              <ul className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-xs font-medium text-ink">
                {pillar.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-brass shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="joint-development" className="scroll-mt-24">
        <JointDevBanner />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Quality Materials"
          title="Trusted Brand Partners"
          subtitle="Verified structural, MEP, elevator, and finish brands specified in our projects."
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {partnerBrands.map((b) => (
            <div
              key={b.name}
              className="rounded-xl border border-border-subtle bg-white p-4 text-center"
            >
              <div className="relative mx-auto h-10 w-24">
                <Image
                  src={b.logo}
                  alt={b.name}
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
              <p className="mt-2 text-xs font-semibold text-navy">{b.name}</p>
              <p className="text-[11px] text-navy/65">{b.category}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
