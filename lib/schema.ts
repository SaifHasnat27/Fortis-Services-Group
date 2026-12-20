import { BUSINESS } from './constants';
import type { Service } from './servicesData';
import { PAGE_SEO, type PageKey } from './seo';

/* ---- Schema blocks: reusable pieces, combined per page in schemaPage.ts ---- */

type Block = Record<string, unknown>;
export type Crumb = { name: string; path: string };
export type FAQ = { q: string; a: string };

/* ---- IDs and URLs ---- */
export const absUrl = (path: string) => (path === '/' ? `${BUSINESS.url}/` : `${BUSINESS.url}${path}`);
export const BUSINESS_ID = `${BUSINESS.url}/#business`;
export const WEBSITE_ID = `${BUSINESS.url}/#website`;

/* ---- Defaults: used unless a page passes its own list in schemaPage.ts ---- */
export const DEFAULT_AREA_SERVED = ['Sydney', 'Wollongong', 'Central Coast'];
export const DEFAULT_KNOWS_ABOUT = [
  'Refrigeration repairs',
  'Cool room repairs',
  'Commercial property maintenance',
  'Electrical services',
  'Plumbing services',
  'Air conditioning repairs',
];

const places = (names: string[]) => names.map((name) => ({ '@type': 'Place', name }));
const ALL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/* ---- Business: full details. Goes on every indexable page (via shared) ---- */
export type BusinessOptions = { areaServed?: string[]; knowsAbout?: string[] };

export function businessBlock({ areaServed = DEFAULT_AREA_SERVED, knowsAbout = DEFAULT_KNOWS_ABOUT }: BusinessOptions = {}): Block {
  const { locality, region, postcode, country } = BUSINESS.postalAddress;
  return {
    '@type': ['HVACBusiness', 'Electrician', 'Plumber'],
    '@id': BUSINESS_ID,
    name: BUSINESS.name,
    url: absUrl('/'),
    telephone: BUSINESS.phoneIntl,
    email: BUSINESS.email,
    logo: absUrl('/images/og/logo.png'),
    image: absUrl('/images/og/logo.png'),
    address: {
      '@type': 'PostalAddress',
      addressLocality: locality,
      addressRegion: region,
      ...(postcode && { postalCode: postcode }),
      addressCountry: country,
    },
    areaServed: places(areaServed),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: '24/7 emergency breakdown line',
        telephone: BUSINESS.phoneIntl,
        areaServed: 'AU-NSW',
        availableLanguage: 'English',
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ALL_DAYS,
          opens: '00:00',
          closes: '23:59',
        },
      },
      {
        '@type': 'ContactPoint',
        contactType: 'office',
        telephone: BUSINESS.phoneIntl,
        email: BUSINESS.email,
        areaServed: 'AU-NSW',
        availableLanguage: 'English',
      },
    ],
    hasMap: BUSINESS.googleBusinessProfile,
    sameAs: [BUSINESS.googleBusinessProfile],
    identifier: { '@type': 'PropertyValue', propertyID: 'ABN', value: BUSINESS.abn },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'ARC Refrigerant Trading Authorisation',
      identifier: BUSINESS.rta,
    },
    knowsAbout,
  };
}

/* ---- Website ---- */
export function websiteBlock(): Block {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: absUrl('/'),
    name: BUSINESS.name,
    inLanguage: 'en-AU',
    publisher: { '@id': BUSINESS_ID },
  };
}

/* ---- Web page (type: WebPage, AboutPage, ContactPage, CollectionPage...) ---- */
export function webPageBlock(
  path: string,
  name: string,
  description: string,
  type = 'WebPage',
  hasCrumbs = true,
  aboutBusiness = true,
): Block {
  return {
    '@type': type,
    '@id': `${absUrl(path)}#webpage`,
    url: absUrl(path),
    name,
    description,
    inLanguage: 'en-AU',
    isPartOf: { '@id': WEBSITE_ID },
    ...(aboutBusiness && { about: { '@id': BUSINESS_ID } }),
    ...(hasCrumbs && { breadcrumb: { '@id': `${absUrl(path)}#breadcrumb` } }),
  };
}

/* ---- Breadcrumb: Home > ... > this page ---- */
export function breadcrumbBlock(path: string, trail: Crumb[]): Block {
  const crumbs = [{ name: 'Home', path: '/' }, ...trail];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absUrl(path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absUrl(c.path),
    })),
  };
}

/* ---- Service: ONLY on that service's own page (future template). areaServed defaults to DEFAULT_AREA_SERVED ---- */
export function serviceBlock(path: string, service: Service, areaServed: string[] = DEFAULT_AREA_SERVED): Block {
  return {
    '@type': 'Service',
    '@id': `${absUrl(path)}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.shortDesc,
    url: absUrl(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: places(areaServed),
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'Facility managers, property managers, hospitality and commercial businesses',
    },
  };
}

/* ---- FAQ: built from the same array the visible FAQ renders. Not used on any page yet ---- */
export function faqBlock(path: string, items: FAQ[]): Block {
  return {
    '@type': 'FAQPage',
    '@id': `${absUrl(path)}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/* ---- Shared: every indexable page except home = business + page + breadcrumb ---- */
export function shared(key: PageKey, crumb: string, type = 'WebPage', business: BusinessOptions = {}): Block[] {
  const { canonical, title, schemaSummary } = PAGE_SEO[key];
  return [
    businessBlock(business),
    webPageBlock(canonical, title, schemaSummary, type),
    breadcrumbBlock(canonical, [{ name: crumb, path: canonical }]),
  ];
}

/* ---- Page only: legal pages = page + breadcrumb, no business ---- */
export function pageOnly(key: PageKey, crumb: string): Block[] {
  const { canonical, title, schemaSummary } = PAGE_SEO[key];
  return [
    webPageBlock(canonical, title, schemaSummary, 'WebPage', true, false),
    breadcrumbBlock(canonical, [{ name: crumb, path: canonical }]),
  ];
}
