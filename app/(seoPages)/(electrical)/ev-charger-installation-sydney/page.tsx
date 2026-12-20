import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as electrical from '@/content/electrical';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- EV Charger Installation: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/ev-charger-installation-sydney',
  group: electrical,

  /* ======================== META ======================== */
  meta: {
    title: 'EV Charger Installation Sydney | Workplace and Fleet Charging',
    description: `Commercial EV charger installation across Sydney for workplaces, fleets, retail car parks, strata buildings and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'EV Charger Installation Sydney',
    tagline: 'Workplace, Fleet and Customer Charging',
    subheading: 'Commercial EV charger installation across Sydney for businesses, fleets and strata car parks, from single chargers to multi bay charging sites.',
    image: '/images/services/commercial-electrical-service.webp',
    imageAlt: 'Commercial EV charger installation',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Business EV Charging Installation in Sydney',
    text: [
      'Fortis Services Group provides EV charger installation across Sydney for workplaces, fleet operators, shopping centres, strata buildings and other sites that need electric vehicle charging.',
      'We assess your site’s capacity, install the chargers and set up load management, so vehicles charge reliably within the limits of your power supply.',
    ],
    listTitle: 'EV Charging We Install',
    list: [
      'Workplace and staff charging',
      'Fleet and depot charging',
      'Customer and destination charging',
      'Strata car park charging',
      '7 kW and 22 kW AC chargers',
      'DC fast chargers and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your EV Chargers Installed in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Planning EV Charging for Your Site?',
    subheading: 'Call us to book a site assessment and a quote for your EV chargers.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial EV Charger Installation in Sydney',
    blocks: [
      {
        title: 'Choosing the Right Charger',
        text: [
          'AC chargers rated at 7 kW or 22 kW suit vehicles parked for several hours, such as staff cars during the day and fleets charging overnight. DC fast chargers, typically from 25 kW to 100 kW, suit short stops at retail and hospitality sites and need much more electrical capacity. Many sites combine both, matched to how long vehicles stay.',
        ],
      },
      {
        title: 'Site Capacity Assessment',
        text: [
          'EV charging is a high power load, and the [NSW Government guide to making commercial buildings EV ready](https://www.energy.nsw.gov.au/business-and-industry/programs-grants-and-schemes/electric-vehicles/electric-vehicle-ready/commercial) recommends assessing the building’s electrical capacity before choosing chargers. We review the switchboard and circuit breaker sizes, the site’s peak demand and its usage patterns, then work out how many chargers the existing supply can support.',
        ],
      },
      {
        title: 'Load Management',
        text: [
          'Load management shares the available power between the chargers and the rest of the building, slowing charging at times of peak demand and speeding it up when power is spare. It lets a site run more chargers on the same supply and can avoid a costly supply upgrade.',
        ],
      },
      {
        title: 'Switchboard and Supply Upgrades',
        text: [
          'Where the existing supply falls short, chargers may need a [switchboard upgrade](/switchboard-upgrades-sydney) or more supply from the network through our [Level 2 electricians](/level-2-electrician-sydney). EV charger circuits also need the right protection, and [NSW guidance](https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-standards-rules-and-notes/residual-current-device-compliance) requires Type B safety switches on circuits with higher DC leakage risk, such as EV chargers.',
        ],
      },
      {
        title: 'Billing and Access',
        text: [
          'Charging can be free for staff and customers, charged at a flat fee, or billed by usage through a networked charger and app. Networked chargers also let you control who can charge, set charging times and track the energy used by each vehicle or user.',
        ],
      },
      {
        title: 'Strata and Multi Tenant Buildings',
        text: [
          'In strata buildings, EV charging in a common property car park usually needs approval from the owners corporation. We provide the capacity assessment and quotes a strata committee needs, and install systems that bill each user for their own charging.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared electrical ones) ======================== */
  faqs: {
    title: 'EV Charger Installation FAQs',
    items: [
      {
        q: 'Do I need three phase power for a 22 kW charger?',
        a: 'Yes. A 22 kW AC charger needs a three phase supply. On a single phase supply, the practical limit is around 7 kW, and we can advise whether upgrading to three phase is worthwhile for your site.',
      },
      {
        q: 'How long does a commercial EV charger installation take?',
        a: 'A few chargers close to the switchboard can often be installed in a day. Larger sites with new cabling, switchboard work or a supply upgrade take longer, and we confirm the timeframe after the site assessment.',
      },
      ...faqs.electrical,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function EvChargerInstallationPage() {
  return <TemplateServicePages page={page} />;
}
