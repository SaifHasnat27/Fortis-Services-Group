import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as propertyMaintenance from '@/content/propertyMaintenance';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Building Maintenance: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/building-maintenance-sydney',
  group: propertyMaintenance,

  /* ======================== META ======================== */
  meta: {
    title: 'Building Maintenance Sydney | Building Repairs and Upkeep',
    description: `Commercial building maintenance across Sydney, including roofs, gutters, doors, walls, flooring, common areas and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Building Maintenance Sydney',
    tagline: 'Commercial Building Repairs Sydney Wide',
    subheading: 'Commercial building maintenance and repairs across Sydney for offices, retail buildings, strata complexes, aged care facilities and more.',
    image: '/images/services/trades.webp',
    imageAlt: 'Commercial building maintenance',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Building Repairs and Upkeep Across Sydney',
    text: [
      'Fortis Services Group provides building maintenance across Sydney for building owners, strata managers, commercial landlords and others who need the structure and fabric of their buildings kept in good condition.',
      'Our team handles repairs and planned upkeep to the building itself, so it stays safe, weathertight and presentable for tenants and visitors.',
    ],
    listTitle: 'Building Repairs We Carry Out',
    list: [
      'Roof and gutter repairs',
      'Doors, locks and closers',
      'Walls, ceilings and painting',
      'Flooring and tiling repairs',
      'Windows, glazing and seals',
      'Common areas, car parks and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Building Repairs Done in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Building Repairs Needed?',
    subheading: 'Call us to book a tradesperson for repairs at your building.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Building Maintenance Services in Sydney',
    blocks: [
      {
        title: 'Roofs, Gutters and Downpipes',
        text: [
          'Blocked gutters and damaged roof sheeting are among the most common causes of water getting into a building. We clear gutters and downpipes, replace damaged roof sheets and flashings, reseal roof penetrations and repair box gutters on commercial roofs. Roof work carries a high risk of falls, including falls through fragile materials such as skylights, and [SafeWork NSW](https://www.safework.nsw.gov.au/hazards-a-z/working-at-heights) sets out how that risk must be controlled. Our team uses edge protection, anchor points or elevated work platforms to suit each roof.',
        ],
      },
      {
        title: 'Doors, Locks and Hardware',
        text: [
          'Entry doors, fire doors, automatic doors and roller shutters take heavy daily use. We repair and adjust door closers, hinges, locks and panic bars, realign doors that drag or fail to latch, and replace damaged hardware so every door closes and secures properly.',
        ],
      },
      {
        title: 'Walls, Ceilings and Painting',
        text: [
          'Wear from trolleys, furniture and foot traffic shows first on walls and ceilings. We patch and repair plasterboard, replace damaged ceiling tiles, repair water stains once the leak behind them is fixed, and repaint walls, corridors and stairwells to keep the building presentable.',
        ],
      },
      {
        title: 'Flooring and Tiling',
        text: [
          'Lifted carpet tiles, cracked floor tiles and damaged vinyl create trip hazards in busy areas. We replace damaged tiles and flooring sections, regrout and reseal tiled areas, and repair stair nosings and thresholds.',
        ],
      },
      {
        title: 'Windows, Glazing and Sealants',
        text: [
          'Failed window seals and cracked sealant let water and draughts into a building. We replace window seals and hardware, reseal joints around windows and facades, and arrange glass replacement for cracked or broken panes.',
        ],
      },
      {
        title: 'Common Areas, Car Parks and Grounds',
        text: [
          'Lobbies, stairwells, shared bathrooms, car parks and outdoor areas are used by everyone in the building and need regular upkeep. We repair handrails, balustrades, signage, line marking, fencing, paving and bin areas. In aged care facilities and other buildings used by older people, loose handrails and trip hazards get priority. Electrical, plumbing and air conditioning work is covered by our [property maintenance](/property-maintenance-sydney) team.',
        ],
      },
      {
        title: 'Make Good at the End of a Lease',
        text: [
          'When a tenant leaves a commercial space, the lease usually requires the premises to be returned to an agreed condition. We carry out make good works, including patching and painting walls, removing fixtures, repairing floors and ceilings, and restoring the space so it is ready for the next tenant.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared property maintenance ones) ======================== */
  faqs: {
    title: 'Building Maintenance FAQs',
    items: [
      {
        q: 'What is included in building maintenance?',
        a: 'Building maintenance covers the repairs and upkeep of the building itself, including the roof, gutters, doors, walls, ceilings, floors, windows and common areas. It can be arranged as one off repairs or as a regular maintenance schedule.',
      },
      {
        q: 'Can you carry out repairs while the building is occupied?',
        a: 'Yes. Work is planned around tenants and trading hours, with noisy or disruptive jobs booked early, late or on weekends, and work areas kept safe and separated.',
      },
      ...faqs.propertyMaintenance,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function BuildingMaintenancePage() {
  return <TemplateServicePages page={page} />;
}
