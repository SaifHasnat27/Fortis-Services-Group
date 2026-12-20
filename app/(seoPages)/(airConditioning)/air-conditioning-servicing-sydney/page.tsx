import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as airConditioning from '@/content/airConditioning';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Air Conditioning Servicing: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/air-conditioning-servicing-sydney',
  group: airConditioning,

  /* ======================== META ======================== */
  meta: {
    title: 'Air Conditioning Servicing Sydney | Available 24/7',
    description: `Air conditioning servicing across Sydney for businesses, with filter and coil cleaning, refrigerant checks and maintenance plans. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Air Conditioning Servicing Sydney',
    tagline: 'Planned Maintenance for Commercial Systems',
    subheading: 'Commercial aircon servicing and maintenance across Sydney for wall splits, ducted systems and VRF, booked as one off services or on a regular schedule.',
    image: '/images/services/commercial-air-conditioning-service.webp',
    imageAlt: 'Commercial air conditioning servicing',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Aircon Servicing for Sydney Businesses',
    text: [
      'Fortis Services Group provides air conditioning servicing across Sydney for hotels, aged care homes, offices, shops and other businesses with systems running most of the year.',
      'We clean, test and adjust every unit on a regular schedule, so your systems run efficiently and faults are picked up before they lead to a breakdown.',
    ],
    listTitle: 'What Our Service Covers',
    list: [
      'Filter cleaning and replacement',
      'Indoor and outdoor coil cleaning',
      'Refrigerant and pressure checks',
      'Drain line flushing',
      'Electrical and controls testing',
      'Condition reports and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Book Your Air Conditioning Service in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Due for an Aircon Service?',
    subheading: 'Get in touch to book a one off service or a regular plan for every system you run.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'AC Service and Maintenance in Sydney',
    blocks: [
      {
        title: 'What an Air Conditioning Service Includes',
        text: [
          'A standard service covers cleaning or replacing filters, cleaning the indoor coil and outdoor condenser, flushing the condensate drain, measuring refrigerant pressures and air temperatures, testing fans, motors and electrical connections, and checking the controls and thermostat. Indoor units are sanitised to clear mould and musty smells, and any faults found are reported with a price to fix them.',
        ],
      },
      {
        title: 'How Often to Service Commercial Aircon',
        text: [
          'Most commercial systems should be serviced at least once a year. Systems that run long hours, serve kitchens or dusty work areas, or cool aged care rooms and server rooms usually need servicing every three to six months, with filters cleaned more often in between.',
        ],
      },
      {
        title: 'Split System Service',
        text: [
          'Split system servicing focuses on the indoor head and the outdoor unit. Filters, the evaporator coil and the fan barrel are cleaned, the drain is cleared, and the outdoor condenser is washed and checked along with refrigerant pressures and electrical connections.',
        ],
      },
      {
        title: 'Ducted Air Conditioning Service',
        text: [
          'A ducted service includes the return air filter, the indoor coil and fan, the outdoor unit and the zone controls. We check airflow at the outlets, inspect accessible ductwork for damage and test each zone so every room gets the airflow it was designed for.',
        ],
      },
      {
        title: 'Signs Your AC Needs a Service',
        text: [
          'Weaker airflow, rooms taking longer to cool, musty smells when the system starts, water dripping from indoor units and rising power bills are common signs a system is due for a service.',
        ],
      },
      {
        title: 'Aircon Maintenance Plans',
        text: [
          'A maintenance plan schedules every unit across your site, or across several sites, on a set cycle. Services are booked around trading hours, each unit is logged with its condition, and repairs are quoted before they go ahead. If you need other trades looked after as well, our [facilities management](/facilities-management-sydney) team covers them.',
        ],
      },
      {
        title: 'AC Service Records and Warranties',
        text: [
          'Many manufacturers require regular servicing by a licensed technician to keep the warranty valid. Every service we carry out is recorded with the work done and the condition of each unit, which builds a full history of each system for warranty claims, leases and budgeting for replacements. Faults found during a service are quoted and fixed by our [air conditioning repairs](/air-conditioning-repairs-sydney) team.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared air conditioning ones) ======================== */
  faqs: {
    title: 'Air Conditioning Servicing FAQs',
    items: [
      {
        q: 'How is an air conditioning service priced?',
        a: 'The price depends on the number and type of units, how easily they can be reached and how often they are serviced. Sites on a regular plan pay a set rate per visit, agreed before the first service.',
      },
      {
        q: 'Can servicing be done while staff are working?',
        a: 'Yes. Units are serviced one at a time with the rest of the system running, and work in busy areas can be booked early in the morning, after hours or on weekends.',
      },
      ...faqs.airConditioning,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function AirConditioningServicingPage() {
  return <TemplateServicePages page={page} />;
}
