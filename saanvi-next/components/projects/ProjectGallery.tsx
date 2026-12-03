"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export function ProjectGallery({
  images,
  projectName,
}: {
  images: string[];
  projectName: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? null : (i + 1) % images.length));
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, images.length]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((src, idx) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${projectName} image ${idx + 1}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border-subtle bg-surface-muted cursor-pointer"
          >
            <Image
              src={src}
              alt={`${projectName} — Gallery view ${idx + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-md bg-navy/80 text-alabaster opacity-0 transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} gallery lightbox`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/95 p-4"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery"
              className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-alabaster/10 text-alabaster hover:bg-brass hover:text-navy cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-alabaster/10 text-alabaster hover:bg-brass hover:text-navy cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-alabaster/10 text-alabaster hover:bg-brass hover:text-navy cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}

            <div className="relative h-[75vh] w-full max-w-5xl">
              <Image
                src={images[activeIndex]}
                alt={`${projectName} — Enlarged view ${activeIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="absolute bottom-5 text-xs font-medium text-alabaster/80">
              {activeIndex + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
