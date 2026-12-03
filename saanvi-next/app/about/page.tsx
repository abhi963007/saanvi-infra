import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Compass, ShieldCheck, Users } from "lucide-react";
import { aboutData, homeData } from "@/data/pages";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/sections/StatCounter";
import { JointDevBanner } from "@/components/sections/JointDevBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Saanvi Infra Properties — delivering HMDA and TG-RERA compliant residential communities across West Hyderabad since 2012.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-alabaster">
        <div className="absolute inset-0">
          <Image
            src={aboutData.heroImage}
            alt="Saanvi Infra Properties architectural residential development"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 to-navy" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
            Since {siteConfig.establishedYear}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold sm:text-5xl">
            {aboutData.heroTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-alabaster/85">
            {aboutData.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeading eyebrow="Our Story" title={aboutData.storyTitle} />
            {aboutData.storyParagraphs.map((para, i) => (
              <p key={i} className="text-base text-ink-muted leading-relaxed">
                {para}
              </p>
            ))}
            <p className="rounded-xl border border-brass/35 bg-surface-card p-4 text-xs text-ink-muted">
              <strong className="text-brass">Note:</strong>{" "}
              {siteConfig.legalEntityNote}
            </p>
          </div>

          <div className="lg:col-span-5 grid gap-5">
            <div className="rounded-2xl border border-border-subtle bg-surface-card p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brass/15 text-brass">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-2xl font-semibold text-ink">
                Vision
              </h2>
              <p className="mt-2 text-sm sm:text-base text-ink-muted leading-relaxed">
                {aboutData.vision}
              </p>
            </div>
            <div className="rounded-2xl border border-border-subtle bg-surface-card p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brass/15 text-brass">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-heading text-2xl font-semibold text-ink">
                Mission
              </h2>
              <p className="mt-2 text-sm sm:text-base text-ink-muted leading-relaxed">
                {aboutData.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-muted/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeData.stats.map((m) => (
              <StatCounter key={m.id} metric={m} />
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Architectural Partners */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-10">
        <SectionHeading
          eyebrow="Governance & Craft"
          title="Leadership & Architectural Partners"
          subtitle="Verified leadership and design collaborators behind Saanvi Infra Properties."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border-subtle bg-surface-card p-6 space-y-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brass/15 text-brass">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-2xl font-semibold text-ink">
              Promoters & Leadership
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="border-b border-border-subtle pb-3">
                <div className="font-semibold text-ink text-base">
                  {siteConfig.leadership.founderName}
                </div>
                <div className="text-ink-muted">
                  {siteConfig.leadership.founderRole}
                </div>
              </li>
              <li>
                <div className="font-semibold text-ink text-base">
                  {siteConfig.leadership.partnerName}
                </div>
                <div className="text-ink-muted">
                  {siteConfig.leadership.partnerRole}
                </div>
              </li>
            </ul>
            <p className="rounded-lg bg-surface-muted p-3 text-xs text-ink-muted">
              <strong className="text-brass">TODO:</strong>{" "}
              {siteConfig.leadership.teamTodo}
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-surface-card p-6 space-y-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brass/15 text-brass">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-heading text-2xl font-semibold text-ink">
              Architectural Collaborators
            </h3>
            <div className="space-y-4">
              {siteConfig.leadership.architectPartners.map((arch) => (
                <div
                  key={arch.name}
                  className="border-b last:border-b-0 border-border-subtle pb-3 last:pb-0"
                >
                  <div className="font-semibold text-ink text-base">
                    {arch.name}
                  </div>
                  <div className="text-xs text-brass font-medium">
                    {arch.location}
                  </div>
                  <div className="mt-1 text-xs text-ink-muted">
                    Projects: {arch.projects.join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <JointDevBanner />
    </>
  );
}
