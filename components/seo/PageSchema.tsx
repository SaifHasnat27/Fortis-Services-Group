import { getPageSchema } from '@/lib/schemaPage';
import type { PageKey } from '@/lib/seo';

/* ---- PageSchema: a page's JSON-LD. "<" escaped per Next.js docs ---- */
export default function PageSchema({ page }: { page: PageKey }) {
  const json = JSON.stringify(getPageSchema(page)).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
