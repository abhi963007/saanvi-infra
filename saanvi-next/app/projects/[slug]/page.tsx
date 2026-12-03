import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  BadgeCheck,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Compass,
  Layers,
  MapPin,
  Ruler,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { formatSqftRange } from "@/lib/links";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { VideoFacade } from "@/components/projects/VideoFacade";
import { ProjectDetailActions } from "@/components/projects/ProjectDetailActions";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.name,
    description: `${project.name} — ${project.heroSubtitle || project.microMarket}. ${
      project.reraNumbers.length ? `TG-RERA: ${project.reraNumbers.join(", ")}.` : ""
    }`,
    openGraph: {
      images: [project.heroImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    name: project.name,
    description: project.description[0] || project.heroSubtitle,
    address: {
      "@type": "PostalAddress",
      addressLocality: project.microMarket,
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-navy text-alabaster">
        <div className="absolute inset-0">
          <Image
            src={project.heroImage}
            alt={project.name}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-alabaster/75">
            <Link href="/" className="hover:text-brass">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/projects" className="hover:text-brass">Projects</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-brass font-medium truncate">{project.name}</span>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-brass px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
              {project.status}
            </span>
            <span className="rounded-full border border-alabaster/25 px-3 py-1 text-xs font-medium text-alabaster">
              {project.propertyType}
            </span>
            {project.reraNumbers.length > 0 ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-alabaster/10 px-3 py-1 text-xs font-medium text-alabaster">
                <BadgeCheck className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
                TG-RERA: {project.reraNumbers.join(", ")}
              </span>
            ) : (
              <span className="rounded-full border border-brass/50 px-3 py-1 text-xs font-medium text-brass">
                {project.reraTodo}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-heading text-4xl font-semibold sm:text-5xl">
            {project.name}
          </h1>
          <p className="mt-3 flex items-center gap-2 text-sm sm:text-base text-alabaster/85">
            <MapPin className="h-4 w-4 text-brass shrink-0" aria-hidden="true" />
            <span>{project.location}</span>
          </p>

          <div className="mt-8">
            <ProjectDetailActions
              projectName={project.name}
              brochures={project.brochures}
            />
          </div>
        </div>
      </section>

      {/* Key Spec Strip */}
      <section className="mx-auto max-w-7xl px-4 -mt-6 relative z-10 sm:px-6 lg:px-8">
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-6 rounded-2xl border border-border-subtle bg-surface-card p-5 shadow-lg">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5 text-brass" aria-hidden="true" /> Config
            </p>
            <p className="mt-1 font-semibold text-sm text-ink">
              {project.configurations.join(", ") || "TODO"}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1">
              <Ruler className="h-3.5 w-3.5 text-brass" aria-hidden="true" /> Area
            </p>
            <p className="mt-1 font-semibold text-sm text-ink tabular-nums">
              {formatSqftRange(project.unitSizesSqft)}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 text-brass" aria-hidden="true" /> Scale
            </p>
            <p className="mt-1 font-semibold text-sm text-ink">
              {project.totalUnits ? `${project.totalUnits} Units` : "TODO: Units"}
              {project.blocksTowers ? ` • ${project.blocksTowers} Block${project.blocksTowers > 1 ? "s" : ""}` : ""}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1">
              <Compass className="h-3.5 w-3.5 text-brass" aria-hidden="true" /> Facing
            </p>
            <p className="mt-1 font-semibold text-sm text-ink">
              {project.facing.length ? project.facing.join(" & ") : "TODO"}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-brass" aria-hidden="true" /> Possession
            </p>
            <p className="mt-1 font-semibold text-sm text-ink">
              {project.possessionTimeline || "TODO: Confirm"}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Pricing
            </p>
            <p className="mt-1 font-semibold text-sm text-brass">
              {project.priceDisplay}
            </p>
          </div>
        </div>
      </section>

      {/* Overview & Specs */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading eyebrow="Project Overview" title={`About ${project.name}`} />
            <div className="space-y-4 text-base text-ink-muted leading-relaxed">
              {project.description.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {project.configurationsText && (
              <div className="rounded-2xl border border-border-subtle bg-surface-card p-5">
                <h3 className="font-heading text-lg font-semibold text-ink">
                  Configuration & Unit Sizes
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {project.configurationsText}
                </p>
              </div>
            )}

            {project.todoNotes.length > 0 && (
              <div className="rounded-2xl border border-brass/40 bg-brass/10 p-5 space-y-2">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brass">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  Verification & Client TODO Notes
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs text-ink-muted">
                  {project.todoNotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-border-subtle bg-surface-card p-6 space-y-4">
              <h3 className="font-heading text-xl font-semibold text-ink">
                Structural & Site Facts
              </h3>
              <dl className="divide-y divide-border-subtle text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-muted">Floors</dt>
                  <dd className="font-medium text-ink text-right">{project.floors || "TODO"}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-muted">Plot Area</dt>
                  <dd className="font-medium text-ink text-right">{project.plotArea || "TODO"}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-muted">Architect</dt>
                  <dd className="font-medium text-ink text-right">{project.architect || "TODO"}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-ink-muted">Portal / RERA Status</dt>
                  <dd className="font-medium text-ink text-right">{project.portalReraStatus || "TODO"}</dd>
                </div>
              </dl>
            </div>

            {(project.highlightsAmenities.length > 0 || project.extraBrochureAmenities.length > 0) && (
              <div className="rounded-2xl border border-border-subtle bg-surface-card p-6">
                <h3 className="font-heading text-xl font-semibold text-ink">
                  Highlights & Amenities
                </h3>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-ink-muted">
                  {[...project.highlightsAmenities, ...project.extraBrochureAmenities].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-brass shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Gallery & Floor Plans */}
      {project.images.length > 0 && (
        <section className="bg-surface-muted/60 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Visuals & Plans"
              title="Project Gallery & Floor Plans"
              subtitle="Tap any elevation, render, or floor plan to view full size."
            />
            <div className="mt-8">
              <ProjectGallery images={project.images} projectName={project.name} />
            </div>
          </div>
        </section>
      )}

      {/* Related Video Walkthroughs */}
      {project.relatedVideos.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Walkthroughs"
            title={`${project.name} Videos`}
            subtitle="Official YouTube site progress and walkthrough videos."
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.relatedVideos.map((v) => (
              <VideoFacade key={v.videoId} video={v} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
