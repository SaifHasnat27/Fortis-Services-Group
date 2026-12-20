import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as electrical from '@/content/electrical';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Electrical Services (hub): content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/electrician-sydney',
  group: electrical,

  /* ======================== META ======================== */
  meta: {
    title: 'Electrician Sydney | Licensed Electricians, 24/7 Service',
    description: `Electrician services across Sydney for businesses, including fault finding, repairs, switchboards, lighting, EV chargers and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Electrician Sydney',
    tagline: '24/7 Emergency Electricians Sydney Wide',
    subheading: 'Commercial electrical services across Sydney, from fault finding and repairs to new circuits, switchboards and lighting, carried out by licensed electricians.',
    image: '/images/services/commercial-electrical-service.webp',
    imageAlt: 'Licensed electrician in Sydney',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Electrical Services Across Sydney',
    text: [
      'Fortis Services Group provides electrical services across Sydney for offices, shops, restaurants, warehouses and other businesses that need their power and lighting kept running.',
      'Our electricians find the fault, repair it and test the circuit before they leave, so your site is back to full power and safe to use.',
    ],
    listTitle: 'Electrical Work We Do',
    list: [
      'Fault finding and repairs',
      'Power points and new circuits',
      'Switchboards and safety switches',
      'Lighting and LED upgrades',
      'EV chargers and three phase power',
      'Data points, rewiring and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Electrical Problem Fixed in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Need an Electrician?',
    subheading: 'Call us now to book a licensed electrician for your site.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Electrician Services for Sydney Businesses',
    blocks: [
      {
        title: 'Electrical Fault Finding and Repairs',
        text: [
          'Electrical faults show up as tripping safety switches, circuits with no power, flickering lights, warm power points or equipment that stops without warning. Our electricians trace the fault with testing equipment, find the cause, whether it is damaged cabling, a failed component or an overloaded circuit, and repair it. Each repaired circuit is tested before the power is restored.',
        ],
      },
      {
        title: 'Power Points, Circuits and Rewiring',
        text: [
          'As a business grows, it often needs more power points, dedicated circuits for new equipment or a full rewire of an older fitout. We install power and data points, add circuits for kitchen equipment, machinery and server rooms, and rewire older buildings where the cabling has reached the end of its life. Rubber insulated cabling, still found in some older commercial buildings, is a common source of faults and is worth replacing during any refurbishment.',
        ],
      },
      {
        title: 'Specialist Electrical Services',
        text: [
          'Our electricians also handle the larger and specialist jobs businesses need. [Switchboard upgrades](/switchboard-upgrades-sydney) add capacity and modern protection, [lighting installation](/lighting-installation-sydney) covers offices, warehouses and outdoor areas, and [EV charger installation](/ev-charger-installation-sydney) gives staff, fleets and customers somewhere to charge. Work on service mains and metering is carried out by our [Level 2 electricians](/level-2-electrician-sydney), and urgent faults go to our [emergency electricians](/emergency-electrician-sydney). For ongoing maintenance across offices, retail and industrial sites, see our [commercial electrician](/commercial-electrician-sydney) page.',
        ],
      },
      {
        title: 'Licensed Electrical Work in NSW',
        text: [
          'In NSW, any electrical wiring work must be carried out by a [licensed electrician](https://www.nsw.gov.au/business-and-economy/licences-and-credentials/building-and-trade-licences-and-registrations/electrical), regardless of the size or cost of the job. Every job we complete is tested before handover, and you receive the paperwork for your records.',
        ],
      },
      {
        title: 'What Affects the Cost of an Electrician',
        text: [
          'The cost of electrical work depends on the time on site, the parts and materials needed, access to the work area and when the work is done. Fault finding takes as long as the fault takes to trace, while installations such as new circuits or lighting are priced on the scope of work. After hours work is usually charged at a higher rate than work during business hours.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared electrical ones) ======================== */
  faqs: {
    title: 'Electrician FAQs',
    items: [
      {
        q: 'Can you rewire an older commercial building while it stays open?',
        a: 'Yes. Rewiring is staged floor by floor or area by area, with power kept on to the rest of the building and noisy work booked outside trading hours.',
      },
      {
        q: 'Can you add power for new equipment or machinery?',
        a: 'Yes. We check the switchboard has capacity, run a dedicated circuit sized for the equipment and fit the right outlet, including three phase outlets for larger machines.',
      },
      ...faqs.electrical,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function ElectricianPage() {
  return <TemplateServicePages page={page} />;
}
