import Link from 'next/link';

/* ---- TextWithLinks: plain text where [label](/url) becomes a site-styled link ---- */
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const STYLE = 'text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--text-accent)] transition-colors duration-[var(--transition-fast)]';

export default function TextWithLinks({ text }: { text: string }) {
  const parts = text.split(LINK);
  // split gives [text, label, url, text, label, url, ...]
  return parts.map((part, i) => {
    if (i % 3 === 0) return part;
    if (i % 3 === 2) return null;
    const href = parts[i + 1];
    return href.startsWith('/') ? (
      <Link key={i} href={href} className={STYLE}>{part}</Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={STYLE}>{part}</a>
    );
  });
}
