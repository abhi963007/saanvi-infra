'use client';

import { useEffect, useState, type ReactNode } from 'react';
import './scroll-hero.css';
import './hero-slider.css';

const SLIDE_INTERVAL_MS = 5500;

/**
 * Full-screen image slider hero. `children` (the New Launch content) stays
 * fixed on top while the background images cross-fade.
 * Reuses the .scroll-hero--static layout from scroll-hero.css.
 */
export function HeroSlider({ images, children }: { images: string[]; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = images.length;

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), SLIDE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const go = (n: number) => setIndex((n + count) % count);

  return (
    <div
      className="scroll-hero scroll-hero--static hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="scroll-hero__stage">
        <div className="scroll-hero__box">
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              aria-hidden="true"
              className={`hero-slider__img${i === index ? ' is-active' : ''}`}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          ))}
          <div className="scroll-hero__shade" />
          <div className="scroll-hero__content">{children}</div>
          {count > 1 && (
            <>
              <button type="button" className="hero-slider__arrow hero-slider__arrow--prev" aria-label="Previous slide" onClick={() => go(index - 1)}>
                ‹
              </button>
              <button type="button" className="hero-slider__arrow hero-slider__arrow--next" aria-label="Next slide" onClick={() => go(index + 1)}>
                ›
              </button>
              <div className="hero-slider__dots">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className={`hero-slider__dot${i === index ? ' is-active' : ''}`}
                    aria-label={`Go to slide ${i + 1}`}
                    aria-current={i === index}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
