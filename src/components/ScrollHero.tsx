'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import './scroll-hero.css';

/** Video files (cloud fly-through opening) transitioning into Saanvi Altius architectural reveal. */
const VIDEO_DESKTOP = '/video/hero-scrub.mp4';
const VIDEO_MOBILE = '/video/hero-scrub-mobile.mp4';
const POSTER = '/video/hero-first.jpg';
const FINAL_BUILDING_IMAGE = '/images/saanvi/projects/saanvi-altius/elevation-view_1.jpg';
const SCROLL_LENGTH_VH = 350;
const SCRUB_SMOOTHING = 0.8;
const VIDEO_START = 0.04;
const INTRO_RISE_END = 0.14;
const INTRO_FADE_END = 0.26;
const REVEAL_START = 0.56;
const REVEAL_END = 0.78;
const CONTENT_START = 0.78;
const CONTENT_END = 0.94;
const MOBILE_QUERY = '(max-width: 767px)';

type GsapLike = {
  registerPlugin: (...p: unknown[]) => void;
  context: (fn: () => void, scope?: Element | null) => { revert: () => void };
  to: (target: unknown, vars: Record<string, unknown>) => unknown;
  fromTo: (target: unknown, from: Record<string, unknown>, to: Record<string, unknown>) => unknown;
  set: (target: unknown, vars: Record<string, unknown>) => unknown;
};
type ScrollTriggerLike = {
  create: (vars: Record<string, unknown>) => unknown;
  refresh: () => void;
};
declare global {
  interface Window {
    gsap?: GsapLike;
    ScrollTrigger?: ScrollTriggerLike;
  }
}

/**
 * Scroll-scrubbed cinematic hero with cloud-reveal opening transitioning
 * directly onto Saanvi Altius (Kokapet flagship).
 */
