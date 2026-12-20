# Fortis Services Group Website

## Technology Stack
- Next.js 16 (App Router) & React 19
- Tailwind CSS v4
- Framer Motion
- Zod + React Hook Form
- TypeScript (Strict)

## Code Style
- **Components**: Functional components with hooks.
- **Animations**: Scroll reveals = `<Reveal index?>` from `components/animations/Reveal.tsx` (Framer). Never above the fold. Never wrap a page in a fade-in (hurts LCP). No GSAP. Content swaps (carousels) = CSS fade, see `TestimonialsCarousel`.
- **Styling**: Tailwind classes preferred. Theme tokens must be used from `globals.css` variables.
- **Naming**: 
  - Files: kebab-case or PascalCase for components.
  - Components: PascalCase.
- **Layout**: Use `<SectionWrapper />` for all major page sections.

## Theme & Styling Tokens
- **Backgrounds**: Use `bg-base-secondary` (main body background) and `bg-base` (card/lifted elements background).
- **Text**: Use `text-primary` (headings/primary text), `text-secondary` (supporting copy), and `text-muted` (labels/captions).
- **Text sizes**: Only use the tokens: `text-heading-2xl/xl/lg/md/sm/xs` (`2xl` = short page titles only), `text-body-xl/lg/md/sm`, `text-label-lg/md/sm` (labels with `uppercase`). Each sets size, line height, letter spacing and font (heading tokens = `--font-display`, body/label = `--font-body`, set in `app/layout.tsx`). Don't add font classes to tokened text; use `font-display` / `font-body` only to deliberately override. No `text-sm`, `text-[...]`, `leading-*` or `tracking-*`. Values are hand-picked in `globals.css` (TEXT TOKENS). `npm run check:tokens` enforces it.
- **Spacing**: Small spacing uses Tailwind's 4px scale in whole steps (`p-4`, `gap-6`, `mb-14`; `0.5` only for hairline nudges). No `1.5`/`2.5` half steps, no hand-typed values like `p-[13px]`. Section top/bottom spacing uses `<SectionWrapper size="sm|md|lg">` (default `md`) or `py-section-sm/md/lg`; values in `globals.css` (SPACING TOKENS). `npm run check:tokens` enforces it. Google Ads LPs (`components/googleAds/`) use their own `ui/styles.ts`.
- **Borders**: Use `border-[var(--border)]` (subtle default border) and `hover:border-[var(--border-dark)]` (active/hover focus state).
- **Gutter**: `.section-wrapper` side padding = `--container-gutter-mobile/desktop` (fixed rem, never vw).
- **Section headings**: `<SectionHeader title eyebrow? intro? size="lg|md" as?>`. Item titles inside cards stay plain `h3`.
- **Cards**: Every card is `<Card>` from `components/ui/Cards.tsx`, never hand-built or `.card` (`.card` is legacy, LPs only).
  - `size`: `none|sm|md|lg` (padding). `hover`: `none` (default) | `simple` (3px lift + border glow) | `special` (white border, no move) | `3d` (bouncy lift + grow, grows `.icon-wrapper`).
  - Hover values live in `Cards.tsx`; colours/timing come from `globals.css`. No shadows (noise on dark). Hover + `will-change` are desktop-only by design.
  - Groups of cards: `<CardGrid cols={1|2|3}>`, gap = `--spacing-grid`. Never hand-write card grid gaps.
- **Reusable sections**: icon/title/detail row lists = `ListCards` (data + one line). Opening hours = `OpeningHours`.

## Key Files
- `app/globals.css`: Theme tokens and Tailwind config.
- `lib/constants.ts`: Business information (`BUSINESS` constant).
- `components/forms/ContactForm.tsx`: Shared contact form.

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`

## Conventions
- Use `BUSINESS` constant for all business details.
- Never edit `ContactForm.tsx` or `lib/tracking.ts` during styling work. Never touch `components/googleAds/` (live ads).
- Comments: one-line labels only (`/* ---- Cards ---- */`). No multi-line explanations.
