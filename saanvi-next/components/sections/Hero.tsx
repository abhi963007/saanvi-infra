"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CheckCircle2,
  Film,
  Loader2,
} from "lucide-react";
import { homeData } from "@/data/pages";
import { siteConfig } from "@/data/site";
import type { HeroFramesManifest } from "@/lib/heroFrames";
import { getGsap } from "@/lib/gsap";
import { Button } from "@/components/ui/Button";
import { useEnquiry } from "@/components/layout/EnquiryContext";

interface HeroProps {
  heroFrames?: HeroFramesManifest;
}

const PLACEHOLDER_DESKTOP_COUNT = 90;
const PLACEHOLDER_MOBILE_COUNT = 45;

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number
) {
  if (!img.naturalWidth || !img.naturalHeight) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = width / height;
  let drawW = width;
  let drawH = height;
  let offsetX = 0;
  let offsetY = 0;

  if (imgRatio > canvasRatio) {
    drawW = height * imgRatio;
    offsetX = (width - drawW) / 2;
  } else {
    drawH = width / imgRatio;
    offsetY = (height - drawH) / 2;
  }

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/**
 * Procedural architectural placeholder sequence drawn on the canvas until
 * real WebP frames are placed inside /public/frames/hero/.
 */
function drawPlaceholderFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  frameIdx: number,
  totalFrames: number,
  isMobile: boolean
) {
  const progress = totalFrames > 1 ? frameIdx / (totalFrames - 1) : 0;

  // Deep navy architectural sky gradient
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, "#071326");
  grad.addColorStop(0.6, "#0B1B33");
  grad.addColorStop(1, "#13294B");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural blueprint grid
  ctx.strokeStyle = "rgba(184, 146, 74, 0.08)";
  ctx.lineWidth = 1;
  const gridStep = isMobile ? 36 : 48;
  const driftX = (progress * 40) % gridStep;
  for (let x = -driftX; x < width; x += gridStep) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += gridStep) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Sun / brass elevation arc moving across the sky with scroll
  const arcX = width * (0.28 + progress * 0.52);
  const arcY = height * (0.42 - Math.sin(progress * Math.PI) * 0.14);
  const glow = ctx.createRadialGradient(arcX, arcY, 8, arcX, arcY, Math.min(width, height) * 0.36);
  glow.addColorStop(0, "rgba(184, 146, 74, 0.32)");
  glow.addColorStop(1, "rgba(184, 146, 74, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Perspective building massing wireframe rising as frames scrub forward
  const centerX = width * (isMobile ? 0.5 : 0.68);
  const baseY = height * 0.86;
  const scale = 0.88 + progress * 0.18;
  const towerW = Math.min(width * 0.42, 340) * scale;
  const towerH = Math.min(height * 0.56, 440) * (0.68 + progress * 0.32);

  // Ground datum line
  ctx.strokeStyle = "rgba(245, 240, 232, 0.28)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width * 0.06, baseY);
  ctx.lineTo(width * 0.94, baseY);
  ctx.stroke();

  // Main tower silhouette
  const left = centerX - towerW / 2;
  const top = baseY - towerH;
  ctx.fillStyle = "rgba(18, 38, 71, 0.72)";
  ctx.strokeStyle = "rgba(184, 146, 74, 0.75)";
  ctx.lineWidth = 1.75;
  ctx.fillRect(left, top, towerW, towerH);
  ctx.strokeRect(left, top, towerW, towerH);

  // Stepped wing
  const wingW = towerW * 0.42;
  const wingH = towerH * 0.66;
  ctx.fillStyle = "rgba(11, 27, 51, 0.82)";
  ctx.strokeStyle = "rgba(245, 240, 232, 0.35)";
  ctx.fillRect(left - wingW * 0.65, baseY - wingH, wingW, wingH);
  ctx.strokeRect(left - wingW * 0.65, baseY - wingH, wingW, wingH);

  // Horizontal floor slabs animating into place
  const floors = 11;
  ctx.strokeStyle = "rgba(184, 146, 74, 0.35)";
  ctx.lineWidth = 1;
  for (let f = 1; f < floors; f++) {
    const ratio = f / floors;
    if (progress + 0.2 < ratio * 0.85) continue;
    const fy = baseY - towerH * ratio;
    ctx.beginPath();
    ctx.moveTo(left + 10, fy);
    ctx.lineTo(left + towerW - 10, fy);
    ctx.stroke();
  }

  // Roof crown accent
  ctx.strokeStyle = "#B8924A";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(left - 12, top);
  ctx.lineTo(centerX, top - 28 * scale);
  ctx.lineTo(left + towerW + 12, top);
  ctx.stroke();
}

