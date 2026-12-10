interface SaanviLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

/** Official logo image, the same file used on saanviproperties.com (white background JPG). */
export const SAANVI_LOGO_SRC = '/images/saanvi/brand/saanvi-properties-logo.jpg';
const LOGO_WIDTH = 493;
const LOGO_HEIGHT = 158;

/**
 * Renders the official Saanvi Infra Properties logo image unchanged. The JPG has a
 * white background, so on dark surfaces it sits on a white rounded badge.
 */
export function SaanviLogo({ variant = 'dark', compact = false }: SaanviLogoProps) {
  const height = compact ? 40 : 60;
  const onDark = variant === 'light';

  return (
    <span
      className="inline-flex items-center select-none"
      style={
        onDark
          ? { background: '#ffffff', borderRadius: compact ? 10 : 12, padding: compact ? '3px 8px' : '6px 12px', lineHeight: 0 }
          : { lineHeight: 0 }
      }
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SAANVI_LOGO_SRC}
        alt="Saanvi Infra Properties"
        width={Math.round((height * LOGO_WIDTH) / LOGO_HEIGHT)}
        height={height}
        style={{ height, width: 'auto', display: 'block' }}
        decoding="async"
      />
    </span>
  );
}
