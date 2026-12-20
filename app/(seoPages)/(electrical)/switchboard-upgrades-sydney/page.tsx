import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as electrical from '@/content/electrical';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Switchboard Upgrades: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/switchboard-upgrades-sydney',
  group: electrical,

  /* ======================== META ======================== */
  meta: {
    title: 'Switchboard Upgrades Sydney | RCDs and Three Phase Boards',
    description: `Commercial switchboard upgrades across Sydney, including safety switches, three phase boards, thermal imaging and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Switchboard Upgrades Sydney',
    tagline: 'Safer Power, More Capacity',
    subheading: 'Commercial switchboard upgrades and repairs across Sydney, from replacing old fuses with circuit breakers and safety switches to new three phase boards.',
    image: '/images/services/commercial-electrical-service.webp',
    imageAlt: 'Commercial switchboard upgrade',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Switchboard Upgrades and Replacement in Sydney',
    text: [
      'Fortis Services Group provides switchboard upgrades across Sydney for commercial kitchens, factories, office buildings, retail sites and other businesses whose electrical demand has grown beyond their existing board.',
      'We replace outdated switchboards with modern boards and protection, so your site has the capacity it needs and faults are cut off safely before they cause damage.',
    ],
    listTitle: 'Switchboard Work We Do',
    list: [
      'Fuse to circuit breaker upgrades',
      'Safety switch installation',
      'Three phase switchboards',
      'Distribution board upgrades',
      'Switchboard repairs and replacement',
      'Thermal imaging inspections and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Switchboard Upgraded in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Thinking About a Switchboard Upgrade?',
    subheading: 'Call us to book an inspection and a quote for your switchboard.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Switchboard Upgrades in Sydney',
    blocks: [
      {
        title: 'Signs Your Switchboard Needs Upgrading',
        text: [
          'Common signs include old ceramic fuses, breakers that trip regularly, heat, burn marks or a buzzing sound at the board, a board with every slot already in use and missing safety switches. Thermal imaging of the board picks up overheating connections before they become visible. A board installed decades ago was sized for far less equipment than most businesses run today.',
        ],
      },
      {
        title: 'Safety Switches and Current Standards',
        text: [
          'Safety switches, also called RCDs, cut the power within a fraction of a second when they detect current leaking to earth. Since 1 May 2023, Type AC safety switches have been banned from new installations, and new work must use [Type A or Type B devices](https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-standards-rules-and-notes/residual-current-device-compliance). Type B devices are required on circuits with a higher risk of DC leakage, such as EV chargers and solar inverters. A switchboard upgrade brings every circuit up to the current requirements.',
        ],
      },
      {
        title: 'Three Phase and Distribution Boards',
        text: [
          'Larger commercial sites have a main switchboard feeding distribution boards on each floor or area. We upgrade main switchboards and distribution boards, install three phase boards for machinery and commercial kitchens, and add sub boards where new areas or tenancies need their own supply.',
        ],
      },
      {
        title: 'Planning the Shutdown',
        text: [
          'Replacing a switchboard means turning off the power to the circuits it feeds. We plan the work with you, book it outside trading hours when we can and arrange temporary power for essentials such as refrigeration, server rooms and security systems if the shutdown runs long.',
        ],
      },
      {
        title: 'Supply Capacity and Level 2 Work',
        text: [
          'If your site needs more power than the supply can deliver, the switchboard upgrade may need to be paired with a larger supply from the network. Our [Level 2 electricians](/level-2-electrician-sydney) upgrade the consumer mains and metering, and new switchboards are sized for future loads such as [EV chargers](/ev-charger-installation-sydney).',
        ],
      },
      {
        title: 'What Affects the Cost of a Switchboard Upgrade',
        text: [
          'The price of a switchboard upgrade comes down to the board size, the number of circuits, single or three phase supply, the safety switches and protection required, and whether any circuits need repairs before they can be connected to the new board. Faulty circuits that trip a new safety switch are traced and fixed as part of the job.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared electrical ones) ======================== */
  faqs: {
    title: 'Switchboard Upgrade FAQs',
    items: [
      {
        q: 'How long does a commercial switchboard upgrade take?',
        a: 'A small board is usually replaced in a day. Larger main switchboards and three phase boards take longer, and the work can be staged across several shutdowns to keep the site running.',
      },
      {
        q: 'Do we need a switchboard upgrade before installing EV chargers or solar?',
        a: 'Often, yes. Both add load and need their own protection on the board. We check capacity and space as part of planning and include any switchboard work in the same quote.',
      },
      ...faqs.electrical,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function SwitchboardUpgradesPage() {
  return <TemplateServicePages page={page} />;
}
