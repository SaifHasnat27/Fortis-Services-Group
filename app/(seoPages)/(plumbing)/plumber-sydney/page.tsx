import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as plumbing from '@/content/plumbing';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Plumbing Services (hub): content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/plumber-sydney',
  group: plumbing,

  /* ======================== META ======================== */
  meta: {
    title: 'Plumber Sydney | Licensed Plumbers for Businesses, 24/7',
    description: `Plumbing services across Sydney for businesses, including leaks, blocked drains, hot water, gas, toilets, taps and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Plumber Sydney',
    tagline: '24/7 Emergency Plumbers Sydney Wide',
    subheading: 'Commercial plumbing services across Sydney, from tap and toilet repairs to drains, hot water and gas, carried out by licensed plumbers.',
    image: '/images/services/commercial-plumbing-service.webp',
    imageAlt: 'Licensed plumber in Sydney',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Plumbing Services Across Sydney',
    text: [
      'Fortis Services Group provides plumbing services across Sydney for offices, cafes, gyms, factories and other businesses that depend on working water, drains and amenities every day.',
      'Our plumbers repair leaks, blockages and faulty fixtures on site, so staff and customers have working bathrooms, kitchens and water through the day.',
    ],
    listTitle: 'Plumbing Work We Do',
    list: [
      'Leaking taps and toilet repairs',
      'Shower and bathroom repairs',
      'Blocked drains and sinks',
      'Hot water repairs and replacement',
      'Gas fitting and appliances',
      'Water filters, appliances and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Book a Plumber in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Need a Plumber?',
    subheading: 'Call us now to get a licensed plumber booked in for your site.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Plumbing Repairs and Services in Sydney',
    blocks: [
      {
        title: 'Tap, Toilet and Shower Repairs',
        text: [
          'Leaking taps, running toilets and dripping showers waste water and wear out fixtures in busy amenities. We repair and replace tap washers, cartridges and mixers, fix cisterns, flush valves and pans, and repair shower mixers, roses and wastes. New toilets, basins and urinals are installed when fixtures reach the end of their life.',
        ],
      },
      {
        title: 'Kitchen Plumbing and Appliance Installation',
        text: [
          'Staff kitchens and kitchenettes need sinks, dishwashers, water filters and boiling water units connected and working. We install dishwashers and water filters, replace sinks and mixer taps, and connect boiling and chilled water units. Cafe and restaurant kitchens are looked after by our [commercial plumber](/commercial-plumber-sydney) team.',
        ],
      },
      {
        title: 'Water Supply, Pressure and Meter Repairs',
        text: [
          'Low water pressure, noisy pipes and water hammer usually point to a faulty valve, a partly closed stop valve or a problem in the pipework. We repair and replace isolation valves, pressure limiting valves and damaged pipes, and fix leaks on the private side of the water meter.',
        ],
      },
      {
        title: 'Specialist Plumbing Services',
        text: [
          'For larger and specialist work, our [blocked drain plumbers](/blocked-drain-plumber-sydney) clear and inspect drains, our [hot water team](/hot-water-system-repairs-sydney) repairs and replaces hot water systems, and our [gas plumbers](/gas-plumber-sydney) install and repair gas appliances and lines. Hidden leaks are traced by our [water leak detection](/water-leak-detection-sydney) service, damaged drains can be repaired with [pipe relining](/pipe-relining-sydney), and urgent problems go to our [emergency plumbers](/emergency-plumber-sydney).',
        ],
      },
      {
        title: 'Licensed Plumbing Work in NSW',
        text: [
          'NSW law requires a licence for any plumbing, draining or gasfitting work, from a small tap repair to a full fit out. For work that needs it, the plumber lodges a Notice of Work and issues a [Certificate of Compliance](https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/plumbers-and-drainers/plumbing-inspection-documents) at completion.',
        ],
      },
      {
        title: 'What Affects the Cost of a Plumber',
        text: [
          'Plumbing costs come down to labour time, parts, how easily the pipes can be reached and the time of day. Tracing a fault behind a wall or under a slab takes longer than replacing a tap, and work outside business hours usually costs more.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared plumbing ones) ======================== */
  faqs: {
    title: 'Plumber FAQs',
    items: [
      {
        q: 'Do you supply the fixtures and tapware?',
        a: 'Yes. We can supply commercial grade tapware, toilets and fittings, or install fixtures you have already chosen.',
      },
      {
        q: 'Can you look after plumbing across several of our sites?',
        a: 'Yes. We handle plumbing for businesses with one site or many across Sydney, with the jobs and invoices for each site kept separate.',
      },
      ...faqs.plumbing,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function PlumberPage() {
  return <TemplateServicePages page={page} />;
}
