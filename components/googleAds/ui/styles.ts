import type { CSSProperties } from "react";

// LP design system: the Google Ads pages' own "globals".
// LP_TOKENS holds every type value the LPs use. It is applied once on the LP
// template root (template1.tsx), so changes to globals.css type values do not
// reach the LPs. Colours, borders and cards are still shared with the site.
// Change a value here and every LP section updates.
//
//   H1     40–64px   page title (hero only), clearly above H2
//   H2     36–48px   --lp-font-size-display, every section heading
//   H3     24px      grid card titles  /  H3_ROW 18–20px row-style card titles
//   LEAD   16–18px   hero subheading, CTA paragraph
//   BODY   14px      --lp-font-size-sm, card copy
//   LABEL  11px      --lp-font-size-xs, eyebrows / small uppercase labels

export const LP_TOKENS = {
  // Fonts: point at the fonts loaded in app/layout.tsx.
  "--lp-font-display": "var(--font-display)",
  "--lp-font-body": "var(--font-body)",

  // Sizes
  "--lp-font-size-display": "clamp(2.25rem, 4vw, 3rem)",
  "--lp-font-size-body": "1rem",
  "--lp-font-size-sm": "0.875rem",
  "--lp-font-size-xs": "0.6875rem",

  // Line heights
  "--lp-leading-snug": "1.25",
  "--lp-leading-normal": "1.6",
  "--lp-leading-relaxed": "1.75",

  // Letter spacing
  "--lp-tracking-wider": "0.14em",
  "--lp-tracking-widest": "0.2em",
} as CSSProperties;

/** LP page base (replaces the site's body text defaults). Goes on the template root with LP_TOKENS. */
export const ROOT_LP =
  "font-[family-name:var(--lp-font-body)] text-[length:var(--lp-font-size-body)] [line-height:var(--lp-leading-normal)]";

/** Page title. Hero only. */
export const H1_LP =
  "font-[family-name:var(--lp-font-display)] font-bold text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] tracking-[-0.02em] text-[var(--text-primary)]";

/** Section heading. Every section, including FAQ and CTA. Not bold (matches homepage). */
export const H2_LP =
  "font-[family-name:var(--lp-font-display)] text-[length:var(--lp-font-size-display)] leading-[1.1] tracking-[-0.02em] text-[var(--text-primary)]";

/** Grid card title (same as homepage ServiceCards). */
export const H3_LP =
  "font-[family-name:var(--lp-font-display)] text-[1.5rem] text-[var(--text-primary)] leading-[var(--lp-leading-snug)] text-left";

/** Row-style card title (same as homepage ICP / WhyUs). */
export const H3_ROW_LP =
  "font-[family-name:var(--lp-font-display)] text-lg md:text-xl font-medium text-[var(--text-primary)] leading-[var(--lp-leading-snug)] text-left";

/** Lead paragraph: hero subheading, CTA paragraph. */
export const LEAD_LP =
  "text-base sm:text-lg text-[var(--text-secondary)] font-light leading-[var(--lp-leading-relaxed)]";

/** Review quote (review cards). */
export const QUOTE_LP =
  "font-[family-name:var(--lp-font-display)] italic font-light text-xl leading-[var(--lp-leading-snug)] text-[var(--text-primary)]";

/** Card body copy. */
export const BODY_LP =
  "text-[length:var(--lp-font-size-sm)] text-[var(--text-secondary)] font-light leading-[var(--lp-leading-relaxed)] text-left";

/** Small uppercase label / eyebrow. */
export const LABEL_LP =
  "text-[length:var(--lp-font-size-xs)] font-medium tracking-[0.18em] uppercase text-[var(--text-muted)]";

/** Accent label: teal snippet to brighten a section (eyebrows above H1/H2). */
export const LABEL_ACCENT_LP =
  "text-[length:var(--lp-font-size-xs)] font-medium tracking-[0.18em] uppercase text-[var(--text-accent)]";

/** Hero accent line under the H1 (key selling point, e.g. "24/7 Emergency Repairs Sydney Wide"). */
export const ACCENT_LINE_LP =
  "text-sm sm:text-base font-semibold tracking-[0.21em] uppercase text-[var(--text-accent)]";

/** Card icon: accent, thin stroke, same as homepage ServiceCards / QuickContact. */
export const ICON_LP = "w-8 h-8 stroke-1 text-[var(--color-accent)]";
