import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as plumbing from '@/content/plumbing';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Commercial Plumber: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/commercial-plumber-sydney',
  group: plumbing,

  /* ======================== META ======================== */
  meta: {
    title: 'Commercial Plumber Sydney | Maintenance, Backflow and TMV',
    description: `Commercial plumbers across Sydney for hospitality, offices, strata, aged care and more, including backflow and TMV testing. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Commercial Plumber Sydney',
    tagline: 'Plumbing for Every Type of Business',
    subheading: 'Commercial plumbing across Sydney for restaurants, offices, strata buildings, aged care facilities and other commercial sites, covering repairs, maintenance and compliance testing.',
    image: '/images/services/commercial-plumbing-service.webp',
    imageAlt: 'Commercial plumber at work',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Commercial Plumbing Services in Sydney',
    text: [
      'Fortis Services Group provides commercial plumbing across Sydney for facility managers, strata managers, business owners and others who look after busy amenities, kitchens and plant.',
      'We maintain and repair the plumbing in commercial buildings and carry out the testing they need, so your site stays compliant and every bathroom, kitchen and tap is ready to use.',
    ],
    listTitle: 'Commercial Plumbing We Do',
    list: [
      'Grease trap and trade waste plumbing',
      'Backflow prevention testing',
      'TMV testing and servicing',
      'Zip and boiling water tap repairs',
      'Strata and common property plumbing',
      'Plumbing maintenance and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Commercial Plumbing Done in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Need a Commercial Plumber?',
    subheading: 'Call us to arrange repairs, testing or a maintenance schedule for your building.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Plumbing Contractors in Sydney',
    blocks: [
      {
        title: 'Hospitality and Commercial Kitchen Plumbing',
        text: [
          'Restaurants, cafes and hotels rely on kitchen plumbing that copes with heavy use. Any business that cooks or serves hot food needs a grease trap and a trade waste agreement with [Sydney Water](https://www.sydneywater.com.au/business/trade-wastewater/grease-traps-other-pretreatment.html). We install and repair grease traps and the drains feeding them, fix sinks, dishwashers and floor wastes, and plumb new commercial kitchens. Grease build up in kitchen lines is cleared by our [drain clearing](/blocked-drain-plumber-sydney) specialists, and cooking equipment is connected by our [gas plumbers](/gas-plumber-sydney).',
        ],
      },
      {
        title: 'Office Plumbing and Zip Tap Repairs',
        text: [
          'Office buildings need amenities, kitchenettes and hot water working on every floor. We repair toilets, urinals and basins, service and repair Zip and other boiling and chilled water taps, and fix leaks before they reach the floor below.',
        ],
      },
      {
        title: 'Aged Care Plumbing and TMV Testing',
        text: [
          'Aged care facilities use thermostatic mixing valves to deliver hot water at a safe temperature to basins and showers. These valves need regular testing and servicing to keep working as intended. We test, service and replace TMVs, look after [hot water systems](/hot-water-system-repairs-sydney), and repair leaks and drains with minimal disruption to residents.',
        ],
      },
      {
        title: 'Strata Plumbing',
        text: [
          'In strata buildings, common property plumbing includes stack pipes, stormwater, shared water services, pumps and the plumbing in shared bathrooms. Strata and building managers bring us in for common property repairs, leak investigations between units and planned maintenance.',
        ],
      },
      {
        title: 'Industrial Plumbing',
        text: [
          'Factories and warehouses need plumbing for amenities blocks, process water, wash down areas and large drainage systems. Our industrial plumbing covers pipework installation and repairs, pumps and drainage, scheduled around production.',
        ],
      },
      {
        title: 'Backflow Prevention Testing',
        text: [
          'Every connection to Sydney Water’s mains needs backflow containment, and testable devices must be tested each year. Only backflow accredited plumbers can [commission, test and register these devices](https://www.sydneywater.com.au/build-develop/plumbing/backflow-prevention.html). We test backflow valves, lodge the results with Sydney Water and repair or replace any device that fails.',
        ],
      },
      {
        title: 'Commercial Plumbing Maintenance',
        text: [
          'A plumbing maintenance schedule picks up leaks, worn valves and slow drains early. Visits can include checking amenities for leaks, testing TMVs and backflow devices, jetting drains with a history of blockages and servicing hot water systems. For maintenance across every trade, see our [facilities management](/facilities-management-sydney) service.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared plumbing ones) ======================== */
  faqs: {
    title: 'Commercial Plumber FAQs',
    items: [
      {
        q: 'Do you provide a plumbing compliance certificate?',
        a: 'Yes. For work that requires one, we provide a Certificate of Compliance once the job is finished and keep a copy on file for your records.',
      },
      {
        q: 'Can you trace leaks between floors or units?',
        a: 'Yes. We test the plumbing above and around the affected area, find the source and repair it, then report which unit or floor the leak came from.',
      },
      ...faqs.plumbing,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function CommercialPlumberPage() {
  return <TemplateServicePages page={page} />;
}
