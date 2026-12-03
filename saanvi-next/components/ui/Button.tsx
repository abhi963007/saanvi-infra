import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-brass text-navy hover:bg-[#a6813d] focus-visible:ring-brass font-semibold shadow-sm",
  secondary:
    "bg-navy text-alabaster hover:bg-[#13294d] dark:bg-alabaster dark:text-navy dark:hover:bg-[#e8e0d2] focus-visible:ring-navy font-semibold",
  outline:
    "border border-border-subtle bg-transparent text-ink hover:border-brass hover:text-brass focus-visible:ring-brass font-medium",
  ghost:
    "bg-transparent text-ink hover:bg-surface-muted focus-visible:ring-brass font-medium",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3.5 py-2 text-sm rounded-lg min-h-9",
  md: "px-5 py-2.5 text-sm sm:text-base rounded-lg min-h-11",
  lg: "px-6 py-3 text-base rounded-xl min-h-12",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes =
    `inline-flex items-center justify-center gap-2 transition-colors duration-200 ` +
    `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ` +
    `disabled:opacity-50 disabled:pointer-events-none cursor-pointer ` +
    `${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...rest } = props;
    if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:") || href.endsWith(".pdf")) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined}
          rel={href.startsWith("http") || href.endsWith(".pdf") ? "noopener noreferrer" : undefined}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={(props as ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
