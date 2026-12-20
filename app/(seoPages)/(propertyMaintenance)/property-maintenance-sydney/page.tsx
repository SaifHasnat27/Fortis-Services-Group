import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as propertyMaintenance from '@/content/propertyMaintenance';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Commercial Property Maintenance: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/property-maintenance-sydney',
  group: propertyMaintenance,

  /* ======================== META ======================== */
  meta: {
    title: 'Property Maintenance Sydney | Multi Trade Repairs 24/7',
    description: `Commercial property maintenance across Sydney for offices, retail, aged care, strata buildings and more. Licensed trades, 24/7. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Property Maintenance Sydney',
    tagline: 'One Helpdesk for Every Trade',
    subheading: 'Commercial property maintenance across Sydney for offices, shops, warehouses, aged care facilities and other properties, with licensed trades available 24/7.',
    image: '/images/services/commercial-property-maintenance-service.webp',
    imageAlt: 'Commercial property maintenance',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Property Maintenance Services Across Sydney',
    text: [
      'Fortis Services Group provides property maintenance across Sydney for businesses, property managers, strata managers and others who need reliable trades to keep their properties in good working order.',
      'We handle repairs and planned maintenance across every trade, so problems at your property are fixed quickly and scheduled work is done on time.',
    ],
    listTitle: 'Property Maintenance We Cover',
    list: [
      'Electrical and lighting repairs',
      'Plumbing and leaking taps',
      'Air conditioning and refrigeration',
      'Doors, locks and hardware',
      'Painting, plastering and patching',
      'General repairs and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Property Maintenance Done in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Need Something Fixed at Your Property?',
    subheading: 'Call us now and we’ll send the right tradesperson to your property.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Property Maintenance in Sydney',
    blocks: [
      {
        title: 'Maintenance for Commercial Properties',
        text: [
          'Commercial tenants and owners need repairs that fit around trading hours and the people using the building, from office staff to residents in aged care. We handle everyday faults such as lights out, blocked drains, sticking doors and air conditioning that has stopped cooling, along with planned work such as servicing, painting and safety checks. Work is scheduled outside trading hours or on weekends where that suits the site.',
        ],
      },
      {
        title: 'Maintenance for Landlords and Property Managers',
        text: [
          'Landlords, property managers and real estate agencies need a contractor who can take a work order, get the job done and report back with clear costs. Our team works from your work order, arranges access to the property and sends the invoice with notes and photos of the completed job. Jobs above your approval limit are quoted first so you can get the owner’s sign off.',
        ],
      },
      {
        title: 'Strata Maintenance for Owners Corporations',
        text: [
          'Under NSW strata law, the owners corporation is responsible for the [maintenance and repair of common property](https://www.nsw.gov.au/housing-and-construction/strata/living/repairs-and-maintenance). Strata managers call on us for common property repairs such as lobby doors and intercoms, car park lighting, stairwell handrails, gutters and shared plumbing. Work valued over $30,000 needs at least two independent quotes, and we provide detailed written quotes for the committee to compare.',
        ],
      },
      {
        title: 'Reactive and Planned Maintenance',
        text: [
          'Reactive maintenance covers faults that come up without warning, such as a leaking pipe, a power fault or a broken lock. Planned maintenance covers scheduled work that keeps the property in good condition, such as servicing air conditioning and refrigeration, cleaning gutters and checking safety equipment. Most properties need both, and a planned schedule reduces the number of urgent callouts over time.',
        ],
      },
      {
        title: 'Trades We Cover',
        text: [
          'Our team covers electrical, plumbing, air conditioning, refrigeration, carpentry, painting, plastering, general repairs and more, with licensed tradespeople for each type of work. Our [commercial electrician](/commercial-electrician-sydney), [commercial plumber](/commercial-plumber-sydney), [commercial air conditioning](/commercial-air-conditioning-sydney) and [refrigeration repairs](/refrigeration-repairs-sydney) pages cover each trade in more detail. For buildings that need an ongoing program, our [facilities management](/facilities-management-sydney) service handles scheduling, compliance and reporting, and our [building maintenance](/building-maintenance-sydney) team looks after the roof, structure and common areas.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared property maintenance ones) ======================== */
  faqs: {
    title: 'Property Maintenance FAQs',
    items: [
      {
        q: 'Do you maintain aged care facilities?',
        a: 'Yes. We carry out repairs and planned maintenance in aged care facilities, with work scheduled around residents and care routines and records kept for compliance.',
      },
      {
        q: 'Are your tradespeople licensed and insured?',
        a: 'Yes. Our tradespeople hold the NSW licences required for their trade, and every job is covered by our public liability insurance.',
      },
      ...faqs.propertyMaintenance,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function PropertyMaintenancePage() {
  return <TemplateServicePages page={page} />;
}
