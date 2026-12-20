import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as electrical from '@/content/electrical';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Lighting Installation: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/lighting-installation-sydney',
  group: electrical,

  /* ======================== META ======================== */
  meta: {
    title: 'Lighting Installation Sydney | LED and Downlight Installation',
    description: `Commercial lighting installation across Sydney for offices, warehouses, retail, car parks and more, including LED and downlights. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Lighting Installation Sydney',
    tagline: 'Commercial LED Lighting Sydney Wide',
    subheading: 'Commercial lighting installation across Sydney, including LED upgrades, downlights, high bay, outdoor and sensor lighting, by licensed electricians.',
    image: '/images/services/commercial-electrical-service.webp',
    imageAlt: 'Commercial LED lighting installation',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'LED Lighting Installation Across Sydney',
    text: [
      'Fortis Services Group provides lighting installation across Sydney for offices, shops, warehouses, car parks and other commercial spaces that need bright, reliable and efficient lighting.',
      'We plan the layout, install the fittings and set up the controls, so every area is lit to suit the work done there and your lighting costs less to run.',
    ],
    listTitle: 'Lighting We Install',
    list: [
      'LED panels and downlights',
      'Warehouse high bay lighting',
      'Retail and display lighting',
      'Car park and outdoor lighting',
      'Sensor and daylight controls',
      'Emergency and exit lighting and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Lighting Installed in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Upgrading Your Lighting?',
    subheading: 'Call us to arrange a site visit and a quote for your lighting.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Lighting Installation in Sydney',
    blocks: [
      {
        title: 'Office Lighting',
        text: [
          'Office lighting needs to be bright enough for screen and paper work, with low glare. The [SafeWork NSW code of practice on the work environment](https://www.safework.nsw.gov.au/__data/assets/pdf_file/0016/50074/Managing-the-work-environment-and-facilities.pdf) recommends around 320 lux for routine office tasks, based on AS/NZS 1680. We install LED panels, downlights and linear fittings laid out to reach the right light levels across desks, meeting rooms and corridors.',
        ],
      },
      {
        title: 'Warehouse and High Bay Lighting',
        text: [
          'Warehouses and factories need even light from high ceilings across racking aisles, loading docks and work areas. LED high bay fittings replace older metal halide and fluorescent lights, start instantly and use far less power. Motion sensors in aisles and storage areas switch lights on when someone is working there. For three phase and machinery work, see our [commercial electrician](/commercial-electrician-sydney) page.',
        ],
      },
      {
        title: 'Retail and Hospitality Lighting',
        text: [
          'Shops, restaurants and bars use lighting to show products and set the mood. We install track lighting, display and shelf lighting, pendants and dimmable downlights, along with signage lighting and shopfront displays.',
        ],
      },
      {
        title: 'Car Park, Outdoor and Security Lighting',
        text: [
          'Car parks, paths and building exteriors need lighting that keeps people safe after dark. We install LED floodlights, pole and bollard lights, car park lighting and sensor controlled security lighting, run on timers or daylight sensors.',
        ],
      },
      {
        title: 'Lighting Controls',
        text: [
          'Controls reduce wasted energy by switching or dimming lights to match how a space is used. Options include motion and occupancy sensors, daylight sensors near windows, timers and addressable systems such as DALI, which let a building manager control and monitor each fitting.',
        ],
      },
      {
        title: 'LED Upgrades',
        text: [
          'Replacing fluorescent tubes, halogen downlights and metal halide fittings with LED lowers power use and reduces lamp replacements, as LED fittings last many times longer. We assess your existing lighting, recommend replacement fittings and install them with minimal disruption, often outside trading hours.',
        ],
      },
      {
        title: 'Emergency and Exit Lighting',
        text: [
          'Workplaces must have emergency lighting for safe evacuation, as set out in the same SafeWork NSW code. We install emergency and exit lights during new fit outs and lighting upgrades, so the new layout keeps every exit path covered.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared electrical ones) ======================== */
  faqs: {
    title: 'Lighting Installation FAQs',
    items: [
      {
        q: 'Can new LED fittings use our existing wiring?',
        a: 'In most cases, yes. LED fittings usually connect to the existing lighting circuits, and we check the wiring and switching as part of the job. Older or damaged wiring is replaced where needed.',
      },
      {
        q: 'Do you remove and dispose of the old fittings?',
        a: 'Yes. Old fittings, tubes and lamps are removed and taken away for recycling where possible.',
      },
      ...faqs.electrical,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function LightingInstallationPage() {
  return <TemplateServicePages page={page} />;
}
