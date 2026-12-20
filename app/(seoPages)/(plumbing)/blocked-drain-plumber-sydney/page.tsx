import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as plumbing from '@/content/plumbing';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Blocked Drain Plumber: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/blocked-drain-plumber-sydney',
  group: plumbing,

  /* ======================== META ======================== */
  meta: {
    title: 'Blocked Drain Plumber Sydney | Drain Clearing and Jetting',
    description: `Blocked drain plumbers across Sydney for commercial kitchens, toilets, sewers, stormwater and more, with jetting and CCTV. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Blocked Drain Plumber Sydney',
    tagline: '24/7 Blocked Drains Sydney Wide',
    subheading: 'Commercial blocked drain clearing across Sydney for kitchens, toilets, sewer lines and stormwater, using high pressure jetting and drain cameras.',
    image: '/images/services/commercial-plumbing-service.webp',
    imageAlt: 'Plumber clearing a blocked drain',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Blocked Drains Cleared Across Sydney',
    text: [
      'Fortis Services Group provides blocked drain clearing across Sydney for restaurants, shopping centres, offices, strata buildings and other sites where drains carry heavy daily use.',
      'We clear the blockage, find out what caused it and deal with the cause, so the drain stays clear for the long term.',
    ],
    listTitle: 'Drains We Clear',
    list: [
      'Kitchen sinks and grease lines',
      'Blocked toilets and urinals',
      'Floor wastes and gullies',
      'Sewer lines and boundary traps',
      'Stormwater drains and pits',
      'Tree root blockages and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Drain Cleared in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Drain Blocked?',
    subheading: 'Call us now to get a drain plumber out to clear it.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Blocked Drain Repairs and Clearing in Sydney',
    blocks: [
      {
        title: 'Common Causes of Blocked Drains',
        text: [
          'In commercial buildings, common causes are fat, oil and grease from kitchens, wet wipes and paper towels flushed down toilets, tree roots entering through cracked joints, and silt or debris in stormwater lines. Older clay and cast iron pipes also crack and sag over time, catching waste until a blockage builds up.',
        ],
      },
      {
        title: 'Signs of a Blocked Sewer',
        text: [
          'Slow draining sinks, gurgling toilets, smelly drains and water rising in floor wastes are early signs of a blockage. An overflowing gully or boundary trap usually means the main sewer line from the building is blocked.',
        ],
      },
      {
        title: 'Hydro Jetting and Drain Clearing',
        text: [
          'High pressure water jetting, also called hydro jetting or jet blasting, cuts through grease, roots and debris and flushes them out of the line, cleaning the pipe walls as it goes. For lighter blockages, an electric drain machine clears the line quickly. The method is chosen to suit the pipe size, the pipe material and the cause of the blockage.',
        ],
      },
      {
        title: 'CCTV Drain Camera Inspections',
        text: [
          'Once the drain is clear, a camera inspection shows the condition of the pipe and the exact location of any cracks, root entry points or collapsed sections. The footage shows whether the drain needs repair or relining, and gives owners and strata committees a clear record of the problem.',
        ],
      },
      {
        title: 'Who Owns the Blocked Drain',
        text: [
          '[Sydney Water’s guidance](https://www.sydneywater.com.au/residential/services/responsibility-for-your-services/typical-system-connections.html) is that property owners own the wastewater pipes up to and including the point where they connect to the Sydney Water system. Blockages in your private lines are cleared by your plumber, and if the footage points to Sydney Water’s pipe, we pass it on so you can report it.',
        ],
      },
      {
        title: 'Preventing Repeat Drain Blockages',
        text: [
          'Regular grease trap pump outs, scheduled jetting of problem lines and bins in staff bathrooms for wipes and paper towels all reduce repeat blockages. Where roots or cracked pipes keep causing trouble, [pipe relining](/pipe-relining-sydney) seals the pipe from the inside. Commercial kitchens can add drain jetting to a maintenance plan with our [commercial plumber](/commercial-plumber-sydney) team.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared plumbing ones) ======================== */
  faqs: {
    title: 'Blocked Drain FAQs',
    items: [
      {
        q: 'How often should commercial kitchen drains be jetted?',
        a: 'It depends on how much grease the kitchen produces and how well the grease trap is maintained. Busy kitchens often schedule jetting every few months, and we recommend a frequency after inspecting the lines.',
      },
      {
        q: 'How long does it take to clear a blocked drain?',
        a: 'Most blockages are cleared within an hour or two. Heavy grease build up, long sewer lines or tree roots take longer, especially when a camera inspection follows.',
      },
      ...faqs.plumbing,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function BlockedDrainPlumberPage() {
  return <TemplateServicePages page={page} />;
}
