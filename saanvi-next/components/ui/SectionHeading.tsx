import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  actions?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
  actions,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  return (
    <div
      className={`flex flex-col gap-3 ${
        isCentered
          ? "items-center text-center mx-auto max-w-2xl"
          : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={isCentered ? "space-y-2.5" : "space-y-2.5 max-w-2xl"}>
        {eyebrow && (
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-brass">
            <span className="h-px w-6 bg-brass" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-ink leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-base text-ink-muted leading-relaxed">{subtitle}</p>
        )}
      </div>
      {actions && <div className="shrink-0 pt-2 md:pt-0">{actions}</div>}
    </div>
  );
}
