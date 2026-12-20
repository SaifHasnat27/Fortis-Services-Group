import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as airConditioning from '@/content/airConditioning';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Commercial Air Conditioning: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/commercial-air-conditioning-sydney',
  group: airConditioning,

  /* ======================== META ======================== */
  meta: {
    title: 'Commercial Air Conditioning Sydney | Available 24/7',
    description: `Commercial air conditioning across Sydney for offices, warehouses, aged care and more, including VRF and installation. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Commercial Air Conditioning Sydney',
    tagline: 'Split, Ducted and VRF Systems',
    subheading: 'Commercial air conditioning repairs, servicing, maintenance and installation across Sydney for offices, retail, industrial sites, aged care facilities and multi level buildings.',
    image: '/images/services/commercial-air-conditioning-service.webp',
    imageAlt: 'Commercial air conditioning system',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Commercial Aircon Services in Sydney',
    text: [
      'Fortis Services Group provides commercial air conditioning services across Sydney for facility managers, property managers, strata managers and business owners responsible for the heating and cooling in their buildings.',
      'We repair, service and install commercial systems of every size, so each floor and tenancy stays at a comfortable temperature all year.',
    ],
    listTitle: 'Commercial Systems We Work On',
    list: [
      'VRF and VRV systems',
      'Ducted and package units',
      'Split and multi head systems',
      'Server room cooling',
      'Installation and replacement',
      'Maintenance contracts and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Commercial Air Conditioning Sorted in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Need a Commercial Air Conditioning Contractor?',
    subheading: 'Call us to discuss repairs, servicing or a new system for your building.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Air Conditioning Contractors in Sydney',
    blocks: [
      {
        title: 'Office Air Conditioning',
        text: [
          'Office buildings run a mix of wall and cassette splits, ducted plant and VRF systems, often with different needs on each floor and tenancy. We look after office air conditioning across whole buildings, including tenant fit outs, meeting rooms and after hours cooling for floors that run late.',
        ],
      },
      {
        title: 'VRF and VRV System Servicing',
        text: [
          'VRF systems, also sold as VRV, run many indoor units from shared outdoor units, with each room controlled on its own. They are common in multi level offices, hotels and aged care. We service and repair VRF and VRV systems of all major brands, including outdoor units, indoor units, branch boxes, central controllers and communication faults.',
        ],
      },
      {
        title: 'Industrial Air Conditioning and Warehouse Cooling',
        text: [
          'Factories and warehouses need cooling for offices, control rooms, lunch rooms and work areas, often with large package units or rooftop plant. Our industrial air conditioning covers repairs and servicing for this equipment, scheduled around shifts and production.',
        ],
      },
      {
        title: 'Server Room Air Conditioning',
        text: [
          'Server and communications rooms need steady cooling all year. We install and maintain dedicated cooling for these rooms, set up backup units where needed and include them in regular servicing so they stay within the temperature range your equipment needs.',
        ],
      },
      {
        title: 'Aged Care Aircon',
        text: [
          'Older residents feel temperature changes more than most, so rooms, lounges and dining areas need heating and cooling that runs reliably. We repair and service aged care air conditioning around care routines, keeping disruption to residents low.',
        ],
      },
      {
        title: 'Commercial Air Conditioning Installation',
        text: [
          'New buildings, fit outs and end of life replacements need systems sized to the space, the number of people and the heat from equipment. We install commercial splits, ducted systems and VRF, working with your builder, consultant or equipment supplier, and commission each system before handover.',
        ],
      },
      {
        title: 'Cooling Towers and Legionella Compliance',
        text: [
          'Larger buildings that use cooling towers fall under the NSW Public Health Regulation 2022, which requires a risk management plan, a yearly independent audit and [monthly Legionella testing](https://www.health.nsw.gov.au/environment/factsheets/Pages/legionella-control-new-reqs.aspx). We maintain the air conditioning plant connected to the tower and work alongside your water treatment provider.',
        ],
      },
      {
        title: 'Commercial AC Maintenance',
        text: [
          'Planned maintenance keeps commercial systems efficient and catches worn components early. Our [air conditioning servicing](/air-conditioning-servicing-sydney) covers every unit on a set schedule, and our [air conditioning repairs](/air-conditioning-repairs-sydney) technicians look after faults as they come up.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared air conditioning ones) ======================== */
  faqs: {
    title: 'Commercial Air Conditioning FAQs',
    items: [
      {
        q: 'Can installation or replacement happen outside trading hours?',
        a: 'Yes. Installs and replacements can be scheduled at night, on weekends or in stages, so your building stays open while the work is done.',
      },
      {
        q: 'Do you keep records for each unit across our sites?',
        a: 'Yes. Every unit is logged with its location, make, model and service history, so you can see the condition of each system across all your sites.',
      },
      ...faqs.airConditioning,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function CommercialAirConditioningPage() {
  return <TemplateServicePages page={page} />;
}