export function Hero({ heroFrames }: HeroProps) {
  const { openDrawer } = useEnquiry();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reveal1Ref = useRef<HTMLDivElement>(null);
  const reveal2Ref = useRef<HTMLDivElement>(null);
  const reveal3Ref = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(0);

  const [mounted, setMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [initialReady, setInitialReady] = useState(false);
  const [activeChapter, setActiveChapter] = useState<1 | 2 | 3>(1);
  const [currentFrameDisplay, setCurrentFrameDisplay] = useState(1);

  const manifest: HeroFramesManifest = heroFrames ?? {
    desktopFrames: [],
    mobileFrames: [],
    posterImage: null,
    hasRealFrames: false,
  };

  const posterSrc = manifest.posterImage || homeData.heroImage;

  const activeFrameUrls = useMemo(() => {
    if (!manifest.hasRealFrames) return [];
    if (isMobile) {
      if (manifest.mobileFrames.length > 0) return manifest.mobileFrames;
      // Lighter mobile fallback: sample every 2nd frame of desktop sequence
      const sampled = manifest.desktopFrames.filter((_, i) => i % 2 === 0);
      const last = manifest.desktopFrames[manifest.desktopFrames.length - 1];
      if (last && sampled[sampled.length - 1] !== last) sampled.push(last);
      return sampled;
    }
    return manifest.desktopFrames;
  }, [manifest.desktopFrames, manifest.mobileFrames, manifest.hasRealFrames, isMobile]);

  const totalFrames = manifest.hasRealFrames
    ? activeFrameUrls.length
    : isMobile
      ? PLACEHOLDER_MOBILE_COUNT
      : PLACEHOLDER_DESKTOP_COUNT;

  // Detect viewport size and prefers-reduced-motion
  useEffect(() => {
    setMounted(true);
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobQuery = window.matchMedia("(max-width: 767px)");

    const updateRm = () => setPrefersReducedMotion(rmQuery.matches);
    const updateMob = () => setIsMobile(mobQuery.matches);

    updateRm();
    updateMob();

    rmQuery.addEventListener("change", updateRm);
    mobQuery.addEventListener("change", updateMob);
    return () => {
      rmQuery.removeEventListener("change", updateRm);
      mobQuery.removeEventListener("change", updateMob);
    };
  }, []);

  const drawFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      const cssW = canvas.width / dpr;
      const cssH = canvas.height / dpr;
      if (cssW <= 0 || cssH <= 0) return;

      if (!manifest.hasRealFrames) {
        drawPlaceholderFrame(ctx, cssW, cssH, index, totalFrames, isMobile);
        return;
      }

      // Draw requested frame or nearest loaded frame during progressive streaming
      const imgs = imagesRef.current;
      let chosen = imgs[index];
      if (!chosen || !chosen.complete || !chosen.naturalWidth) {
        for (let offset = 1; offset < imgs.length; offset++) {
          const prev = index - offset >= 0 ? imgs[index - offset] : null;
          if (prev && prev.complete && prev.naturalWidth) {
            chosen = prev;
            break;
          }
          const next = index + offset < imgs.length ? imgs[index + offset] : null;
          if (next && next.complete && next.naturalWidth) {
            chosen = next;
            break;
          }
        }
      }
      if (chosen && chosen.complete && chosen.naturalWidth) {
        drawImageCover(ctx, chosen, cssW, cssH);
      }
    },
    [isMobile, manifest.hasRealFrames, totalFrames]
  );

  // Resize canvas crisply with DPR cap
  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(currentFrameRef.current);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [mounted, prefersReducedMotion, isMobile, drawFrame]);

  // Progressive frame loader (or brief buffer animation in placeholder mode)
  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;

    let cancelled = false;
    setInitialReady(false);
    setLoadProgress(0);

    if (!manifest.hasRealFrames) {
      // Placeholder progressive buffer simulation + immediate first-frame draw
      drawFrame(0);
      let pct = 0;
      const timer = window.setInterval(() => {
        if (cancelled) return;
        pct = Math.min(100, pct + 25);
        setLoadProgress(pct);
        if (pct >= 50) setInitialReady(true);
        if (pct >= 100) window.clearInterval(timer);
      }, 70);
      return () => {
        cancelled = true;
        window.clearInterval(timer);
      };
    }

    const total = activeFrameUrls.length;
    imagesRef.current = new Array(total).fill(null);

    // Order: frame 0 first, then evenly spaced keyframes, then remaining frames
    const stride = Math.max(1, Math.floor(total / 10));
    const orderedIndices: number[] = [];
    const seen = new Set<number>();
    const pushIdx = (i: number) => {
      if (i >= 0 && i < total && !seen.has(i)) {
        seen.add(i);
        orderedIndices.push(i);
      }
    };
    pushIdx(0);
    for (let i = 0; i < total; i += stride) pushIdx(i);
    for (let i = 0; i < total; i++) pushIdx(i);

    let loadedCount = 0;
    const minReadyThreshold = Math.min(6, total);
    let cursor = 0;
    const concurrency = isMobile ? 3 : 4;

    const loadNext = () => {
      if (cancelled || cursor >= orderedIndices.length) return;
      const idx = orderedIndices[cursor++];
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[idx] = img;
        loadedCount++;
        const pct = Math.round((loadedCount / total) * 100);
        setLoadProgress(pct);
        if (idx === 0 || Math.abs(idx - currentFrameRef.current) <= stride) {
          drawFrame(currentFrameRef.current);
        }
        if (loadedCount >= minReadyThreshold || idx === total - 1) {
          setInitialReady(true);
        }
        loadNext();
      };
      img.onerror = () => {
        if (cancelled) return;
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / total) * 100));
        if (loadedCount >= minReadyThreshold) setInitialReady(true);
        loadNext();
      };
      img.src = activeFrameUrls[idx];
    };

    for (let w = 0; w < concurrency; w++) {
      loadNext();
    }

    return () => {
      cancelled = true;
    };
  }, [mounted, prefersReducedMotion, manifest.hasRealFrames, activeFrameUrls, isMobile, drawFrame]);

  // GSAP ScrollTrigger pin + scroll-scrubbed canvas + 3 text reveals
  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;
    const stage = stageRef.current;
    const r1 = reveal1Ref.current;
    const r2 = reveal2Ref.current;
    const r3 = reveal3Ref.current;
    if (!stage || !r1 || !r2 || !r3) return;

    const { gsap, ScrollTrigger } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(r1, { autoAlpha: 1, y: 0 });
      gsap.set([r2, r3], { autoAlpha: 0, y: 28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top 72px",
          end: () => (window.innerWidth < 768 ? "+=190%" : "+=270%"),
          pin: true,
          pinSpacing: true,
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const nextIdx = Math.min(
              totalFrames - 1,
              Math.max(0, Math.round(p * (totalFrames - 1)))
            );
            if (nextIdx !== currentFrameRef.current) {
              currentFrameRef.current = nextIdx;
              setCurrentFrameDisplay(nextIdx + 1);
              drawFrame(nextIdx);
            }
            const nextChapter: 1 | 2 | 3 = p < 0.33 ? 1 : p < 0.67 ? 2 : 3;
            setActiveChapter((prev) => (prev === nextChapter ? prev : nextChapter));
          },
        },
      });

      // Reveal 1 out -> Reveal 2 in/out -> Reveal 3 in
      tl.to(r1, { autoAlpha: 0, y: -24, duration: 0.1, ease: "power1.in" }, 0.23)
        .to(r2, { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out" }, 0.32)
        .to(r2, { autoAlpha: 0, y: -24, duration: 0.1, ease: "power1.in" }, 0.58)
        .to(r3, { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out" }, 0.66)
        .to({}, { duration: 0.24 }, 0.76);

      ScrollTrigger.refresh();
    });

    return () => mm.revert();
  }, [mounted, prefersReducedMotion, totalFrames, drawFrame]);

  // Static Poster View for SSR initial paint & prefers-reduced-motion: reduce
  if (!mounted || prefersReducedMotion) {
    return (
      <section
        aria-label="Saanvi Infra Properties Hero"
        className="relative overflow-hidden bg-navy text-alabaster"
      >
        <div className="absolute inset-0">
          <Image
            src={posterSrc}
            alt="Saanvi Altius residential elevation in Kokapet, Hyderabad"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/75 to-navy" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-brass/40 bg-navy/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brass backdrop-blur-sm">
              Est. {siteConfig.establishedYear} • Kokapet & West Hyderabad
            </p>

            <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight text-alabaster sm:text-5xl lg:text-6xl leading-[1.12]">
              {homeData.heroTitle}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-alabaster/85 max-w-2xl leading-relaxed">
              {homeData.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <Button href="/projects/ongoing" variant="primary" size="lg">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                Ongoing Projects
              </Button>
              <Button
                href="/projects/completed"
                variant="outline"
                size="lg"
                className="!border-alabaster/35 !text-alabaster hover:!border-brass hover:!text-brass"
              >
                Completed Communities
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => openDrawer("Saanvi Altius")}
                className="!text-brass hover:!bg-alabaster/10"
              >
                Book Site Visit
              </Button>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-alabaster/80">
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brass" aria-hidden="true" />
                HMDA & TG-RERA Compliant
              </li>
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brass" aria-hidden="true" />
                Low-Density Boutique &amp; Gated Layouts
              </li>
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brass" aria-hidden="true" />
                Static Poster (Reduced Motion)
              </li>
            </ul>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Saanvi Infra Properties Interactive Sequence"
      className="relative bg-navy text-alabaster"
    >
      <div
        ref={stageRef}
        className="relative h-[calc(100svh-4.5rem)] min-h-[540px] w-full overflow-hidden bg-navy"
      >
        {/* Canvas Frame Sequence */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full block"
        />

        {/* Subtle legibility gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/65 to-navy/35"
        />

        {/* Initial Frame Buffer Loader Overlay */}
        {!initialReady && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-navy/95 px-4 text-center"
          >
            <Loader2 className="h-8 w-8 animate-spin text-brass" aria-hidden="true" />
            <p className="mt-4 font-heading text-xl font-semibold text-alabaster">
              Preparing Architectural Sequence
            </p>
            <div className="mt-3 h-1.5 w-52 overflow-hidden rounded-full bg-alabaster/15">
              <div
                className="h-full bg-brass transition-all duration-150"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <p className="mt-2 text-xs font-medium tracking-wider uppercase text-alabaster/70 tabular-nums">
              Loading {loadProgress}%
            </p>
          </div>
        )}

        {/* Top Status Badges: Placeholder indicator + progressive load progress */}
        <div className="absolute top-4 left-4 right-4 z-20 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-0 sm:px-2">
          {!manifest.hasRealFrames ? (
            <div className="inline-flex items-center gap-2 rounded-full border border-brass/60 bg-navy/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-brass backdrop-blur-sm">
              <Film className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                PLACEHOLDER SEQUENCE — Add WebPs to{" "}
                <code className="font-mono text-alabaster">/public/frames/hero/</code>
              </span>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-alabaster/20 bg-navy/75 px-3 py-1 text-[11px] font-medium text-alabaster/80 backdrop-blur-sm">
              {isMobile ? "Mobile Frame Set" : "HD Frame Set"}
            </span>
          )}

          <div className="flex items-center gap-2">
            {loadProgress < 100 && (
              <span className="rounded-full bg-navy/80 px-3 py-1 text-[11px] font-medium text-alabaster/80 tabular-nums backdrop-blur-sm">
                Buffering {loadProgress}%
              </span>
            )}
            <span className="rounded-full border border-alabaster/20 bg-navy/80 px-3 py-1 text-[11px] font-semibold text-alabaster tabular-nums backdrop-blur-sm">
              FRAME {String(currentFrameDisplay).padStart(3, "0")} /{" "}
              {String(totalFrames).padStart(3, "0")}
            </span>
          </div>
        </div>

        {/* Three Scroll-Triggered Text Reveals */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <div className="relative w-full max-w-3xl min-h-[340px] flex items-center">
            {/* Reveal 1 */}
            <div ref={reveal1Ref} className="w-full">
              <p className="inline-flex items-center gap-2 rounded-full border border-brass/40 bg-navy/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brass backdrop-blur-sm">
                Est. {siteConfig.establishedYear} • Kokapet & West Hyderabad
              </p>

              <h1 className="mt-5 font-heading text-4xl font-semibold tracking-tight text-alabaster sm:text-5xl lg:text-6xl leading-[1.12]">
                {homeData.heroTitle}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-alabaster/85 max-w-2xl leading-relaxed">
                {homeData.heroSubtitle}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button href="/projects/ongoing" variant="primary" size="lg">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  Ongoing Projects
                </Button>
                <Button
                  href="/projects/completed"
                  variant="outline"
                  size="lg"
                  className="!border-alabaster/35 !text-alabaster hover:!border-brass hover:!text-brass"
                >
                  Completed Communities
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-alabaster/80">
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brass" aria-hidden="true" />
                  HMDA & TG-RERA Compliant
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brass" aria-hidden="true" />
                  Low-Density Boutique &amp; Gated Layouts
                </li>
              </ul>
            </div>

            {/* Reveal 2 */}
            <div
              ref={reveal2Ref}
              className="invisible absolute inset-0 flex flex-col justify-center opacity-0"
            >
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                <span className="h-px w-6 bg-brass" aria-hidden="true" />
                02 • Architectural Discipline
              </p>
              <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-alabaster sm:text-5xl leading-[1.14]">
                Low-Density Boutique Living Across West Hyderabad
              </h2>
              <p className="mt-4 text-base sm:text-lg text-alabaster/85 max-w-xl leading-relaxed">
                Designed with Design G & Udbhava Architects for abundant natural light, ventilation, and privacy across Kokapet, Narsingi, Manchirevula, Puppalguda & Manikonda.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wider text-alabaster/90">
                <span className="rounded-lg border border-brass/40 bg-navy/70 px-3.5 py-2">
                  2 & 3 BHK Residences
                </span>
                <span className="rounded-lg border border-brass/40 bg-navy/70 px-3.5 py-2">
                  Branded RCC & MEP Specs
                </span>
              </div>
            </div>

            {/* Reveal 3 */}
            <div
              ref={reveal3Ref}
              className="invisible absolute inset-0 flex flex-col justify-center opacity-0"
            >
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                <span className="h-px w-6 bg-brass" aria-hidden="true" />
                03 • Flagship Portfolio
              </p>
              <h2 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-alabaster sm:text-5xl leading-[1.14]">
                From Saanvi Altius in Kokapet to Our Delivered Communities
              </h2>
              <p className="mt-4 text-base sm:text-lg text-alabaster/85 max-w-xl leading-relaxed">
                Inspect verified TG-RERA numbers, floor plans, brochures, and official walkthroughs—or schedule a direct Kokapet site visit.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button href="/projects" variant="primary" size="lg">
                  Explore All Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => openDrawer("Saanvi Altius")}
                  className="!border-alabaster/35 !text-alabaster hover:!border-brass hover:!text-brass"
                >
                  Book Site Visit
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Chapter Progress & Scroll Cue */}
        <div className="pointer-events-none absolute bottom-5 left-4 right-4 z-20 mx-auto flex max-w-7xl items-center justify-between px-0 sm:px-2 text-xs text-alabaster/80">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((ch) => (
              <span
                key={ch}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  activeChapter === ch ? "w-8 bg-brass" : "w-3 bg-alabaster/30"
                }`}
              />
            ))}
            <span className="ml-2 font-semibold tracking-wider uppercase tabular-nums">
              0{activeChapter} / 03
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 font-medium tracking-wider uppercase text-[11px]">
            Scroll to scrub
            <ArrowDown className="h-3.5 w-3.5 text-brass animate-bounce" aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}
