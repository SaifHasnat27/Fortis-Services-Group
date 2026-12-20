import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as propertyMaintenance from '@/content/propertyMaintenance';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Facilities Management: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/facilities-management-sydney',
  group: propertyMaintenance,

  /* ======================== META ======================== */
  meta: {
    title: 'Facilities Management Sydney | Maintenance and Compliance',
    description: `Facilities management across Sydney, including planned maintenance, a repairs helpdesk, compliance tracking and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Facilities Management Sydney',
    tagline: 'Compliance, Planned and Reactive Maintenance',
    subheading: 'Facilities management across Sydney for offices, aged care facilities, retail sites, warehouses and other commercial properties, from a single site to a large portfolio.',
    image: '/images/services/asset.webp',
    imageAlt: 'Commercial facilities management',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Facilities Maintenance and Management Services in Sydney',
    text: [
      'Fortis Services Group provides facilities management across Sydney for businesses that want their building maintenance planned, tracked and reported on.',
      'We plan the servicing, manage repairs and track compliance for each site, so your buildings stay compliant and in good working order.',
    ],
    listTitle: 'What Our Facilities Management Covers',
    list: [
      'Planned preventative maintenance',
      'Reactive repairs, 24/7',
      'Compliance and safety inspections',
      'Asset registers and service records',
      'Contractor coordination',
      'Reporting, budgets and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Facilities Management Set Up in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Looking for a Facilities Management Partner?',
    subheading: 'Call us to discuss your sites and get a proposal for your facilities maintenance.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'How Our Facilities Management Service Works',
    blocks: [
      {
        title: 'Site Onboarding and Asset Register',
        text: [
          'Every facilities management contract starts with a walk through of each site. We record the equipment and building services that need maintaining, such as air conditioning, refrigeration, switchboards, emergency lighting, plumbing and fire safety measures, and build an asset register with the location, condition and service history of each item.',
        ],
      },
      {
        title: 'Planned Preventative Maintenance',
        text: [
          'From the asset register, we set a planned preventative maintenance schedule that services each item at the frequency set by the manufacturer, the relevant Australian Standard or the building’s requirements. Scheduled maintenance catches wear early, spreads costs evenly across the year and reduces urgent breakdowns.',
        ],
      },
      {
        title: 'Reactive Maintenance Through One Helpdesk',
        text: [
          'When something breaks, your team logs it with our helpdesk by phone or email. Each job is given a priority, from urgent safety issues attended 24/7 to minor repairs booked into the next scheduled visit, and the right licensed trade is sent to site. You receive updates as the job progresses and a record once it is complete.',
        ],
      },
      {
        title: 'Compliance Tracking',
        text: [
          'Commercial buildings in NSW carry ongoing compliance obligations. Building owners must issue an [annual fire safety statement](https://www.planning.nsw.gov.au/the-planning-system/buildings/fire-safety-in-buildings/fire-safety-certification) each year, confirming that an accredited practitioner has assessed each fire safety measure in the building. From 13 February 2026, fire protection systems in most commercial buildings must also be [serviced to AS 1851](https://www.nsw.gov.au/departments-and-agencies/building-commission/industry-changes/as1851-2012). We keep a compliance calendar for each site covering fire safety, emergency lighting, test and tag and other statutory inspections, so each item is completed and recorded on time. This matters most in sites with close oversight, such as aged care homes, where compliance records are checked regularly.',
        ],
      },
      {
        title: 'Reporting and Budgets',
        text: [
          'Each month, you receive a report showing the planned work completed, reactive jobs and their costs, open items and upcoming compliance dates. These reports make it easier to set maintenance budgets, plan capital works and show owners, insurers and auditors how the building is being maintained.',
        ],
      },
      {
        title: 'Facilities Management for Multi Site Businesses',
        text: [
          'Businesses with several locations get one contract, one helpdesk and consistent reporting across every site. Retail chains and franchise groups can compare costs and asset condition between sites and plan maintenance across the whole portfolio. For one off repairs outside a contract, see our [property maintenance](/property-maintenance-sydney) service.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared property maintenance ones) ======================== */
  faqs: {
    title: 'Facilities Management FAQs',
    items: [
      {
        q: 'What is the difference between facilities management and facilities maintenance?',
        a: 'Our facilities maintenance covers the work on site, including repairs, servicing and inspections across every trade. Our facilities management covers everything around it, including planning the maintenance, managing the helpdesk, tracking compliance and reporting. You can have one or both.',
      },
      {
        q: 'What does your facilities management include?',
        a: 'Everything your site needs to stay compliant and running, including planned maintenance, 24/7 repairs, compliance tracking, asset registers, reporting and any trade your building needs, from electrical and plumbing to cleaning, pest control and security.',
      },
      {
        q: 'Is facilities management worth it for a single site?',
        a: 'Yes. A single office, shop or warehouse benefits from the same planned maintenance, helpdesk and compliance tracking as a larger portfolio, scaled to the size of the site.',
      },
      ...faqs.propertyMaintenance,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function FacilitiesManagementPage() {
  return <TemplateServicePages page={page} />;
}
