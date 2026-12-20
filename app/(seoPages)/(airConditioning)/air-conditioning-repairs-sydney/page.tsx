import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as airConditioning from '@/content/airConditioning';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Air Conditioning Repairs (hub): content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/air-conditioning-repairs-sydney',
  group: airConditioning,

  /* ======================== META ======================== */
  meta: {
    title: 'Air Conditioning Repairs Sydney | Split, Ducted and VRF',
    description: `Commercial aircon repairs across Sydney for split systems, ducted units and VRF, from water leaks to compressor faults. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Air Conditioning Repairs Sydney',
    tagline: '24/7 Emergency Repairs Sydney Wide',
    subheading: 'Commercial air conditioner repairs for Sydney offices, shops, restaurants and other businesses, covering wall splits, ducted units and VRF equipment from all the major brands.',
    image: '/images/services/commercial-air-conditioning-service.webp',
    imageAlt: 'Commercial air conditioning repair',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Aircon Repairs Across Sydney',
    text: [
      'Fortis Services Group provides air conditioning repairs across Sydney for restaurants, gyms, shops, offices and other businesses that need comfortable conditions for staff and customers.',
      'Our technicians diagnose each fault and fix it during the visit wherever possible, so your rooms are back at a comfortable temperature with little disruption to your day.',
    ],
    listTitle: 'Air Conditioning Faults We Fix',
    list: [
      'Not cooling or heating',
      'Water leaking from units',
      'Refrigerant leaks',
      'Compressor faults',
      'Noisy or vibrating units',
      'Error codes and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Air Conditioning Fixed in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Need Your Aircon Repaired?',
    subheading: 'Call us and we’ll arrange a technician to diagnose and repair your system.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial AC Repairs in Sydney',
    blocks: [
      {
        title: 'Common Air Conditioner Faults',
        text: [
          'The faults we see most in commercial buildings are units that stop cooling or heating, water dripping from indoor units, musty smells, rattling or grinding noises, and systems that trip or fail to start. Blocked drains, dirty coils, failed fan motors, faulty capacitors, sensor faults and low refrigerant are common causes, and many can be repaired on the first visit.',
        ],
      },
      {
        title: 'Split System Repairs',
        text: [
          'Wall mounted and ceiling cassette split systems are the most common units in small offices, shops and cafes. We repair indoor and outdoor units, replace fan motors, boards, sensors and capacitors, clear blocked condensate lines and fix refrigerant leaks in pipework and joints.',
        ],
      },
      {
        title: 'Ducted Air Conditioning Repairs',
        text: [
          'Ducted systems serve several rooms or a whole floor from one central unit, so a single fault can affect a large area. Along with the indoor and outdoor units, we repair zone motors, controllers and thermostats, and carry out duct repair where ductwork has split, sagged or come loose in the ceiling, restoring airflow to every outlet.',
        ],
      },
      {
        title: 'AC Compressor Repair',
        text: [
          'The compressor pumps refrigerant through the system, and a fault here usually means the system runs without cooling or fails to start at all. We test the compressor, its electrical supply, capacitors and contactors to find the cause. Many compressor faults come from a failed start component and are repaired on the spot, while a failed compressor is quoted for replacement before any work goes ahead.',
        ],
      },
      {
        title: 'Refrigerant Leak Repair',
        text: [
          'Air conditioning runs on a sealed refrigerant circuit, so low refrigerant points to a leak somewhere in the system. We locate the leak with electronic detectors and pressure testing, repair the joint, coil or pipework, then evacuate the system and recharge it with the correct amount of refrigerant. National rules require a [Refrigerant Handling Licence](https://www.nationalepa.gov.au/protection/ozone/rac) for anyone working on equipment that contains refrigerant, and our technicians are licensed.',
        ],
      },
      {
        title: 'Repair or Replace Your Air Conditioner',
        text: [
          'Most faults are worth repairing, particularly on newer systems. Replacement starts to make sense for an older system that needs a major part such as a compressor or coil, keeps breaking down, or runs on R22. Australia’s import limit for R22 and other HCFC refrigerants [falls to zero in 2030](https://www.nationalepa.gov.au/protection/ozone/licences-and-reporting/hcfcs), so supplies of gas to service these systems are limited. We give you prices for both options so you can decide.',
        ],
      },
      {
        title: 'What Affects Aircon Repair Cost',
        text: [
          'Repair costs come down to the type of fault, which parts are required, the type and size of the system and how easily the units can be reached. Rooftop condensers and units in high ceilings can need extra access equipment, and after hours callouts are priced higher than daytime work. For regular checks that reduce repairs, see our [air conditioning servicing](/air-conditioning-servicing-sydney) page, and for breakdowns after hours, call our [emergency air conditioning repair](/emergency-air-conditioning-repair-sydney) team.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared air conditioning ones) ======================== */
  faqs: {
    title: 'Air Conditioning Repair FAQs',
    items: [
      {
        q: 'Do you repair systems installed by another company?',
        a: 'Yes. We repair air conditioning whoever installed it, including Daikin, Mitsubishi Electric, Fujitsu, Panasonic, ActronAir and other brands.',
      },
      {
        q: 'Can you still repair older R22 systems?',
        a: 'Yes. R22 can still be used to service existing systems, although supply is limited. Where a repair needs a large amount of refrigerant, we price a replacement as well so the two options can be compared side by side.',
      },
      ...faqs.airConditioning,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function AirConditioningRepairsPage() {
  return <TemplateServicePages page={page} />;
}
