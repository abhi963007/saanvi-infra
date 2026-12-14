'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const MIN = 1;
const MAX = 4;
const STEP = 0.5;

type View = { scale: number; x: number; y: number };
const START: View = { scale: 1, x: 0, y: 0 };

/**
 * Image with real zoom in / zoom out: +/− buttons, mouse wheel, double-click,
 * pinch on touch screens, and drag to move around while zoomed.
 * Remount it (key={src}) to start every new image at 100%.
 */
export function ZoomableImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>(START);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef<{ x: number; y: number; vx: number; vy: number } | null>(null);
  const pinch = useRef<{ dist: number; scale: number } | null>(null);
  const moved = useRef(false);

  const clamp = useCallback((v: View): View => {
    const scale = Math.min(MAX, Math.max(MIN, v.scale));
    const el = frameRef.current;
    if (!el || scale === 1) return { scale, x: 0, y: 0 };
    const maxX = ((scale - 1) * el.clientWidth) / 2;
    const maxY = ((scale - 1) * el.clientHeight) / 2;
    return {
      scale,
      x: Math.min(maxX, Math.max(-maxX, v.x)),
      y: Math.min(maxY, Math.max(-maxY, v.y)),
    };
  }, []);

  const zoomBy = useCallback(
    (delta: number) => setView((v) => clamp({ ...v, scale: v.scale + delta })),
    [clamp]
  );

  // Wheel zoom needs a non-passive listener so the page does not scroll behind the viewer.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setView((v) => clamp({ ...v, scale: v.scale * (e.deltaY < 0 ? 1.15 : 1 / 1.15) }));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [clamp]);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved.current = false;
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale: view.scale };
      drag.current = null;
    } else {
      drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch.current && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const scale = pinch.current.scale * (dist / pinch.current.dist);
      moved.current = true;
      setView((v) => clamp({ ...v, scale }));
      return;
    }
    if (drag.current && view.scale > 1) {
      const dx = e.clientX - drag.current.x;
      const dy = e.clientY - drag.current.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved.current = true;
      setView((v) => clamp({ ...v, x: drag.current!.vx + dx, y: drag.current!.vy + dy }));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) drag.current = null;
  };

  const zoomed = view.scale > 1.001;

  return (
    <div className="zoom-img">
      <div
        ref={frameRef}
        className={`zoom-img__frame${zoomed ? ' is-zoomed' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={() => setView((v) => (v.scale > 1 ? START : clamp({ scale: 2.5, x: 0, y: 0 })))}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          className={className}
          style={{ transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})` }}
        />
      </div>
      <div className="zoom-img__controls" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Zoom out" disabled={view.scale <= MIN} onClick={() => zoomBy(-STEP)}>
          −
        </button>
        <span className="zoom-img__level" aria-live="polite">
          {Math.round(view.scale * 100)}%
        </span>
        <button type="button" aria-label="Zoom in" disabled={view.scale >= MAX} onClick={() => zoomBy(STEP)}>
          +
        </button>
        <button type="button" className="zoom-img__reset" aria-label="Reset zoom" disabled={!zoomed} onClick={() => setView(START)}>
          Reset
        </button>
      </div>
    </div>
  );
}
