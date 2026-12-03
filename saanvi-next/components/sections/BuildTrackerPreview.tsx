import Link from "next/link";
import { ArrowRight, Video } from "lucide-react";
import { videos } from "@/data/videos";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { VideoFacade } from "@/components/projects/VideoFacade";

export function BuildTrackerPreview() {
  // Use official YouTube walkthroughs as verified visual site updates;
  // stage-by-stage progress percentages are omitted until client-confirmed (DATA_TODO.md).
  const previewVideos = videos.filter((v) => !v.isShort).slice(0, 3);

  return (
    <section className="bg-surface-muted/60 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Site Updates & Walkthroughs"
          title="Build Tracker Preview"
          subtitle="Official site walkthroughs and interior progress films published by @saanviinfraproperties."
          actions={
            <Button href="/walkthroughs" variant="outline" size="md">
              <Video className="h-4 w-4" aria-hidden="true" />
              All Walkthroughs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {previewVideos.map((vid) => (
            <div key={vid.videoId} className="space-y-2.5">
              <VideoFacade video={vid} />
              {vid.mappedProjectSlug && (
                <Link
                  href={`/projects/${vid.mappedProjectSlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brass hover:underline px-1"
                >
                  View project details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
