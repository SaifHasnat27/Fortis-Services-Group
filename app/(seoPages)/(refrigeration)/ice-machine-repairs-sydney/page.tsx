import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as refrigeration from '@/content/refrigeration';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Ice Machine Repairs: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/ice-machine-repairs-sydney',
  group: refrigeration,

  /* ======================== META ======================== */
  meta: {
    title: 'Ice Machine Repairs Sydney | Hoshizaki, Scotsman and More',
    description: `Ice machine repairs across Sydney for cube, flake and nugget ice makers, including Hoshizaki, Scotsman and Ice O Matic. 24/7. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Ice Machine Repairs Sydney',
    tagline: '24/7 Emergency Repairs Sydney Wide',
    subheading: 'Ice machine repairs across Sydney for cube, flake and nugget ice makers, with ARC licensed technicians available 24/7.',
    image: '/images/Ads/commercial-refrigeration.webp',
    imageAlt: 'Commercial ice machine repair',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Ice Maker Repairs Across Sydney',
    text: [
      'Fortis Services Group provides ice machine repairs across Sydney for bars, restaurants, hotels, clubs and other businesses that go through ice every day.',
      'Our technicians find the fault and repair it on site, so your venue is back to a full supply of clean ice.',
    ],
    listTitle: 'Ice Machine Problems We Fix',
    list: [
      'Low ice production or no ice',
      'Small, cloudy or soft ice',
      'Water leaking around the machine',
      'Ice stuck on the evaporator',
      'Machine running without harvesting',
      'Error codes, noise and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Ice Machine Repaired in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Ice Machine Stopped Making Ice?',
    subheading: 'Call us now and a technician will be on the way to your venue.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Ice Machine Repair and Servicing in Sydney',
    blocks: [
      {
        title: 'Why an Ice Machine Stops Making Ice',
        text: [
          'An ice machine works in cycles. Water flows over a chilled evaporator plate until ice forms, then a harvest cycle warms the plate and releases the ice into the bin. A fault at any point in that cycle slows or stops production. Common causes are a failed or clogged water inlet valve, a blocked water filter, a bin level sensor that reads the bin as full, a failed harvest assist motor or hot gas valve, and a dirty condenser that leaves the refrigeration unable to keep up.',
        ],
      },
      {
        title: 'Scale, Water Filters and Ice Quality',
        text: [
          'Minerals in the water supply form scale on the evaporator, water pump and sensors. Scale slows the freeze and harvest, which shows up as small, cloudy or soft ice and a machine that produces less each day. A water filter on the supply line traps sediment and reduces scale, and it needs replacing at the interval the manufacturer recommends. We descale the water system, replace filters and check the water pressure and flow reaching the machine.',
        ],
      },
      {
        title: 'Cleaning and Sanitising Ice Machines',
        text: [
          'Ice is treated as food, so the bin, evaporator and water system are all food contact surfaces. Food Standards Australia New Zealand requires [food contact surfaces of equipment to be kept clean and sanitary](https://www.foodstandards.gov.au/business/food-safety/cleaning-and-sanitising). Slime and mould build up in the water trough, distribution tube and bin when cleaning is left too long, which affects the taste of the ice and restricts water flow. Our technicians strip down, clean and sanitise the machine with the food safe chemicals the manufacturer recommends.',
        ],
      },
      {
        title: 'Leaks and Drain Problems',
        text: [
          'Ice machines need a drain for melt water from the bin and for the water flushed out each cycle. A blocked or kinked drain line, a cracked water trough or a float valve stuck open can leave water pooling under the machine. We clear and repair drains, replace troughs and valves, and check that the machine is level so water flows where it should.',
        ],
      },
      {
        title: 'Air Cooled and Water Cooled Machines',
        text: [
          'Air cooled ice machines use a fan to move air over the condenser, so they need space and a cool area around them. In a hot bar or kitchen, an air cooled machine makes less ice and runs harder. Water cooled machines use the water supply to cool the condenser and suit hot or tight spaces, though their water circuit needs to be kept clear of scale. We repair both types, along with machines connected to remote condensers.',
        ],
      },
      {
        title: 'Ice Machine Brands We Repair',
        text: [
          'Our technicians work on all major commercial ice machine brands, including Hoshizaki, Scotsman, Ice O Matic, Manitowoc and Brema, on cube, flake and nugget machines, and source genuine parts for each brand. Our [refrigeration repairs](/refrigeration-repairs-sydney) team also looks after your fridges, freezers and cool rooms.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared refrigeration ones) ======================== */
  faqs: {
    title: 'Ice Machine Repair FAQs',
    items: [
      {
        q: 'How much does an ice machine repair cost?',
        a: 'Replacing a water valve, sensor or pump is a smaller job than repairing the compressor or a refrigerant leak. You approve the price once our technician has found the fault.',
      },
      {
        q: 'Is it worth repairing an old ice machine?',
        a: 'Usually, yes. Valves, sensors, pumps and harvest parts cost far less than a new machine. For a major refrigeration fault on an older unit, our technician quotes both a repair and a replacement.',
      },
      {
        q: 'How often should a commercial ice machine be cleaned?',
        a: 'Most manufacturers recommend cleaning and sanitising at least every six months, and more often in busy venues or where the water is hard.',
      },
      ...faqs.refrigeration,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function IceMachineRepairsPage() {
  return <TemplateServicePages page={page} />;
}
