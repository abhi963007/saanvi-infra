export function SaanviLogo({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="34"
        viewBox="0 0 44 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Architectural twin-roof silhouette in Brass & currentColor */}
        <path
          d="M4 22L18 7L30 19"
          stroke="#B8924A"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <path
          d="M14 27L26 14L40 27"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <path
          d="M9 34H35"
          stroke="#B8924A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect x="20" y="23" width="4" height="7" fill="#B8924A" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-lg sm:text-xl font-semibold tracking-[0.1em] uppercase text-ink">
          SΛΛNVI
        </span>
        {!compact && (
          <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-brass mt-1">
            Infra Properties
          </span>
        )}
      </span>
    </span>
  );
}
