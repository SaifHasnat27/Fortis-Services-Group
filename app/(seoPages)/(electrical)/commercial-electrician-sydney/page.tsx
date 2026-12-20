import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as electrical from '@/content/electrical';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Commercial Electrician: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/commercial-electrician-sydney',
  group: electrical,

  /* ======================== META ======================== */
  meta: {
    title: 'Commercial Electrician Sydney | Maintenance and Repairs 24/7',
    description: `Commercial electricians across Sydney for offices, retail, hospitality, warehouses, aged care and more. Maintenance and repairs. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Commercial Electrician Sydney',
    tagline: 'Electrical Work for Every Type of Business',
    subheading: 'Commercial electrical services across Sydney for offices, shops, warehouses, strata buildings and other commercial sites, covering maintenance, repairs and upgrades.',
    image: '/images/services/commercial-electrical-service.webp',
    imageAlt: 'Commercial electrician working on a switchboard',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Commercial Electrical Services in Sydney',
    text: [
      'Fortis Services Group provides commercial electrical services across Sydney for property managers, facility managers, business owners and others responsible for keeping a site powered and compliant.',
      'We maintain, repair and upgrade the electrical systems in commercial buildings, so your tenants, staff and customers have reliable power and lighting every day.',
    ],
    listTitle: 'Commercial Electrical Work We Do',
    list: [
      'Electrical maintenance and repairs',
      'Office and retail fit outs',
      'Three phase power and machinery',
      'Switchboard thermal imaging',
      'Common area and car park lighting',
      'Strata electrical work and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Book a Commercial Electrician in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Need a Commercial Electrician?',
    subheading: 'Call us to book an electrician or discuss ongoing maintenance for your site.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Electrical Contractors for Every Type of Site',
    blocks: [
      {
        title: 'Offices and Fit Outs',
        text: [
          'Office electrical work covers power and data for workstations, lighting, meeting rooms and the circuits behind kitchens and server rooms. We wire new fit outs, reconfigure existing floors when teams move, and carry out make good work when a lease ends. Work in occupied offices is scheduled after hours or on weekends.',
        ],
      },
      {
        title: 'Retail and Hospitality',
        text: [
          'Shops, restaurants, cafes and bars depend on lighting, refrigeration, point of sale and kitchen equipment working through every trading period. We install and repair circuits for commercial kitchens, display lighting and signage, and find the faults that trip power during service. Refrigeration faults are handled by our [refrigeration repairs](/refrigeration-repairs-sydney) technicians.',
        ],
      },
      {
        title: 'Warehouses and Industrial Sites',
        text: [
          'Warehouses and industrial sites run on three phase power, with machinery, conveyors, compressors and high bay lighting drawing heavy loads. Our industrial electrical services cover three phase installation and repairs, machinery connections, motor faults and high bay LED lighting, with work planned around production.',
        ],
      },
      {
        title: 'Strata and High Rise Buildings',
        text: [
          'In strata buildings, common property electrical work includes lobby and car park lighting, intercoms, exhaust fans and the main switchboard. Strata managers use our team for common area repairs, lighting upgrades and switchboard work, with a report after each job for the building’s records.',
        ],
      },
      {
        title: 'Electrical Maintenance and Thermal Imaging',
        text: [
          'Planned electrical maintenance finds problems before they cause an outage. A maintenance visit includes switchboard thermal imaging to spot loose connections and overheating components, testing safety switches, checking emergency and exit lights, and inspecting lighting, power points and cabling. Issues found on older boards can be addressed with a [switchboard upgrade](/switchboard-upgrades-sydney). Aged care facilities, where residents rely on lighting and powered equipment, benefit most from a regular schedule. For maintenance across all trades, see our [facilities management](/facilities-management-sydney) service.',
        ],
      },
      {
        title: 'Compliance and Documentation',
        text: [
          'All electrical wiring work in NSW needs a [Certificate of Compliance for Electrical Work](https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-compliance-requirements) once it has been tested. We lodge the certificate and keep records of maintenance visits, test results and thermal imaging reports, ready for insurers, auditors and building owners.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared electrical ones) ======================== */
  faqs: {
    title: 'Commercial Electrician FAQs',
    items: [
      {
        q: 'Can you carry out electrical work outside business hours?',
        a: 'Yes. Work in offices, shops and restaurants is regularly scheduled in the evening, overnight or on weekends, so staff and customers carry on as normal.',
      },
      {
        q: 'Do you offer electrical maintenance contracts?',
        a: 'Yes. We set a maintenance schedule for each site based on its equipment and how it is used, with reactive repairs handled under the same arrangement.',
      },
      ...faqs.electrical,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function CommercialElectricianPage() {
  return <TemplateServicePages page={page} />;
}
