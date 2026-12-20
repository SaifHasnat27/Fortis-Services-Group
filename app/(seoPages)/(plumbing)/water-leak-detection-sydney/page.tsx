import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as plumbing from '@/content/plumbing';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Water Leak Detection: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/water-leak-detection-sydney',
  group: plumbing,

  /* ======================== META ======================== */
  meta: {
    title: 'Water Leak Detection Sydney | Find and Repair Hidden Leaks',
    description: `Commercial water leak detection across Sydney for hidden leaks in walls, slabs, ceilings, underground pipes and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Water Leak Detection Sydney',
    tagline: 'Find Hidden Leaks Without the Mess',
    subheading: 'Commercial water leak detection and repair across Sydney, using acoustic, thermal imaging and pressure testing equipment to find hidden leaks.',
    image: '/images/services/commercial-plumbing-service.webp',
    imageAlt: 'Plumber using water leak detection equipment',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Leak Detection Specialists Across Sydney',
    text: [
      'Fortis Services Group provides water leak detection across Sydney for strata buildings, offices, aged care facilities, shopping centres and other properties where a water bill or damp patch points to a hidden leak.',
      'We pinpoint the leak with specialist equipment and repair it with minimal digging or demolition, so you stop paying for lost water and protect the building from damage.',
    ],
    listTitle: 'Leaks We Find',
    list: [
      'Leaks under concrete slabs',
      'Leaks inside walls and ceilings',
      'Underground water service leaks',
      'Shower and wet area leaks',
      'Hot water pipe leaks',
      'Irrigation line leaks and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Leak Found and Fixed in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Suspect a Hidden Leak?',
    subheading: 'Call us to book a leak detection plumber for your site.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Water Leak Detection and Repair in Sydney',
    blocks: [
      {
        title: 'Signs of a Hidden Water Leak',
        text: [
          'Common signs include a water bill that jumps with no change in use, a water meter that keeps moving when every tap is off, damp or stained walls and ceilings, mould, lifting floor coverings, warm spots on a slab and the sound of running water at quiet times.',
        ],
      },
      {
        title: 'Leak Detection Methods',
        text: [
          'We use the method that suits the pipe and the building. Acoustic listening equipment picks up the sound of water escaping from pressurised pipes, thermal imaging shows temperature changes from hot water leaks and damp areas, tracer gas finds leaks in underground and under slab pipes, and pressure testing confirms which section of pipe is losing water. Moisture meters and pipe cameras help confirm the location before any work starts.',
        ],
      },
      {
        title: 'Where Commercial Water Leaks Hide',
        text: [
          'In commercial buildings, leaks are often found under ground floor slabs, in risers and ceiling spaces between floors, behind tiled walls in amenities, on the underground water service between the meter and the building, and on hot water flow and return lines. Leaks between floors in strata and office buildings can show up well away from their source.',
        ],
      },
      {
        title: 'Who Is Responsible for a Water Leak',
        text: [
          'Sydney Water looks after its own mains and pipes, while private water pipes and fixtures are the [property owner’s responsibility](https://www.sydneywater.com.au/residential/services/responsibility-for-your-services.html). If our testing shows the leak is on Sydney Water’s side, we provide the details so you can report it.',
        ],
      },
      {
        title: 'Water Leak Repair',
        text: [
          'Once the leak is found, we repair it through the smallest opening possible, replacing the damaged section of pipe or rerouting it where the old line has deteriorated. Leaks under slabs can often be bypassed with a new line run through a wall or ceiling, leaving the floor intact.',
        ],
      },
      {
        title: 'Leak Reports for Insurers and Strata',
        text: [
          'After the repair, we provide a report with the leak location, the method used to find it, photos and the work carried out. Insurers, strata committees and building managers use it to process claims and decide who pays for repairs. For urgent leaks and burst pipes, call our [emergency plumber](/emergency-plumber-sydney) team.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared plumbing ones) ======================== */
  faqs: {
    title: 'Water Leak Detection FAQs',
    items: [
      {
        q: 'How long does leak detection take?',
        a: 'Most investigations take a few hours. Larger buildings or several suspected leaks need more time, which we estimate after seeing the site.',
      },
      {
        q: 'Do you repair the leak as well as find it?',
        a: 'Yes. Our plumbers repair the leak once it is located, often on the same visit, and arrange any follow up work that is needed.',
      },
      ...faqs.plumbing,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function WaterLeakDetectionPage() {
  return <TemplateServicePages page={page} />;
}
