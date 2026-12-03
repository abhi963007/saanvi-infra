"use client";

import { useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";
import type { Project, ProjectStatus } from "@/data/types";
import { ProjectCard } from "@/components/projects/ProjectCard";

interface ProjectsExplorerProps {
  items: Project[];
  initialStatus?: "all" | ProjectStatus;
  hideStatusTabs?: boolean;
}

export function ProjectsExplorer({
  items,
  initialStatus = "all",
  hideStatusTabs = false,
}: ProjectsExplorerProps) {
  const [statusFilter, setStatusFilter] = useState<"all" | ProjectStatus>(initialStatus);
  const [configFilter, setConfigFilter] = useState<string>("all");
  const [marketFilter, setMarketFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const microMarkets = useMemo(() => {
    const set = new Set<string>();
    items.forEach((p) => {
      if (p.microMarket) set.add(p.microMarket);
    });
    return ["all", ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (configFilter !== "all" && !p.configurations.some((c) => c.includes(configFilter))) {
        return false;
      }
      if (marketFilter !== "all" && p.microMarket !== marketFilter) return false;
      if (q) {
        const hay = `${p.name} ${p.location} ${p.microMarket} ${p.reraNumbers.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, statusFilter, configFilter, marketFilter, query]);

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="rounded-2xl border border-border-subtle bg-surface-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {!hideStatusTabs && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by project status">
              {(
                [
                  { id: "all", label: `All (${items.length})` },
                  { id: "ongoing", label: `Ongoing (${items.filter((i) => i.status === "ongoing").length})` },
                  { id: "completed", label: `Completed (${items.filter((i) => i.status === "completed").length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    statusFilter === tab.id
                      ? "bg-navy text-alabaster dark:bg-brass dark:text-navy"
                      : "bg-surface-muted text-ink-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5 flex-1 lg:max-w-xl lg:justify-end">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search project, locality, or RERA ID..."
                aria-label="Search projects"
                className="w-full rounded-lg border border-border-subtle bg-surface pl-9 pr-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none min-h-10"
              />
            </div>

            <div className="flex gap-2">
              <select
                value={configFilter}
                onChange={(e) => setConfigFilter(e.target.value)}
                aria-label="Filter by BHK configuration"
                className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm text-ink focus:border-brass focus:outline-none min-h-10"
              >
                <option value="all">All BHK</option>
                <option value="2 BHK">2 BHK</option>
                <option value="2.5 BHK">2.5 BHK</option>
                <option value="3 BHK">3 BHK</option>
              </select>

              <select
                value={marketFilter}
                onChange={(e) => setMarketFilter(e.target.value)}
                aria-label="Filter by micro-market"
                className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm text-ink focus:border-brass focus:outline-none min-h-10 max-w-48"
              >
                <option value="all">All Locations</option>
                {microMarkets.slice(1).map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-ink-muted border-t border-border-subtle pt-3">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-brass" aria-hidden="true" />
            Showing <strong className="text-ink">{filtered.length}</strong> of {items.length} communities
          </span>
          {(statusFilter !== initialStatus || configFilter !== "all" || marketFilter !== "all" || query) && (
            <button
              type="button"
              onClick={() => {
                setStatusFilter(initialStatus);
                setConfigFilter("all");
                setMarketFilter("all");
                setQuery("");
              }}
              className="font-semibold text-brass hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-surface-card p-10 text-center">
          <p className="font-heading text-xl font-semibold text-ink">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Try clearing your search or switching micro-market filters.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
