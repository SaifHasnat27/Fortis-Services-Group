import React from 'react';
import Link from 'next/link';

type BaseProps = {
  variant?: 'primary' | 'secondary' | 'third' | 'fourth';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
};

/* ---- Hover shine: a light streak sweeps across once. CSS only, off for reduced motion ---- */
const SHINE = [
  "relative overflow-hidden isolate",
  "before:content-[''] before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-z-10",
  "before:-skew-x-12 before:bg-linear-to-r before:from-transparent before:via-white/45 before:to-transparent",
  "before:-translate-x-full hover:before:translate-x-[500%]",
  "before:transition-transform before:duration-700 before:ease-out",
  "motion-reduce:before:hidden",
].join(" ");

/* ---- Button: with href it renders a link styled as a button (never nest a Button in a link) ---- */
type ButtonProps =
  | (BaseProps & { href?: undefined } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>)
  | (BaseProps & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>);

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-medium transition-all duration-[var(--transition-base)] rounded-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--color-accent)] disabled:opacity-50 disabled:pointer-events-none hover:-translate-y-px hover:shadow-md active:translate-y-0 active:scale-[0.98] cursor-pointer";

  const variantClasses = {

    // Primary — dark fill, thick white border, teal border on hover
    primary:
      "bg-[var(--btn-primary-bg,var(--color-neutral-950))] text-[var(--btn-primary-text,var(--color-neutral-50))] border-2 border-[var(--btn-primary-border,var(--color-white))] hover:bg-[var(--btn-primary-hover-bg,var(--color-neutral-800))] hover:border-[var(--btn-primary-hover-border,var(--color-accent))]",

    // Secondary — quieter sibling on dark. Subtler border, warms on hover.
    secondary:
      "bg-[var(--btn-secondary-bg,var(--color-neutral-800))] text-[var(--btn-secondary-text,var(--color-neutral-100))] border border-[var(--btn-secondary-border,var(--color-neutral-600))] hover:bg-[var(--btn-secondary-hover-bg,var(--color-neutral-700))] hover:border-[var(--btn-secondary-hover-border,var(--color-neutral-400))]",

    // Third — teal tint + teal border, white text, brighter on hover + shine
    third: `bg-accent/15 text-[var(--color-white)] border border-[var(--color-accent)] hover:bg-accent/25 ${SHINE}`,

    // Fourth — primary's dark fill + white edge, third's 1px border, stays dark on hover + shine
    fourth: `bg-[var(--color-neutral-950)] text-[var(--color-white)] border border-[var(--color-white)] hover:bg-[var(--color-neutral-800)] ${SHINE}`,
  };

  const sizes = {
    sm: "px-4 py-2 text-body-md gap-2 min-h-[44px]",
    md: "px-6 py-3 text-label-lg uppercase gap-2 min-h-[44px]",
    lg: "px-8 py-4 text-label-lg uppercase gap-3 min-h-[48px]",
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizes[size]} ${className}`;

  // Site pages via next/link; tel:, mailto: and external URLs as a plain <a> (GTM tracks these by href)
  if (props.href !== undefined) {
    const { href, ...linkProps } = props;
    return href.startsWith('/') ? (
      <Link href={href} className={classes} {...linkProps}>{children}</Link>
    ) : (
      <a href={href} className={classes} {...linkProps}>{children}</a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
