import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { seoServiceList } from '@/content/seoServiceList';

const ROW = 'flex items-center justify-between gap-4 py-4 text-body-md';

/* ---- Same parent service as the current page, minus the current page ---- */
export function getRelated(current: string) {
  const group = Object.values(seoServiceList).find((list) => list.some((s) => s.href === current)) ?? [];
  return group.filter((s) => s.href !== current);
}

/* ---- Related Services: auto list, linked if href, plain text if not built yet ---- */
export default function RelatedServices({ current }: { current: string }) {
  const related = getRelated(current);
  if (!related.length) return null;

  return (
    <div>
      <h3 className="text-label-sm font-medium uppercase text-[var(--text-primary)] mb-4">Related Services</h3>
      <ul className="border-t border-[var(--border)]">
        {related.map(({ name, href }) => (
          <li key={name} className="border-b border-[var(--border)]">
            {href ? (
              <Link
                href={href}
                className={`group ${ROW} text-[var(--text-primary)] hover:text-[var(--text-accent)] transition-colors duration-[var(--transition-fast)]`}
              >
                {name}
                <ArrowRight aria-hidden="true" className="w-4 h-4 shrink-0 transition-transform duration-[var(--transition-fast)] group-hover:translate-x-1" />
              </Link>
            ) : (
              <span className={`${ROW} text-[var(--text-secondary)]`}>{name}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
