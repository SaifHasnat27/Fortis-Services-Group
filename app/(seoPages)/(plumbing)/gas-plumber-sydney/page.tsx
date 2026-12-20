import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as plumbing from '@/content/plumbing';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Gas Plumber: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/gas-plumber-sydney',
  group: plumbing,

  /* ======================== META ======================== */
  meta: {
    title: 'Gas Plumber Sydney | Licensed Gas Fitters, 24/7',
    description: `Commercial gas plumbers across Sydney for kitchen gas, hot water, heating, gas lines, leak repairs and more. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Gas Plumber Sydney',
    tagline: 'Licensed Gasfitters, 24/7',
    subheading: 'Commercial gas fitting across Sydney for kitchens, hot water, heating and gas lines, carried out by licensed gas fitters.',
    image: '/images/services/commercial-plumbing-service.webp',
    imageAlt: 'Licensed gas plumber at work',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Licensed Gas Fitters Across Sydney',
    text: [
      'Fortis Services Group provides gas plumbing across Sydney for restaurants, cafes, aged care facilities, hotels and other sites that run kitchens, hot water or heating on gas.',
      'Our licensed gas fitters install, repair and test gas lines and appliances, so your equipment runs safely and your site has the compliance paperwork it needs.',
    ],
    listTitle: 'Gas Work We Do',
    list: [
      'Commercial kitchen gas fitting',
      'Gas hot water installation',
      'Gas heater installation and repairs',
      'Gas line installation and repairs',
      'Gas leak detection and repairs',
      'Appliance servicing and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Gas Work Done in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Need a Gas Plumber?',
    subheading: 'Call us to book a licensed gas fitter for your site.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Gas Fitting Services in Sydney',
    blocks: [
      {
        title: 'Commercial Kitchen Gas Fitting',
        text: [
          'Restaurant and cafe kitchens run cooktops, woks, fryers, ovens and char grills on gas, often under heavy use. We install and connect commercial cooking equipment, fit isolation valves and flexible hoses, and connect gas interlocks to kitchen exhaust systems where required. New kitchen fit outs are plumbed and tested before handover.',
        ],
      },
      {
        title: 'Gas Hot Water and Heater Installation',
        text: [
          'Gas hot water units and gas heaters need correctly sized supply lines, flues and ventilation. We install and repair gas storage and continuous flow hot water units, space heaters and patio heaters, and check flues and ventilation on every job. Hot water faults are covered by our [hot water system repairs](/hot-water-system-repairs-sydney) team.',
        ],
      },
      {
        title: 'Gas Line Installation and Repairs',
        text: [
          'New equipment, extensions and fit outs often need new gas lines or larger supply pipes. We run new gas pipework, upgrade pipe sizes for extra appliances, fit regulators and isolation valves, and pressure test the installation before it is put into use.',
        ],
      },
      {
        title: 'Gas Leak Detection and Repairs',
        text: [
          'Gas smells rotten, and a hissing sound near pipes or appliances can also signal a leak. If you smell gas, turn off ignition sources, leave the area and follow [Jemena’s gas safety steps](https://www.jemena.com.au/gas/safety/). Once the area is safe, our gas fitters locate the leak with detection equipment, repair it and pressure test the line before the gas is turned back on.',
        ],
      },
      {
        title: 'Gas Compliance Certificates',
        text: [
          'In NSW, gasfitting work needs a licence whatever the size of the job. After work on a gas installation connected to the network, the gas fitter must provide a certificate of compliance, [lodged through BCNSW eCert within 5 business days](https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/gasfitters/gasfitter-compliance-and-regulatory-obligations).',
        ],
      },
      {
        title: 'Gas Appliance Servicing',
        text: [
          'Regular servicing keeps commercial gas appliances safe and efficient. A service includes checking burners, igniters and flame safety devices, testing for leaks at connections, checking regulators and gas pressures, and confirming flues and ventilation are clear.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared plumbing ones) ======================== */
  faqs: {
    title: 'Gas Plumber FAQs',
    items: [
      {
        q: 'Is a gas plumber the same as a plumber?',
        a: 'A gas plumber holds a gasfitting licence, which is a separate licence class to plumbing in NSW. Our team includes licensed gas fitters, so plumbing and gas work at your site can be handled together.',
      },
      {
        q: 'Can you convert appliances between natural gas and LPG?',
        a: 'Yes. Many commercial appliances can be converted between natural gas and LPG by changing the injectors and settings to the manufacturer’s specification, and we test each appliance after conversion.',
      },
      ...faqs.plumbing,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function GasPlumberPage() {
  return <TemplateServicePages page={page} />;
}