export function ScrollHero({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const finalImgRef = useRef<HTMLImageElement>(null);
  const introBgRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    const finalImg = finalImgRef.current;
    const introBg = introBgRef.current;
    const intro = introRef.current;
    const content = contentRef.current;
    const hint = hintRef.current;
    if (!wrap || !video || !finalImg || !introBg || !intro || !content || !hint) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.style.display = 'none';
      wrap.classList.add('scroll-hero--static');
      introBg.style.opacity = '0';
      intro.style.opacity = '0';
      finalImg.style.opacity = '1';
      finalImg.style.transform = 'scale(1)';
      content.style.opacity = '1';
      content.style.transform = 'translate3d(0, 0, 0)';
      hint.style.opacity = '0';
      return;
    }

    video.src = window.matchMedia(MOBILE_QUERY).matches ? VIDEO_MOBILE : VIDEO_DESKTOP;
    video.muted = true;
    video.load();

    let raf = 0;
    let target = 0;
    let ctx: { revert: () => void } | undefined;
    let pollId = 0;
    let disposed = false;

    const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

    const trySetup = () => {
      if (disposed || ctx || !video.duration) return;
      const gsap = window.gsap;
      const ST = window.ScrollTrigger;
      if (!gsap || !ST) return;

      gsap.registerPlugin(ST);
      ctx = gsap.context(() => {
        const tick = () => {
          if (!video.seeking && video.readyState >= 2) {
            const diff = target - video.currentTime;
            if (Math.abs(diff) > 0.01) {
              video.currentTime += diff * Math.min(1, 0.12 / Math.max(SCRUB_SMOOTHING, 0.05));
            }
          }
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        const applyProgress = (p: number) => {
          const videoProgress = clamp01((p - VIDEO_START) / (REVEAL_END - VIDEO_START));
          const safeMaxTime = Math.max(0, video.duration * 0.72);
          target = Math.min(videoProgress * safeMaxTime, safeMaxTime);

          if (p < INTRO_FADE_END) {
            const riseT = clamp01(p / INTRO_RISE_END);
            const fadeT = clamp01((p - INTRO_RISE_END) / (INTRO_FADE_END - INTRO_RISE_END));
            const fadeBgT = clamp01((p - VIDEO_START) / (INTRO_FADE_END - VIDEO_START));
            const easeRise = 1 - Math.pow(1 - riseT, 2.2);
            introBg.style.opacity = String(1 - fadeBgT);
            introBg.style.transform = `scale(${(1 + fadeBgT * 0.06).toFixed(4)})`;
            intro.style.opacity = String(Math.pow(1 - fadeT, 1.3));
            intro.style.transform = `translate3d(-50%, ${-(easeRise * 36 + fadeT * 24)}px, 0)`;
          } else {
            introBg.style.opacity = '0';
            intro.style.opacity = '0';
          }

          const revealT = clamp01((p - REVEAL_START) / (REVEAL_END - REVEAL_START));
          finalImg.style.opacity = String(revealT);
          finalImg.style.transform = `scale(${(1.06 - revealT * 0.06).toFixed(4)})`;

          const c = clamp01((p - CONTENT_START) / (CONTENT_END - CONTENT_START));
          content.style.opacity = String(c);
          content.style.transform = `translate3d(0, ${(1 - c) * 36}px, 0)`;
          content.style.pointerEvents = c > 0.5 ? 'auto' : 'none';
          const hintOpacity = Math.max(1 - p * 12, 0);
          hint.style.opacity = String(hintOpacity);
          hint.style.pointerEvents = hintOpacity > 0.1 ? 'auto' : 'none';
        };

        const st = ST.create({
          trigger: wrap,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self: { progress: number }) => {
            applyProgress(self.progress);
          },
        }) as { progress?: number } | undefined;
        if (st && typeof st.progress === 'number') {
          applyProgress(st.progress);
        }
      }, wrap);
      ST.refresh();
    };

    const onReady = () => trySetup();
    if (video.readyState >= 1) trySetup();
    else video.addEventListener('loadedmetadata', onReady, { once: true });

    if (!window.gsap || !window.ScrollTrigger) {
      let attempts = 0;
      pollId = window.setInterval(() => {
        attempts += 1;
        if (window.gsap && window.ScrollTrigger) {
          window.clearInterval(pollId);
          trySetup();
        } else if (attempts >= 100) {
          window.clearInterval(pollId);
        }
      }, 50);
    }

    const onWinLoad = () => {
      trySetup();
      window.ScrollTrigger?.refresh();
    };
    window.addEventListener('load', onWinLoad, { once: true });

    return () => {
      disposed = true;
      window.clearInterval(pollId);
      window.removeEventListener('load', onWinLoad);
      video.removeEventListener('loadedmetadata', onReady);
      cancelAnimationFrame(raf);
      ctx?.revert();
      video.removeAttribute('src');
      video.load();
    };
  }, []);

  return (
    <div ref={wrapRef} className="scroll-hero" style={{ height: `${SCROLL_LENGTH_VH}vh` }}>
      <div className="scroll-hero__stage">
        <div className="scroll-hero__box">
          <video
            ref={videoRef}
            className="scroll-hero__video"
            poster={POSTER}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
          />
          <img
            ref={finalImgRef}
            src={FINAL_BUILDING_IMAGE}
            alt="Saanvi Altius — Luxury Gated 3 BHK Residences in Kokapet"
            className="scroll-hero__final-img"
            style={{ opacity: 0 }}
          />
          <div ref={introBgRef} className="scroll-hero__intro-bg" aria-hidden="true" />
          <div className="scroll-hero__shade" />
          <div ref={introRef} className="scroll-hero__intro">
            <div className="scroll-hero__intro-eyebrow">
              <span className="scroll-hero__intro-eyeline scroll-hero__intro-eyeline--left" aria-hidden="true" />
              <span className="scroll-hero__intro-welcome">WELCOME TO</span>
              <span className="scroll-hero__intro-eyeline scroll-hero__intro-eyeline--right" aria-hidden="true" />
            </div>
            <p className="scroll-hero__intro-title">
              S<span className="scroll-hero__intro-swash">A</span>ANVI INFRA PROPERTIES
            </p>
            <p className="scroll-hero__intro-subtitle">
              Trust, It&apos;s What We Build.
            </p>
            <div className="scroll-hero__intro-flare" aria-hidden="true">
              <span className="scroll-hero__intro-flare-line" />
              <span className="scroll-hero__intro-flare-glow" />
            </div>
          </div>
          <div ref={contentRef} className="scroll-hero__content">
            {children}
          </div>
          <button
            ref={hintRef}
            type="button"
            className="scroll-hero__hint"
            aria-label="Scroll down"
            onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
          >
            <span>Scroll</span>
            <i />
          </button>
        </div>
      </div>
    </div>
  );
}
