"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { ProjectVideo } from "@/data/types";

export function VideoFacade({ video }: { video: ProjectVideo }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-card">
      <div className="relative aspect-video w-full bg-navy">
        {playing ? (
          <iframe
            src={`${video.embedUrl}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${video.title}`}
            className="group relative h-full w-full cursor-pointer text-left"
          >
            <Image
              src={video.thumbnailPath}
              alt={video.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-navy/35 transition-colors group-hover:bg-navy/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brass text-navy shadow-lg transition-transform duration-200 group-hover:scale-110">
                <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
              </span>
            </div>
            {video.isShort && (
              <span className="absolute top-3 left-3 rounded-full bg-navy/85 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-alabaster">
                Short
              </span>
            )}
          </button>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-heading text-base font-semibold text-ink line-clamp-2">
          {video.title}
        </h3>
        {typeof video.views === "number" && (
          <p className="mt-1 text-xs text-ink-muted">
            {video.views.toLocaleString("en-IN")} YouTube views
          </p>
        )}
      </div>
    </div>
  );
}
