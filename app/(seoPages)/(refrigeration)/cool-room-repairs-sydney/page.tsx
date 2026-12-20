import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as refrigeration from '@/content/refrigeration';
import { faqs } from '@/content/faqs';

/* ---- Cool Room Repairs: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/cool-room-repairs-sydney',
  group: refrigeration,

  /* ======================== META ======================== */
  meta: {
    title: 'Cool Room Repairs Sydney | Cool and Freezer Rooms, 24/7',
    description: 'Cool room repairs across Sydney for walk in cool rooms and freezer rooms, including refrigeration, doors, seals and panels. ARC licensed, 24/7.',
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Cool Room Repairs Sydney',
    tagline: '24/7 Emergency Repairs Sydney Wide',
    subheading: 'Cool room repairs across Sydney for walk in cool rooms and freezer rooms, carried out on site by ARC licensed technicians, 24/7.',
    image: '/images/Ads/cool-room.webp',
    imageAlt: 'Commercial cool room repair',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Cool Room and Freezer Room Repairs Across Sydney',
    text: [
      'Fortis Services Group provides cool room repairs across Sydney for restaurants, supermarkets, food distributors and other businesses that store stock in walk in cool rooms and freezer rooms.',
      'Our technicians repair the refrigeration system as well as the doors, seals, panels and heaters, making sure your cool room is cold and back in use as soon as possible.',
    ],
    listTitle: 'Cool Room Problems We Fix',
    list: [
      'Room not holding temperature',
      'Ice on the evaporator, walls or floor',
      'Doors not closing, sealing or latching',
      'Worn door seals and strip curtains',
      'Faulty controllers, alarms and sensors',
      'Condensing unit, compressor and fan faults',
      'Damaged panels, lights and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Cool Room Repaired in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Cool Room Down Right Now?',
    subheading: 'Call us now and we’ll get a licensed technician to your site as soon as possible.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Walk In Cool Room Repairs and Servicing in Sydney',
    blocks: [
      {
        title: 'Why a Cool Room Stops Holding Temperature',
        text: [
          'A cool room loses temperature when more heat gets in than the refrigeration can remove. On the refrigeration side, common causes are a condensing unit with blocked coils, an evaporator covered in ice, a failed fan motor or a controller reading from a badly placed probe.',
          'Inside the room, the usual causes are doors left open during deliveries, warm stock loaded straight in, shelving that blocks airflow to the evaporator, and gaps around the door or panel joints. Our technician checks both before starting the repair. For faults across all types of equipment, see our [refrigeration repairs](/refrigeration-repairs-sydney) page.',
        ],
      },
      {
        title: 'Cool Room Doors, Seals and Strip Curtains',
        text: [
          'The door is the most used part of a cool room and the source of many faults. Worn hinges, closers and latches stop the door sealing, and a torn gasket lets warm, moist air in, which turns to ice on the evaporator and raises running costs.',
          'We replace door seals, repair and realign doors, hinges, closers and latches, and fit new strip curtains to reduce the warm air that enters each time the door opens.',
        ],
      },
      {
        title: 'Freezer Room Repairs',
        text: [
          'Freezer rooms have extra parts that keep them working at low temperatures. Door frame heaters keep the door from freezing shut, drain line heaters keep defrost water flowing, and a pressure relief port lets air equalise so the door opens easily after closing. Signs of a fault include a sticking door, ice on the floor or ceiling, and water refreezing near the drain.',
          'We test the full defrost cycle, including heaters, timers and controls, as part of every freezer room repair.',
        ],
      },
      {
        title: 'Panels, Insulation and Lighting',
        text: [
          'Cool room panels are often damaged by trolleys, pallet jacks and stock movement. A damaged panel or open joint lets moisture into the insulation, which reduces its performance and can cause ice to form behind the wall. We repair and reseal panels and joints, replace panels where needed, and repair lighting inside the room.',
        ],
      },
      {
        title: 'Cool Room Safety and the Inside Door Release',
        text: [
          'The [National Construction Code](https://ncc.abcb.gov.au/editions/ncc-2022/adopted/volume-one/g-ancillary-provisions/part-g1-minor-structures-and-components) requires refrigerated rooms large enough to walk into to have a way for people inside to escape and raise the alarm, including a door that opens by hand from inside without a key.',
          'Inside release mechanisms can jam with ice or wear over time. We repair or replace them as a priority when they fail.',
        ],
      },
      {
        title: 'Repairing the Refrigeration or Replacing the Cool Room',
        text: [
          'If the panels, floor and door are in good condition, replacing the condensing unit, evaporator or controller can keep the room in service for many more years at a lower cost than a new room.',
          'When the room itself is failing, with damaged panels, wet insulation or a layout that no longer suits the business, a new room is often the better option. We can quote both, and our [cool room installation](/cool-room-installation-sydney) team can design and build a new room for your site.',
        ],
      },
      {
        title: 'Cool Room Servicing',
        text: [
          'A cool room service includes cleaning the condenser and evaporator coils, clearing drain lines, checking refrigerant pressures and temperatures, testing the controller, alarm and defrost cycle, and inspecting door seals, hinges, closers, strip curtains and the inside release. We keep a record of each service so you can track the room’s condition over time.',
        ],
      },
      {
        title: 'Protecting Stock During a Cool Room Breakdown',
        text: [
          'Keep the door closed as much as possible and start with the stock most at risk, such as raw meat, seafood, dairy and cooked food, moving it to working fridges or freezers. Record the temperature and the time as you go.',
          'The [NSW Food Authority’s 2 hour/4 hour rule](https://www.foodauthority.nsw.gov.au/sites/default/files/2021-07/2_hour_4_hour_rule.pdf) explains when potentially hazardous food that has been above 5°C can still be used and when it must be thrown out.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared refrigeration ones) ======================== */
  faqs: {
    title: 'Cool Room Repair FAQs',
    items: [
      {
        q: 'How much does a cool room repair cost?',
        a: 'It depends on the fault and the parts needed. A door seal or strip curtain costs less than a refrigerant leak repair or a new condensing unit. Our technician finds the fault first and gives you a price to approve before any work starts.',
      },
      {
        q: 'Can you repair a cool room while it’s full of stock?',
        a: 'In most cases, yes. Door seals, fan motors and controllers can usually be replaced with the stock in place. If a repair needs the room emptied, we let you know before work starts.',
      },
      {
        q: 'How long does a cool room repair take?',
        a: 'It depends on the fault and whether parts need ordering. Door seals, strip curtains, fan motors and controllers are often replaced in one visit. Larger jobs, such as replacing a compressor or condensing unit, take longer, and our technician gives you a timeframe once the fault is found.',
      },
      {
        q: 'Why is there ice on my cool room floor or walls?',
        a: 'Ice on the floor or walls usually comes from warm, moist air getting in or from defrost water that isn’t draining. Common causes are a door that doesn’t seal, a blocked drain line or a failed drain heater.',
      },
      {
        q: 'What should I check before calling a technician?',
        a: 'Check the power and circuit breaker, make sure the door closes and seals, and look for anything blocking the evaporator fans. Note the temperature and any alarm or error code on the controller to pass on when you call.',
      },
      ...faqs.refrigeration,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function CoolRoomRepairsPage() {
  return <TemplateServicePages page={page} />;
}
