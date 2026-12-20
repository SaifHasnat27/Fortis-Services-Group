import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as plumbing from '@/content/plumbing';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Pipe Relining: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/pipe-relining-sydney',
  group: plumbing,

  /* ======================== META ======================== */
  meta: {
    title: 'Pipe Relining Sydney | No Dig Drain and Sewer Repair',
    description: `Commercial pipe relining across Sydney for cracked, leaking and root damaged sewer and stormwater pipes. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Pipe Relining Sydney',
    tagline: 'No Dig Drain Repairs',
    subheading: 'Commercial pipe relining across Sydney for sewer, stormwater and drain pipes, repairing cracks, leaks and root damage from the inside.',
    image: '/images/services/commercial-plumbing-service.webp',
    imageAlt: 'Pipe relining drain repair',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Drain and Sewer Relining Across Sydney',
    text: [
      'Fortis Services Group provides pipe relining across Sydney for strata buildings, shopping centres, commercial properties and other sites where digging up pipes would disrupt car parks, slabs or trading.',
      'We reline damaged pipes from the inside through existing access points, so the drain is sealed and working again with the surface left intact.',
    ],
    listTitle: 'Pipes We Reline',
    list: [
      'Cracked sewer pipes',
      'Stormwater lines',
      'Under slab drainage',
      'Stack pipes and downpipes',
      'Clay, cast iron and PVC pipes',
      'Junctions, short sections and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Pipes Relined in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Thinking About Pipe Relining?',
    subheading: 'Call us to arrange a drain camera inspection and relining quote.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'No Dig Pipe Relining in Sydney',
    blocks: [
      {
        title: 'What Is Pipe Relining?',
        text: [
          'Pipe relining repairs a damaged pipe by forming a new pipe inside it. A flexible liner soaked in resin is pulled or inverted into the old pipe, inflated against its walls and cured in place, creating a seamless, jointless pipe that seals cracks, gaps and root entry points. The process is also known as cured in place pipe, or CIPP.',
        ],
      },
      {
        title: 'Signs Your Pipes Need Relining',
        text: [
          'Drains that keep blocking in the same place, tree roots returning after jetting, sewage smells and damp ground over a pipe all point to damage that clearing will fix only for a while. Our [blocked drain specialists](/blocked-drain-plumber-sydney) clear the line first, and a CCTV pipe inspection then shows the cracks, displaced joints or root entry points behind the problem. Property owners are responsible for their private wastewater pipes up to where they [connect to Sydney Water’s system](https://www.sydneywater.com.au/content/dam/sydneywater/documents/collapsed-private-sewer-program-customer-guide.pdf), so damage on those lines is theirs to repair.',
        ],
      },
      {
        title: 'Which Pipes Can Be Relined',
        text: [
          'Relining suits most cracked, root affected and leaking pipes in clay, cast iron, concrete and PVC, as long as the pipe still holds its basic shape. Sections that have fully collapsed may need a short excavation before the rest of the line is relined. A camera inspection confirms whether relining will work.',
        ],
      },
      {
        title: 'The Pipe Relining Process',
        text: [
          'We inspect the pipe with a camera, clear roots and debris with high pressure jetting, and measure the length to be relined. The liner is then installed and cured, junctions are reopened from inside the pipe, and a final camera inspection confirms the result.',
        ],
      },
      {
        title: 'Pipe Relining Compared With Dig and Replace',
        text: [
          'Relining leaves car parks, slabs, landscaping and floors intact, and takes far less time than excavating and replacing a sewer pipe. On commercial sites, that means less disruption to tenants and customers and lower restoration costs. Dig and replace remains the better choice for pipes that have collapsed or need to be moved or regraded.',
        ],
      },
      {
        title: 'What Affects the Cost of Pipe Relining',
        text: [
          'The cost depends on the length and diameter of the pipe, the number of junctions, how easily the access points can be reached and how much cleaning the pipe needs first. We price each job after a camera inspection, once the condition of the pipe is known.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared plumbing ones) ======================== */
  faqs: {
    title: 'Pipe Relining FAQs',
    items: [
      {
        q: 'How long does pipe relining take?',
        a: 'Most relining jobs are completed in a day or two, depending on the pipe length, how many junctions need reopening and the cleaning required.',
      },
      {
        q: 'Can the building stay open during relining?',
        a: 'Yes. Relining works from existing openings in the drain, so most of the site stays in use. Drains on the section being relined are out of use while the liner cures, and we schedule that time to suit you.',
      },
      ...faqs.plumbing,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function PipeReliningPage() {
  return <TemplateServicePages page={page} />;
}
