import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as electrical from '@/content/electrical';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Emergency Electrician: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/emergency-electrician-sydney',
  group: electrical,

  /* ======================== META ======================== */
  meta: {
    title: 'Emergency Electrician Sydney | 24 Hour Electricians',
    description: `Emergency electricians across Sydney for businesses, 24 hours a day, including power outages, burning smells and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Emergency Electrician Sydney',
    tagline: '24/7 Response, Day or Night',
    subheading: 'Commercial emergency electrical repairs across Sydney for power outages, faults and damage, with licensed electricians available 24 hours a day.',
    image: '/images/services/response.webp',
    imageAlt: 'Emergency electrician responding to a call',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: '24 Hour Electrician for Sydney Businesses',
    text: [
      'Fortis Services Group provides emergency electrical repairs across Sydney for restaurants, shops, offices, aged care facilities, warehouses and other sites where power has to be restored quickly.',
      'Our electricians make the site safe, find the fault and restore power, so you can get back to trading quickly.',
    ],
    listTitle: 'Electrical Emergencies We Attend',
    list: [
      'Power outages and loss of power',
      'Burning smells and sparking',
      'Safety switches that keep tripping',
      'Water damage to electrics',
      'Damaged cables and switchboards',
      'Storm damage and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Emergency Electrical Help in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Electrical Emergency?',
    subheading: 'Call us now and an after hours electrician will be on the way.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Emergency Electrical Repairs in Sydney',
    blocks: [
      {
        title: 'What Counts as an Electrical Emergency',
        text: [
          'An electrical emergency is any fault that puts people at risk or stops your business operating. That includes a burning smell or smoke from a switchboard, power point or light fitting, sparking, a total loss of power, a safety switch that trips again as soon as it is reset, and electrics exposed to water from a leak or flood.',
        ],
      },
      {
        title: 'What to Do Before the Electrician Arrives',
        text: [
          'If anyone has received an electric shock or there is a fire, call 000 first. Keep people away from the affected area and stay clear of damaged cables, fittings and wet equipment. If it is safe to reach, switch off the affected circuit or the main switch at the switchboard. For refrigerated stock, keep fridge and cool room doors closed to hold the temperature for as long as possible.',
        ],
      },
      {
        title: 'Is the Fault on Your Site or the Network?',
        text: [
          'If neighbouring businesses have also lost power, the fault is likely on the electricity network and is reported to your network operator, such as [Ausgrid](https://www.ausgrid.com.au/report). Treat any fallen powerline as live and stay at least 8 metres away. If your site is the only one affected, the problem is within your own installation, and our electricians can trace and repair it.',
        ],
      },
      {
        title: 'Make Safe, Then Repair',
        text: [
          'On arrival, our electrician isolates the fault and makes the site safe, then traces the cause with testing equipment. Many faults, such as a failed circuit breaker, a damaged cable or a burnt out power point, are repaired on the spot. Where a part has to be ordered or a larger repair is needed, essential circuits are restored first so you can keep operating, and the full repair is booked in.',
        ],
      },
      {
        title: 'Service Mains and Supply Faults',
        text: [
          'Damage to the service mains, the meter or the point of attachment, often caused by storms, falling branches or vehicles, needs a Level 2 accredited electrician. Our [Level 2 electricians](/level-2-electrician-sydney) repair the connection to the network and restore supply. For planned electrical work, see our [electrician services](/electrician-sydney) page.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared electrical ones) ======================== */
  faqs: {
    title: 'Emergency Electrician FAQs',
    items: [
      {
        q: 'What information should I give when I call?',
        a: 'Tell us what has happened, which areas or equipment have lost power, whether there is any smell, smoke or water, and the address and access details for the site. This helps our electrician arrive with the right equipment.',
      },
      {
        q: 'Can you help after storm or water damage?',
        a: 'Yes. We inspect and test electrics affected by storms, leaks and flooding, make the site safe and provide a report that can support an insurance claim.',
      },
      ...faqs.electrical,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function EmergencyElectricianPage() {
  return <TemplateServicePages page={page} />;
}
