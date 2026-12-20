import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as refrigeration from '@/content/refrigeration';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Commercial Fridge Repairs: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/commercial-fridge-repairs-sydney',
  group: refrigeration,

  /* ======================== META ======================== */
  meta: {
    title: 'Commercial Fridge Repairs Sydney | Fridges and Freezers 24/7',
    description: `Commercial fridge and freezer repairs across Sydney for upright, under bench, display and bar fridges. ARC licensed, 24/7. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Commercial Fridge Repairs Sydney',
    tagline: '24/7 Emergency Repairs Sydney Wide',
    subheading: 'Commercial fridge and freezer repairs across Sydney for kitchens, bars and stores, repaired on site by ARC licensed technicians, 24/7.',
    image: '/images/Ads/commercial-refrigeration.webp',
    imageAlt: 'Commercial fridge and freezer repair',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Commercial Fridge and Freezer Repairs Across Sydney',
    text: [
      'Fortis Services Group provides commercial fridge repairs across Sydney for cafes, restaurants, bars, convenience stores and other businesses that keep food and drinks chilled.',
      'Most repairs are carried out on site in a single visit, so your fridges are back to temperature and your kitchen, bar or store keeps running.',
    ],
    listTitle: 'Fridges and Freezers We Repair',
    list: [
      'Upright fridges and freezers',
      'Under bench fridges and prep benches',
      'Glass door display and drink fridges',
      'Back bar and keg fridges',
      'Chest and ice cream freezers',
      'Blast chillers and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Commercial Fridge Repaired in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Commercial Fridge or Freezer Down?',
    subheading: 'Call us now and a licensed technician will be at your site as soon as possible.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Refrigerator Repairs and Servicing in Sydney',
    blocks: [
      {
        title: 'Upright Fridges and Freezers',
        text: [
          'Upright fridges and freezers are opened many times a day, so door gaskets, hinges and self closing mechanisms wear quickly. A gasket that no longer seals lets warm air in, which causes frost on the evaporator, condensation inside the cabinet and a compressor that runs longer than it should. We replace gaskets and hinges, repair fans and thermostats, and fix the defrost systems that keep freezers clear of ice.',
        ],
      },
      {
        title: 'Under Bench Fridges and Prep Benches',
        text: [
          'Under bench fridges and refrigerated prep benches sit close to ovens, fryers and grills, and their condensers draw in hot air carrying grease and flour. As the coils clog, the fridge struggles to hold temperature during service. Prep benches with open food wells also lose cold air whenever the lid is left up. We clean or replace condenser coils and fans, repair controllers and seals, and check that the wells hold food at 5°C or below.',
        ],
      },
      {
        title: 'Display and Drink Fridges',
        text: [
          'Glass door display and drink fridges use door heaters to keep the glass clear and LED lighting to show the stock. Open front displays rely on an air curtain to hold cold air in the cabinet. Common faults include fogged glass, failed lights, doors that stay open and temperatures that drift when overstocked shelves block the air curtain. We repair heaters, lighting, door closers, fans and refrigeration on all types of display fridges. Supermarket multidecks connected to remote condensing units are covered on our [refrigeration repairs](/refrigeration-repairs-sydney) page.',
        ],
      },
      {
        title: 'Bar and Keg Fridges',
        text: [
          'Back bar fridges are often built into tight joinery with little room for airflow, and they run hard through busy trading nights. Heat building up behind the unit is a common cause of poor cooling and compressor failure. We repair bar fridges, keg fridges and drink coolers in pubs, clubs and bars, and advise on the ventilation each unit needs.',
        ],
      },
      {
        title: 'Commercial Freezer Repairs',
        text: [
          'Commercial freezers run below zero, which puts more load on the compressor and makes the defrost system essential. When a defrost heater, timer or termination sensor fails, ice builds up on the evaporator and blocks the airflow. Chest and ice cream freezers also collect ice around the lid when their seals wear. We repair defrost systems, evaporator fans, lid seals and compressors on upright, chest and under bench freezers. For walk in freezer rooms, see our [cool room repairs](/cool-room-repairs-sydney) page.',
        ],
      },
      {
        title: 'Commercial Fridge Servicing and Maintenance',
        text: [
          'Kitchen fridges work in heat, grease and constant use, and regular servicing helps them last longer. A service covers cleaning condenser coils and fan blades, checking door gaskets and hinges, clearing drain lines, testing the thermostat and defrost cycle, and checking the cabinet temperature against the controller display.',
          'Between services, keeping the condenser grille free of grease and dust, leaving space behind each unit and keeping doors closed during service all help your fridges hold temperature.',
        ],
      },
      {
        title: 'Repairing or Replacing an Old Commercial Fridge',
        text: [
          'Most commercial fridge faults, including gaskets, fans, thermostats and defrost parts, are worth repairing at any age. The decision gets harder when an older unit needs a new compressor or has a refrigerant leak inside the cabinet. In that case, our technician compares the cost of the repair with a replacement and the unit’s remaining life.',
          'New refrigerated cabinets sold in Australia must meet minimum energy performance standards under the [GEMS Act](https://www.energyrating.gov.au/consumer-information/products/refrigerated-cabinets), which can lower running costs when an older unit is replaced.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared refrigeration ones) ======================== */
  faqs: {
    title: 'Commercial Fridge Repair FAQs',
    items: [
      {
        q: 'How much does a commercial fridge repair cost?',
        a: 'It depends on the part that has failed. Gaskets, fans and thermostats are smaller repairs, while a compressor or a refrigerant leak costs more. Our technician finds the fault first, and you approve the price before the repair goes ahead.',
      },
      {
        q: 'Which commercial fridge brands do you repair?',
        a: 'We repair all major commercial brands, including Skope, Williams, Bromic, Fagor and Atosa, along with older and less common makes.',
      },
      {
        q: 'Can you repair our fridges outside trading hours?',
        a: 'Yes. Repairs can be booked before opening or after close, so your kitchen, bar or store keeps serving.',
      },
      ...faqs.refrigeration,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function CommercialFridgeRepairsPage() {
  return <TemplateServicePages page={page} />;
}
