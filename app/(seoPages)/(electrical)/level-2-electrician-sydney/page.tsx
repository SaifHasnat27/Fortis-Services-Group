import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as electrical from '@/content/electrical';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Level 2 Electrician: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/level-2-electrician-sydney',
  group: electrical,

  /* ======================== META ======================== */
  meta: {
    title: 'Level 2 Electrician Sydney | Accredited Service Provider',
    description: `Level 2 electricians across Sydney for commercial service mains, new connections, metering, private poles and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Level 2 Electrician Sydney',
    tagline: 'Accredited Service Provider',
    subheading: 'Level 2 electrical work across Sydney for commercial and industrial sites, including new connections, service mains, metering and supply upgrades.',
    image: '/images/services/commercial-electrical-service.webp',
    imageAlt: 'Level 2 electrician working on service mains',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'ASP Level 2 Electrician Services in Sydney',
    text: [
      'Fortis Services Group provides Level 2 electrical services across Sydney for commercial buildings, industrial sites, developers and other businesses that need work on the supply between the street and their switchboard.',
      'Our Level 2 electricians handle the network connection and the wiring inside your site, so your property is connected, upgraded or back on supply as quickly as the network allows.',
    ],
    listTitle: 'Level 2 Work We Do',
    list: [
      'New service connections',
      'Consumer mains upgrades and repairs',
      'Single phase to three phase upgrades',
      'Overhead and underground supply',
      'Meter installation and relocation',
      'Private power poles and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Level 2 Work Done in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Need a Level 2 Electrician?',
    subheading: 'Call us to book Level 2 work or discuss a new connection for your site.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Level 2 Accredited Service Provider in Sydney',
    blocks: [
      {
        title: 'What Is a Level 2 Electrician?',
        text: [
          'NSW runs an [Accredited Service Provider scheme](https://www.energy.nsw.gov.au/nsw-plans-and-progress/regulation-and-policy/asp-scheme-and-contestable-works) with three levels. Level 1 providers build the poles, wires and underground network. Level 2 providers construct and change the service lines between the network and a property, energise new or altered connections, and work on network devices on the main switchboard. Level 3 providers design network connections. A Level 2 electrician is the one you need for work on the supply side of your main switchboard.',
        ],
      },
      {
        title: 'New Connections and Supply Upgrades',
        text: [
          'A new building, a tenancy split or extra equipment can all call for a new connection or more supply. We apply to the network for the connection, install or upgrade the consumer mains, and energise the supply once it is approved. Commercial sites moving from single phase to three phase, or adding [EV chargers](/ev-charger-installation-sydney) and large kitchen or machinery loads, often pair a supply upgrade with a [switchboard upgrade](/switchboard-upgrades-sydney).',
        ],
      },
      {
        title: 'Overhead and Underground Services',
        text: [
          'Level 2 work covers overhead service lines, point of attachment repairs, private power poles and underground supply. We replace damaged or ageing private poles, repair the point of attachment where the service line meets the building, and convert overhead supply to underground when a site is redeveloped.',
        ],
      },
      {
        title: 'Metering and Disconnections',
        text: [
          'Meters often need installing, relocating or upgrading during fit outs, tenancy changes and supply upgrades. We install and relocate meters, disconnect and reconnect supply for building work, and rectify defect notices issued by the network operator.',
        ],
      },
      {
        title: 'Working With Ausgrid and Endeavour Energy',
        text: [
          'In Sydney, Level 2 work connects to either the Ausgrid or the Endeavour Energy network, and each has its own approval process. We prepare the paperwork, book any network outages and coordinate the work with the distributor, so you deal with one contractor throughout.',
        ],
      },
      {
        title: 'Checking Level 2 Accreditation',
        text: [
          'Every accredited provider is listed on the [NSW Government ASP register](https://aspscheme.energy.nsw.gov.au/s/searchasp), where you can confirm the level and class of accreditation before work starts.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared electrical ones) ======================== */
  faqs: {
    title: 'Level 2 Electrician FAQs',
    items: [
      {
        q: 'How long does a new connection take?',
        a: 'Timeframes depend mostly on the network operator’s approval and booking process. We lodge the application and give you an expected timeframe once the network has responded.',
      },
      {
        q: 'Will the whole site lose power during Level 2 work?',
        a: 'Most Level 2 work needs the supply isolated for a period. We plan the shutdown with you and the network operator, outside trading hours where possible, and restore power as soon as the work is complete.',
      },
      ...faqs.electrical,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function Level2ElectricianPage() {
  return <TemplateServicePages page={page} />;
}
