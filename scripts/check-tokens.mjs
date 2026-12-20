// Fails if a component bypasses the design tokens in app/globals.css.
//
// Text: only the text tokens, never a hand-set size, line height or letter spacing.
//   text-heading-2xl/xl/lg/md/sm/xs, text-body-xl/lg/md/sm, text-label-lg/md/sm
// Spacing: Tailwind's 4px scale in whole steps (0.5 allowed for hairline nudges),
//   section spacing via py-section-sm/md/lg or SectionWrapper size,
//   no hand-typed values like p-[13px] (layout vars / env() are fine).
//
// Run: npm run check:tokens   (also runs as part of npm run lint)
// Google Ads LPs are skipped: they use their own system (components/googleAds/ui/styles.ts).

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();
const DIRS = ["app", "components"];
const SKIP_DIRS = ["googleAds", "(googleAds)"];

// Allowed one-offs: the logo wordmark and the testimonial star glyphs.
const ALLOWED_FILES = ["components/layout/Wordmark.tsx"];
const ALLOWED_LINES = [/Wordmark/, /tracking-\[0\.2em\]/, /text-3xl/];

const V = "(?<![\\w-])(?:[a-z0-9]+:)*"; // start of a class, with optional md:/hover: prefixes
const SPACE = "-?(?:p|px|py|pt|pb|pl|pr|ps|pe|m|mx|my|mt|mb|ml|mr|ms|me|gap|gap-x|gap-y|space-x|space-y)";

const RULES = [
  // Text
  { re: new RegExp(`${V}text-(?:xs|sm|base|lg|[2-9]?xl)(?![\\w-])`), msg: "stock Tailwind text size (use a text token)" },
  { re: new RegExp(`${V}text-\\[(?:length:)?(?:clamp|calc|min|max|\\d|\\.\\d)`), msg: "hard-coded text size (use a text token)" },
  { re: new RegExp(`${V}leading-(?:none|tight|snug|normal|relaxed|loose|\\d|\\[)`), msg: "hand-set line height (use a text token)" },
  { re: new RegExp(`${V}tracking-(?:tighter|tight|normal|wide|wider|widest|\\[)`), msg: "hand-set letter spacing (use a text token)" },
  { re: /var\(--(?:font-size|leading|tracking)-/, msg: "legacy text variable (use a text token)" },
  // Spacing
  { re: new RegExp(`${V}${SPACE}-[1-9]\\d*\\.5(?![\\w-])`), msg: "half-step spacing (use a whole step)" },
  { re: new RegExp(`${V}${SPACE}-\\[(?![^\\]]*(?:var\\(|env\\())`), msg: "hand-typed spacing (use the scale or a section token)" },
  { re: /var\(--section-padding-y\)/, msg: "legacy section variable (use py-section-sm/md/lg)" },
];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (!SKIP_DIRS.includes(name)) walk(p, out);
    } else if (/\.(tsx|ts|jsx|js)$/.test(name)) {
      out.push(p);
    }
  }
  return out;
}

const problems = [];
for (const d of DIRS) {
  for (const file of walk(join(ROOT, d))) {
    const rel = relative(ROOT, file).split(sep).join("/");
    if (ALLOWED_FILES.includes(rel)) continue;
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      if (ALLOWED_LINES.some((re) => re.test(line))) return;
      for (const { re, msg } of RULES) {
        const m = line.match(re);
        if (m) problems.push(`${rel}:${i + 1}  ${msg}: "${m[0]}"`);
      }
    });
  }
}

if (problems.length) {
  console.error(`\nToken check failed (${problems.length}):\n`);
  console.error(problems.join("\n"));
  console.error("\nSee TEXT TOKENS and SPACING TOKENS in app/globals.css.\n");
  process.exit(1);
}
console.log("Token check passed.");
