"use client";

import { useEffect, useRef, useState } from "react";
import type { StatMetric } from "@/data/types";
import { getGsap } from "@/lib/gsap";

export function StatCounter({ metric }: { metric: StatMetric }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(metric.value);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const counter = { val: 0 };
      setDisplayValue(0);
      gsap.to(counter, {
        val: metric.value,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => {
          setDisplayValue(Math.round(counter.val));
        },
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setDisplayValue(metric.value);
    });

    return () => mm.revert();
  }, [metric.value]);

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-border-subtle bg-surface-card p-6 transition-colors"
    >
      <div className="font-heading text-3xl sm:text-4xl font-semibold text-ink tabular-nums">
        {displayValue.toLocaleString("en-IN")}
        <span className="text-brass">{metric.suffix}</span>
      </div>
      <div className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
        {metric.label}
      </div>
      {metric.todoNote && (
        <p className="mt-2 text-[11px] leading-snug text-brass">
          {metric.todoNote}
        </p>
      )}
    </div>
  );
}
