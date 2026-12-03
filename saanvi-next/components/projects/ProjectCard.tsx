"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Building2, MapPin, MessageSquare } from "lucide-react";
import type { Project } from "@/data/types";
import { formatSqftRange } from "@/lib/links";
import { useEnquiry } from "@/components/layout/EnquiryContext";

export function ProjectCard({ project }: { project: Project }) {
  const { openDrawer } = useEnquiry();
  const isOngoing = project.status === "ongoing";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface-card transition-all duration-300 hover:border-brass/60 hover:shadow-lg">
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted block"
      >
        <Image
          src={project.heroImage}
          alt={`${project.name} — ${project.microMarket}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/75 to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase backdrop-blur-sm ${
              isOngoing
                ? "bg-brass text-navy"
                : "bg-navy/85 text-alabaster border border-alabaster/20"
            }`}
          >
            {isOngoing ? "Ongoing" : "Completed"}
          </span>
          {project.reraNumbers.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-navy/85 px-2.5 py-1 text-[11px] font-medium text-alabaster backdrop-blur-sm">
              <BadgeCheck className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
              RERA
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-medium text-alabaster">
          <span className="inline-flex items-center gap-1.5 truncate">
            <MapPin className="h-3.5 w-3.5 text-brass shrink-0" aria-hidden="true" />
            <span className="truncate">{project.microMarket}</span>
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/projects/${project.slug}`} className="group/title">
            <h3 className="font-heading text-xl font-semibold text-ink group-hover/title:text-brass transition-colors">
              {project.name}
            </h3>
          </Link>
        </div>

        <p className="mt-1 text-sm text-ink-muted">{project.propertyType}</p>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-border-subtle pt-4 text-xs">
          <div>
            <dt className="text-ink-muted uppercase tracking-wider text-[10px]">
              Configuration
            </dt>
            <dd className="mt-0.5 font-semibold text-ink">
              {project.configurations.join(" / ") || "TODO"}
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted uppercase tracking-wider text-[10px]">
              Sizes
            </dt>
            <dd className="mt-0.5 font-semibold text-ink tabular-nums">
              {formatSqftRange(project.unitSizesSqft)}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-ink-muted uppercase tracking-wider text-[10px]">
              TG-RERA ID
            </dt>
            <dd className="mt-0.5 font-medium text-ink truncate">
              {project.reraNumbers.length > 0
                ? project.reraNumbers.join(", ")
                : "TODO: Verify RERA ID"}
            </dd>
          </div>
        </dl>

        {project.statusDiscrepancyNote && (
          <p className="mt-3 rounded-lg bg-surface-muted px-3 py-2 text-[11px] leading-snug text-ink-muted">
            <span className="font-semibold text-brass">TODO:</span>{" "}
            {project.statusDiscrepancyNote}
          </p>
        )}

        <div className="mt-5 flex items-center gap-2 pt-2">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-subtle px-3.5 py-2.5 text-sm font-semibold text-ink hover:border-brass hover:text-brass transition-colors min-h-11"
          >
            <Building2 className="h-4 w-4" aria-hidden="true" />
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
  );
}
