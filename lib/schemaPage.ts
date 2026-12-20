import { PAGE_SEO, type PageKey } from './seo';
import { businessBlock, websiteBlock, webPageBlock, shared, pageOnly } from './schema';

/* ---- Page schema: which blocks each page gets ---- */

const PAGE_SCHEMA: Record<PageKey, () => object[]> = {

  /* ======================== HOME ======================== */
  home: () => [
    websiteBlock(),
    businessBlock(),
    webPageBlock('/', PAGE_SEO.home.title, PAGE_SEO.home.schemaSummary, 'WebPage', false),
  ],

  /* ======================== ABOUT ======================== */
  about: () => shared('about', 'About', 'AboutPage'),

  /* ======================== SERVICES (hub: no Service blocks here) ======================== */
  services: () => shared('services', 'Services', 'CollectionPage'),

  /* ======================== CONTACT ======================== */
  contact: () => shared('contact', 'Contact', 'ContactPage'),

  /* ======================== AREAS SERVED ======================== */
  areasServed: () => shared('areasServed', 'Areas Served'),

  /* ======================== PRIVACY POLICY ======================== */
  policy: () => pageOnly('policy', 'Privacy Policy'),

  /* ======================== TERMS ======================== */
  terms: () => pageOnly('terms', 'Terms & Conditions'),

  /* ======================== SITEMAP ======================== */
  sitemap: () => pageOnly('sitemap', 'Sitemap'),
};

/* ---- getPageSchema: one page's full JSON-LD graph ---- */
export function getPageSchema(key: PageKey) {
  return { '@context': 'https://schema.org', '@graph': PAGE_SCHEMA[key]() };
}
