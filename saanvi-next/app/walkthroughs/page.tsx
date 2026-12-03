"use client";

import { useMemo, useState } from "react";
import { videos } from "@/data/videos";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoFacade } from "@/components/projects/VideoFacade";

export default function WalkthroughsPage() {
  const [filter, setFilter] = useState<"all" | "walkthroughs" | "shorts">("all");

  const filtered = useMemo(() => {
    if (filter === "walkthroughs") return videos.filter((v) => !v.isShort);
    if (filter === "shorts") return videos.filter((v) => v.isShort);
    return videos;
  }, [filter]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeading
        eyebrow="@saanviinfraproperties"
        title="Official Video Walkthroughs"
        subtitle="Verified project walkthroughs and site progress shorts from @saanviinfraproperties. Videos load on demand so the gallery stays fast."
      />

      <div className="mt-8 flex flex-wrap gap-2">
        {(
          [
            { id: "all", label: `All (${videos.length})` },
            { id: "walkthroughs", label: `Walkthroughs (${videos.filter((v) => !v.isShort).length})` },
            { id: "shorts", label: `Shorts (${videos.filter((v) => v.isShort).length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              filter === tab.id
                ? "bg-navy text-alabaster dark:bg-brass dark:text-navy"
                : "bg-surface-muted text-ink-muted hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((video) => (
          <VideoFacade key={video.videoId} video={video} />
        ))}
      </div>
    </section>
  );
}
