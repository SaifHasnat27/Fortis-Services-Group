import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as plumbing from '@/content/plumbing';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Hot Water System Repairs: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/hot-water-system-repairs-sydney',
  group: plumbing,

  /* ======================== META ======================== */
  meta: {
    title: 'Hot Water System Repairs Sydney | Replacement and Install',
    description: `Commercial hot water system repairs and replacement across Sydney for gas, electric, heat pump systems and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Hot Water System Repairs Sydney',
    tagline: '24/7 Hot Water Repairs Sydney Wide',
    subheading: 'Commercial hot water system repairs, replacement and installation across Sydney, covering storage tanks, continuous flow units, heat pumps and central plant.',
    image: '/images/services/commercial-plumbing-service.webp',
    imageAlt: 'Commercial hot water system repair',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Hot Water Repairs and Replacement Across Sydney',
    text: [
      'Fortis Services Group provides hot water system repairs across Sydney for hotels, gyms, restaurants, aged care facilities and other businesses that use hot water all day.',
      'We diagnose the fault and repair it, or replace the system when replacement is the better option, so your site has a steady supply of hot water again.',
    ],
    listTitle: 'Hot Water Systems We Repair',
    list: [
      'Gas storage hot water systems',
      'Continuous flow systems',
      'Electric storage systems',
      'Heat pump systems',
      'Central plant and boiler systems',
      'Solar boosted systems and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Hot Water Back in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'No Hot Water?',
    subheading: 'Call us now for hot water repairs or a replacement quote.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Hot Water System Repairs in Sydney',
    blocks: [
      {
        title: 'Commercial Hot Water Systems We Service',
        text: [
          'Commercial sites use larger or multiple units, sized for showers, kitchens and laundries running at the same time. Common setups include banks of continuous flow gas units, large gas or electric storage tanks, heat pump systems and central plant that serves a whole building through a flow and return loop. We repair and replace all of them, along with the pumps, valves and controls that connect them.',
        ],
      },
      {
        title: 'Common Hot Water Faults',
        text: [
          'The faults we see most are no hot water at all, water that runs lukewarm or runs out quickly, a dripping relief valve, a leaking tank, and pilot or ignition faults on gas units. Failed thermostats, heating elements, gas valves and circulation pumps are usually repaired on the first visit.',
        ],
      },
      {
        title: 'Repair or Replace Your Hot Water System',
        text: [
          'Most parts, including thermostats, elements, valves and anodes, are worth replacing. A leaking tank is a sign the system needs replacing, and an older unit that needs a major part may be better replaced with a more efficient model. Our plumber explains both options with prices before you decide.',
        ],
      },
      {
        title: 'Hot Water System Installation and Sizing',
        text: [
          'A replacement is sized to the site’s peak demand, such as the number of showers in a gym, the dishwashers in a kitchen or the bathrooms in an aged care facility. We work out the right capacity and recovery rate, recommend gas, electric or heat pump options and install the new system with the valves and safety devices it needs. Gas units are connected by our licensed [gas plumbers](/gas-plumber-sydney).',
        ],
      },
      {
        title: 'Hot Water Temperature and Legionella Control',
        text: [
          'Stored hot water needs to stay hot enough to control Legionella bacteria, while the water reaching basins and showers needs to be cool enough to prevent scalding. [NSW Health guidance for healthcare facilities](https://www1.health.nsw.gov.au/pds/ActivePDSDocuments/PD2015_008.pdf) sets out these temperature controls, and thermostatic mixing valves are used to deliver safe water to each outlet. We set, test and maintain these controls on every commercial hot water job.',
        ],
      },
      {
        title: 'Hot Water System Servicing',
        text: [
          'Regular servicing extends the life of a hot water system. A service includes checking and replacing the sacrificial anode, testing the relief and tempering valves, flushing sediment from storage tanks, checking gas burners and flues, and testing circulation pumps on central systems. For other plumbing at your site, see our [commercial plumber](/commercial-plumber-sydney) page.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared plumbing ones) ======================== */
  faqs: {
    title: 'Hot Water System FAQs',
    items: [
      {
        q: 'Can a commercial hot water system be replaced in one day?',
        a: 'Often, yes. A like for like replacement is usually completed in a day. Larger central plant or a change to a different type of system can take longer, and temporary hot water can be arranged where needed.',
      },
      {
        q: 'Why does our hot water run out quickly?',
        a: 'Hot water that runs out early usually means the system is too small for current demand, a heating element or burner has failed, or sediment has built up in the tank. Our plumber tests the system and confirms whether a repair or a larger system is needed.',
      },
      ...faqs.plumbing,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function HotWaterSystemRepairsPage() {
  return <TemplateServicePages page={page} />;
}
