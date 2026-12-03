import Image from "next/image";
import { Award, Handshake, ShieldCheck, Users } from "lucide-react";
import { homeData } from "@/data/pages";
import { ongoingProjects } from "@/data/projects";
import { getHeroFrames } from "@/lib/heroFrames";
import { Hero } from "@/components/sections/Hero";
import { ParallaxIntro } from "@/components/sections/ParallaxIntro";
import { FeaturedProjectsScroll } from "@/components/sections/FeaturedProjectsScroll";
import { CorridorMap } from "@/components/sections/CorridorMap";
import { BuildTrackerPreview } from "@/components/sections/BuildTrackerPreview";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JointDevBanner } from "@/components/sections/JointDevBanner";
import { Reveal } from "@/components/motion/Reveal";

const valueIcons = {
  shield: ShieldCheck,
  handshake: Handshake,
  users: Users,
  award: Award,
} as const;

export default function HomePage() {
  const featuredProjects = ongoingProjects.slice(0, 6);
  const heroFrames = getHeroFrames();

  return (
    <>
      <Hero heroFrames={heroFrames} />

      <ParallaxIntro />

      <FeaturedProjectsScroll projects={featuredProjects} />

      <CorridorMap />

      <BuildTrackerPreview />

      <TrustStrip />

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How We Build"
            title="Our Core Values"
            subtitle={homeData.coreValuesIntro}
            align="center"
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeData.coreValues.map((val) => {
              const Icon = valueIcons[val.icon];
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-border-subtle bg-surface-card p-6"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brass/15 text-brass">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-ink">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Real Homeowner Testimonials from ./website/content/home.json */}
      <section className="bg-surface-muted/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Homeowner Voices"
              title="Our Customers Say"
              subtitle="Verified homeowner and investor reviews from our communities."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {homeData.testimonials.map((item) => (
                <blockquote
                  key={item.name}
                  className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-card p-6"
                >
                  <p className="text-base text-ink leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="mt-6 flex items-center gap-3.5 border-t border-border-subtle pt-4">
                    {item.photo ? (
                      <div className="relative h-11 w-11 overflow-hidden rounded-full border border-brass/40 shrink-0">
                        <Image
                          src={item.photo}
                          alt={item.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-semibold text-brass shrink-0">
                        {item.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                    )}
                    <div>
                      <div className="font-heading text-base font-semibold text-ink">
                        {item.name}
                      </div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-brass">
                        {item.projectLabel}
                      </div>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <JointDevBanner />
    </>
  );
}
