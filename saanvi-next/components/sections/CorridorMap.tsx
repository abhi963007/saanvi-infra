"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { projects } from "@/data/projects";
import { getGsap } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CorridorNode {
  id: string;
  label: string;
  x: number;
  y: number;
  matches: (microMarket: string) => boolean;
}

// Schematic West Hyderabad micro-market pins (no unverified drive times or km distances)
const CORRIDOR_NODES: CorridorNode[] = [
  {
    id: "kokapet",
    label: "Kokapet",
    x: 195,
    y: 165,
    matches: (m) => m.toLowerCase().includes("kokapet"),
  },
  {
    id: "manchirevula",
    label: "Manchirevula",
    x: 270,
    y: 235,
    matches: (m) => m.toLowerCase().includes("manchirevula"),
  },
  {
    id: "narsingi",
    label: "Narsingi",
    x: 345,
    y: 195,
    matches: (m) => m.toLowerCase() === "narsingi",
  },
  {
    id: "puppalguda",
    label: "Puppalguda",
    x: 425,
    y: 155,
    matches: (m) => m.toLowerCase().includes("puppalguda"),
  },
  {
    id: "manikonda",
    label: "Manikonda / Alkapur",
    x: 525,
    y: 195,
    matches: (m) =>
      m.toLowerCase().includes("manikonda") ||
      m.toLowerCase().includes("alkapur"),
  },
  {
    id: "peeramcheru",
    label: "Peeramcheru / Appa Jn",
    x: 365,
    y: 315,
    matches: (m) =>
      m.toLowerCase().includes("peeramcheru") ||
      m.toLowerCase().includes("appa"),
  },
];

export function CorridorMap() {
  const [selectedId, setSelectedId] = useState<string>("kokapet");
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const roads = svg.querySelectorAll<SVGPathElement>("[data-corridor-path]");
      roads.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: svg,
            start: "top 82%",
            once: true,
          },
        });
      });

      const pins = svg.querySelectorAll<SVGGElement>("[data-corridor-pin]");
      gsap.fromTo(
        pins,
        { scale: 0.7, opacity: 0, transformOrigin: "center" },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: svg,
            start: "top 82%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const activeNode =
    CORRIDOR_NODES.find((n) => n.id === selectedId) ?? CORRIDOR_NODES[0];
  const nodeProjects = projects.filter((p) => activeNode.matches(p.microMarket));

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="West Hyderabad Footprint"
        title="West Hyderabad Corridor Map"
        subtitle="Select a residential micro-market pin to inspect Saanvi Infra Properties developments across our active corridors. (Schematic map — drive distances omitted until verified.)"
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Animated SVG Schematic Map */}
        <div className="lg:col-span-7 rounded-3xl border border-border-subtle bg-navy p-4 sm:p-6 text-alabaster flex flex-col justify-between">
          <svg
            ref={svgRef}
            viewBox="0 0 660 390"
            role="img"
            aria-label="Schematic West Hyderabad Corridor Map with Kokapet, Manchirevula, Narsingi, Puppalguda, Manikonda, and Peeramcheru project pins"
            className="w-full h-auto"
          >
            {/* Subtle schematic grid */}
            <defs>
              <pattern id="corridorGrid" width="36" height="36" patternUnits="userSpaceOnUse">
                <path
                  d="M 36 0 L 0 0 0 36"
                  fill="none"
                  stroke="rgba(245,240,232,0.06)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="660" height="390" rx="16" fill="url(#corridorGrid)" />

            {/* Schematic Osman Sagar / Gandipet Water Body */}
            <path
              d="M 28 245 Q 85 215 115 268 Q 130 335 72 356 Q 20 340 28 245 Z"
              fill="rgba(184,146,74,0.12)"
              stroke="rgba(184,146,74,0.35)"
              strokeWidth="1.2"
            />
            <text x="42" y="298" fill="rgba(245,240,232,0.6)" fontSize="10">
              Osman Sagar
            </text>

            {/* Outer Ring Road & Corridor Arterial Schematic Lines */}
            <path
              data-corridor-path
              d="M 140 35 Q 165 180 265 265 Q 375 340 520 365"
              fill="none"
              stroke="#B8924A"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              data-corridor-path
              d="M 195 165 L 345 195 L 425 155 L 525 195"
              fill="none"
              stroke="rgba(245,240,232,0.38)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              data-corridor-path
              d="M 270 235 L 365 315"
              fill="none"
              stroke="rgba(245,240,232,0.32)"
              strokeWidth="2"
            />

            {/* Corridor Directional Labels */}
            <text x="155" y="54" fill="#B8924A" fontSize="11" fontWeight="600">
              ORR Corridor
            </text>
            <text x="455" y="58" fill="rgba(245,240,232,0.65)" fontSize="11">
              Financial District / Gachibowli →
            </text>

            {/* Interactive Micro-Market Pins */}
            {CORRIDOR_NODES.map((node) => {
              const isSelected = node.id === activeNode.id;
              const count = projects.filter((p) => node.matches(p.microMarket)).length;
              return (
                <g
                  key={node.id}
                  data-corridor-pin
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${node.label} (${count} projects)`}
                  className="cursor-pointer focus:outline-none"
                >
                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="20"
                      fill="rgba(184,146,74,0.22)"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 11 : 8}
                    fill={isSelected ? "#B8924A" : "#F5F0E8"}
                    stroke="#0B1B33"
                    strokeWidth="2.5"
                  />
                  <text
                    x={node.x}
                    y={node.y - 16}
                    textAnchor="middle"
                    fill={isSelected ? "#B8924A" : "#F5F0E8"}
                    fontSize="11.5"
                    fontWeight={isSelected ? "700" : "500"}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-4 flex flex-wrap gap-2">
            {CORRIDOR_NODES.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  node.id === activeNode.id
                    ? "bg-brass text-navy"
                    : "bg-alabaster/10 text-alabaster/80 hover:bg-alabaster/20"
                }`}
              >
                {node.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Micro-Market Community List */}
        <div className="lg:col-span-5 rounded-3xl border border-border-subtle bg-surface-card p-6 flex flex-col justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {activeNode.label}
            </p>
            <h3 className="mt-2 font-heading text-2xl font-semibold text-ink">
              Communities in {activeNode.label}
            </h3>

            <ul className="mt-5 divide-y divide-border-subtle">
              {nodeProjects.map((proj) => (
                <li key={proj.slug} className="py-3.5">
                  <Link
                    href={`/projects/${proj.slug}`}
                    className="group flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-semibold text-ink group-hover:text-brass transition-colors">
                        {proj.name}
                      </div>
                      <div className="text-xs text-ink-muted mt-0.5">
                        {proj.configurations.join(" / ")} • {proj.propertyType}
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-ink-muted group-hover:text-brass shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-border-subtle pt-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brass hover:underline"
            >
              Browse full portfolio <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
