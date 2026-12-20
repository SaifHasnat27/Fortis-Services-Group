import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as plumbing from '@/content/plumbing';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Emergency Plumber: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/emergency-plumber-sydney',
  group: plumbing,

  /* ======================== META ======================== */
  meta: {
    title: 'Emergency Plumber Sydney | 24 Hour Plumbers for Business',
    description: `24 hour emergency plumbers across Sydney for burst pipes, major leaks, sewage overflows and more at commercial sites. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Emergency Plumber Sydney',
    tagline: '24/7 Response, Day or Night',
    subheading: 'Commercial emergency plumbing across Sydney for burst pipes, flooding, blocked toilets and sewage overflows, with licensed plumbers on call around the clock.',
    image: '/images/services/response.webp',
    imageAlt: 'Emergency plumber responding to a call',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: '24/7 Plumber for Sydney Businesses',
    text: [
      'Fortis Services Group provides emergency plumbing across Sydney for restaurants, aged care facilities, offices, shopping centres and other businesses that need water and drains back under control fast.',
      'Our plumbers stop the water, make the area safe and carry out the repair, so you can reopen bathrooms, kitchens and work areas quickly.',
    ],
    listTitle: 'Plumbing Emergencies We Attend',
    list: [
      'Burst and leaking pipes',
      'Flooding and major leaks',
      'Sewage overflows',
      'Blocked toilets and drains',
      'No water or no hot water',
      'Gas leaks and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get an Emergency Plumber Out in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Plumbing Emergency?',
    subheading: 'Call us now to have an emergency plumber sent to your site.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Emergency Plumbing Repairs in Sydney',
    blocks: [
      {
        title: 'Common Plumbing Emergencies',
        text: [
          'Emergency plumbing covers any problem that floods, contaminates or shuts down part of your site. Common examples are a burst pipe, water coming through a ceiling, sewage backing up through floor wastes or toilets, a total loss of water and a smell of gas.',
        ],
      },
      {
        title: 'What to Do Before the Emergency Plumber Arrives',
        text: [
          'Turn off the water at the main stop valve, usually found near the water meter, to stop a burst pipe or major leak. Keep people away from flooded areas, and if water is near power points, light fittings or the switchboard, stay clear and switch off the power only if the switchboard can be reached safely. If you smell gas, leave the area and follow the steps on our [gas plumber](/gas-plumber-sydney) page.',
        ],
      },
      {
        title: 'Burst Pipe Repair',
        text: [
          'Burst water pipes are usually caused by corrosion in older pipes, high water pressure, ground movement or damage during building work. Our plumbers isolate the section, repair or replace the damaged pipe and restore the supply, then check the pressure across the rest of the system.',
        ],
      },
      {
        title: 'Sewage Overflows and Blocked Toilets',
        text: [
          'Sewage coming up through floor wastes, toilets or outdoor gullies means the drain is blocked somewhere downstream. We clear the blockage with high pressure jetting, check the line with a camera and clean the affected fixtures. Recurring blockages are investigated by our [blocked drain plumbers](/blocked-drain-plumber-sydney).',
        ],
      },
      {
        title: 'Sydney Water Faults and Burst Water Mains',
        text: [
          'If water is gushing from the street, a footpath or a public sewer, the problem is likely on Sydney Water’s network and is reported through its [faults page](https://www.sydneywater.com.au/faults-works.html). Leaks and blockages on your side of the connection are repaired by our plumbers.',
        ],
      },
      {
        title: 'Hidden Leaks After a Burst Pipe',
        text: [
          'Water that keeps appearing after the main repair, a meter that still turns with every tap off, or damp walls and ceilings point to a hidden leak. Our [water leak detection](/water-leak-detection-sydney) service finds it with as little disruption to the building as possible.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared plumbing ones) ======================== */
  faqs: {
    title: 'Emergency Plumber FAQs',
    items: [
      {
        q: 'Can you make a temporary repair to keep the site open?',
        a: 'Yes. Where a full repair needs parts or more time, we isolate the damaged section and restore water to the rest of the site, then return to complete the work.',
      },
      {
        q: 'Do you provide a report for insurance after a burst pipe or flood?',
        a: 'Yes. We record the cause, the damage found and the repairs carried out, which you can pass on to your insurer.',
      },
      ...faqs.plumbing,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function EmergencyPlumberPage() {
  return <TemplateServicePages page={page} />;
}
