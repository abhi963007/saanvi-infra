interface SaanviLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

/**
 * Crisp transparent vector logo matching Saanvi Infra Properties 2026 brand mark
 * (Deep Navy #183860 + Architectural Brass Gold #b88848 roof emblem & SΛΛNVI wordmark).
 */
export function SaanviLogo({ variant = 'dark', compact = false }: SaanviLogoProps) {
  const navy = variant === 'light' ? '#FFFFFF' : '#183860';
  const subColor = variant === 'light' ? 'rgba(250, 248, 244, 0.86)' : '#183860';
  const gold = '#B88848';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 34 : 38}
        height={compact ? 30 : 34}
        viewBox="0 0 56 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M4 31V4H39L52 15V26L33 11H13V20L4 31Z" fill={gold} />
        <path d="M4 44V37H23V28L13 18H31L52 34V44H4Z" fill={navy} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-sans font-bold tracking-[0.09em] uppercase"
          style={{ color: navy, fontSize: compact ? '15px' : '17px', lineHeight: 1 }}
        >
          SΛΛNVI
        </span>
        <span
          className="font-sans font-semibold tracking-[0.2em] uppercase mt-1"
          style={{ color: subColor, fontSize: compact ? '8.5px' : '9.5px', lineHeight: 1 }}
        >
          INFRA PROPERTIES
        </span>
      </span>
    </span>
  );
}
