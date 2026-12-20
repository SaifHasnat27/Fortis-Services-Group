import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as refrigeration from '@/content/refrigeration';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Refrigeration Repairs: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/refrigeration-repairs-sydney',
  group: refrigeration,

  /* ======================== META ======================== */
  meta: {
    title: 'Refrigeration Repairs Sydney | 24/7 ARC Licensed Technicians',
    description: `Commercial refrigeration repairs across Sydney for fridges, freezers, cool rooms and more. ARC licensed technicians, 24/7. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Refrigeration Repairs Sydney',
    tagline: '24/7 Emergency Repairs Sydney Wide',
    subheading: 'Commercial refrigeration repairs across Sydney for fridges, freezers, cool rooms and ice machines, carried out on site by ARC licensed technicians, 24/7.',
    image: '/images/Ads/commercial-refrigeration.webp',
    imageAlt: 'Commercial refrigeration repair',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Fridge, Freezer and Cool Room Repairs Across Sydney',
    text: [
      'Fortis Services Group provides refrigeration repairs across Sydney for restaurants, supermarkets, warehouses and other businesses that rely on cold storage. We repair commercial fridges, freezers, cool rooms, ice machines and more, on site and 24/7.',
      'Our technicians work on all makes and models, find the cause of each fault and repair it on site, so your equipment is back to holding temperature as quickly as possible.',
    ],
    listTitle: 'Refrigeration We Repair',
    list: [
      'Upright, under bench and display fridges',
      'Commercial freezers and blast chillers',
      'Walk in cool rooms and freezer rooms',
      'Ice machines and glycol beer systems',
      'Supermarket multideck display cabinets',
      'Refrigerated prep benches, pharmacy fridges and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Refrigeration Repaired in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Fridge, Freezer or Cool Room Down?',
    subheading: 'Call now and a licensed refrigeration technician will come to your site, day or night.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Commercial Refrigeration Repairs and Servicing in Sydney',
    blocks: [
      {
        title: 'Common Refrigeration Faults and What Causes Them',
        text: [
          'These are the faults we are called out for most often, and what usually causes them.',
          'Fridge or freezer not cooling: dirty condenser coils, a failed condenser fan, low refrigerant from a leak or worn door seals. Our [commercial fridge repairs](/commercial-fridge-repairs-sydney) page covers these faults in more detail.',
          'Ice building up on the evaporator: a failed defrost heater, timer or sensor, a faulty evaporator fan, or warm air getting in through a damaged door seal. This is one of the most common faults in walk in rooms, covered on our [cool room repairs](/cool-room-repairs-sydney) page.',
          'Compressor running constantly or tripping: blocked airflow around the condenser, low refrigerant, failed start components or an electrical fault.',
          'Water pooling under the unit: a blocked or frozen drain line, or a failed drain heater.',
          'Ice machine making little or no ice: scale build up, a blocked water filter or a faulty water valve. See our [ice machine repairs](/ice-machine-repairs-sydney) page for more.',
          'Unusual noise: worn fan motor bearings, loose panels or a compressor under strain.',
        ],
      },
      {
        title: 'What Affects the Cost of a Refrigeration Repair',
        text: [
          'The cost of a refrigeration repair depends on the fault, the parts needed and the type of equipment. Replacing a door seal or a fan motor is a small job. Finding and repairing a refrigerant leak, or replacing a compressor, takes more time and more parts.',
          'Our technician diagnoses the fault first and quotes the repair before any work starts. For older equipment or a major repair, we can also quote a replacement so you can compare the two.',
        ],
      },
      {
        title: 'What Happens When Our Technician Arrives',
        text: [
          'Our technician checks the temperature against its set point, then tests the system in order: compressor, condenser and evaporator coils, fan motors, refrigerant pressures, controller, sensors, defrost cycle and power supply. Once the fault is confirmed, they explain what has failed and what the repair involves.',
          'Many repairs, such as replacing a fan motor, controller or door seal, are completed on the first visit. When a part needs to be ordered, the technician keeps the equipment running as safely as possible and books the return visit.',
        ],
      },
      {
        title: 'ARC Licensed Refrigeration Technicians',
        text: [
          'Under the Ozone Protection and Synthetic Greenhouse Gas Management Act 1989, anyone who handles refrigerant or works on refrigeration and air conditioning equipment must hold a [refrigerant handling licence from the Australian Refrigeration Council](https://arctick.org/information/faqs/rhl/). Fortis holds ARC Refrigerant Trading Authorisation AU069453.',
          'This covers refrigerant leak detection and repair, regassing and the recovery of old refrigerant. Our technicians locate and repair a leak before recharging the system to the manufacturer’s specification.',
        ],
      },
      {
        title: 'Commercial Refrigeration Servicing',
        text: [
          'Regular refrigeration servicing keeps equipment running efficiently and finds worn parts before they fail. A service includes cleaning the condenser and evaporator coils, checking refrigerant pressures and operating temperatures, testing controllers, sensors and defrost cycles, inspecting fans and electrical connections, and checking door seals and drains.',
          'Service frequency depends on the equipment and how hard it works. A fridge in a hot kitchen or a busy bar cool room needs servicing more often than a freezer in a cool storeroom. We set a schedule for each site and keep a service record for every unit.',
        ],
      },
      {
        title: 'Booking a Refrigeration Repair',
        text: [
          'When you call, tell us the type of equipment, the make and model if you have it, the current temperature and any alarm or error code showing on the controller. This helps our technician arrive prepared.',
          'While you wait, keep the doors closed and move high risk food such as meat, seafood and dairy into working refrigeration. The [NSW Food Authority](https://www.foodauthority.nsw.gov.au/help/managing-potentially-hazardous-foods) requires potentially hazardous food to be kept at 5°C or colder, so record temperatures and times for your food safety records.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared refrigeration ones) ======================== */
  faqs: {
    title: 'Refrigeration Repair FAQs',
    items: [
      {
        q: 'How much does a refrigeration repair or service cost?',
        a: 'It depends on the fault, the parts needed and the type of equipment. Our technician finds the fault first and gives you a price to approve before any work starts.',
      },
      {
        q: 'How often should commercial refrigeration be serviced?',
        a: 'It depends on the equipment and how hard it works. We recommend a servicing schedule based on the equipment at your site.',
      },
      {
        q: 'Can you work around our trading hours?',
        a: 'Yes. Breakdowns are attended 24/7, and planned repairs and servicing can be booked before opening, after close or on quieter days.',
      },
      {
        q: 'Can I get a report for my food safety records or an insurance claim?',
        a: 'Yes. Every job comes with a service report that records the fault, its cause and the repair. You can keep it with your temperature records or use it to support an insurance claim.',
      },
      {
        q: 'Can you look after refrigeration across multiple sites?',
        a: 'Yes. We service businesses with multiple sites across Sydney, all managed through one point of contact.',
      },
      ...faqs.refrigeration,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function RefrigerationRepairsPage() {
  return <TemplateServicePages page={page} />;
}
