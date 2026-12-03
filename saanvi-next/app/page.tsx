import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Handshake, ShieldCheck, Users } from "lucide-react";
import { homeData } from "@/data/pages";
import { ongoingProjects } from "@/data/projects";
import { partnerBrands } from "@/data/site";
import { videos } from "@/data/videos";
import { getHeroFrames } from "@/lib/heroFrames";
import { Hero } from "@/components/sections/Hero";
import { StatCounter } from "@/components/sections/StatCounter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { VideoFacade } from "@/components/projects/VideoFacade";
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
  const featuredVideos = videos.filter((v) => !v.isShort).slice(0, 3);
  const heroFrames = getHeroFrames();

  return (
    <>
      <Hero heroFrames={heroFrames} />

      {/* Verified Metrics */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeData.stats.map((metric) => (
            <StatCounter key={metric.id} metric={metric} />
          ))}
        </div>
      </section>

      {/* Specialists & Housing Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="West Hyderabad Specialists"
            title={homeData.introTitle}
            subtitle={homeData.introBody}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeData.housingCategories.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group rounded-2xl border border-border-subtle bg-surface-card p-6 transition-all hover:border-brass hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  {cat.subtitle}
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold text-ink group-hover:text-brass transition-colors">
                  {cat.title}
                </h3>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                  {cat.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink group-hover:text-brass">
                  Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Ongoing Flagship Projects */}
      <section className="bg-surface-muted/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Portfolio"
            title="Explore Our Ongoing Communities"
            subtitle={homeData.projectsIntro}
            actions={
              <Button href="/projects" variant="secondary" size="md">
                View All Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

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

      {/* Video Walkthroughs Preview */}
      <section className="bg-surface-muted/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Project Walkthroughs"
            title="See Our Communities Inside & Out"
            subtitle="Official YouTube walkthroughs and site progress updates from @saanviinfraproperties."
            actions={
              <Button href="/walkthroughs" variant="outline" size="md">
                All Walkthroughs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredVideos.map((vid) => (
              <VideoFacade key={vid.videoId} video={vid} />
            ))}
          </div>
        </div>
      </section>

      {/* Homeowner Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Homeowner Voices"
            title="Our Customers Say"
            subtitle="Verified homeowner and investor reviews from our delivered communities."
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
      </section>

      {/* Associated Material Brands */}
      <section className="border-t border-border-subtle bg-surface-card py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Material Specifications"
            title="Associated Brands"
            subtitle="Trusted national construction, structural, electrical, and bathware brands used across our developments."
            align="center"
          />
          <div className="mt-10 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-5">
            {partnerBrands.map((brand) => (
              <div
                key={brand.name}
                className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-white p-4 text-center"
              >
                <div className="relative h-12 w-28">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} — ${brand.category}`}
                    fill
                    sizes="112px"
                    className="object-contain"
                  />
                </div>
                <span className="mt-2 text-[11px] font-medium text-navy/70">
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JointDevBanner />
    </>
  );
}
