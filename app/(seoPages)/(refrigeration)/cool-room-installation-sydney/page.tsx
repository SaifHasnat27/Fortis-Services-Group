import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as refrigeration from '@/content/refrigeration';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Cool Room Installation: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/cool-room-installation-sydney',
  group: refrigeration,

  /* ======================== META ======================== */
  meta: {
    title: 'Cool Room Installation Sydney | Cool and Freezer Rooms',
    description: `Cool room installation across Sydney for walk in cool rooms and freezer rooms, planned around your site and stock. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Cool Room Installation Sydney',
    tagline: 'Designed and Installed Sydney Wide',
    subheading: 'Cool room installation across Sydney for walk in cool rooms and freezer rooms, planned and built around your space, stock and temperature.',
    image: '/images/Ads/cool-room.webp',
    imageAlt: 'Commercial cool room installation',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: 'Cool Room Builders Across Sydney',
    text: [
      'Fortis Services Group provides cool room installation across Sydney for restaurants, supermarkets, food producers and other businesses that need dedicated cold storage.',
      'We plan each room around your space and stock, then install the panels, doors and refrigeration, so your new cool room is ready to load as soon as it is handed over.',
    ],
    listTitle: 'Cool Rooms We Install',
    list: [
      'Walk in cool rooms',
      'Freezer rooms',
      'Combined cool and freezer rooms',
      'Bar and keg cool rooms',
      'Warehouse cold stores',
      'Custom sized rooms and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get Your Cool Room Installed in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Planning a New Cool Room?',
    subheading: 'Call us for a quote on your cool room installation.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Coolroom Installation and Construction in Sydney',
    blocks: [
      {
        title: 'Planning Your Cool Room',
        text: [
          'Each installation starts with an inspection of your site. Our team measures the space and looks at the stock you will store, the temperature it needs, how often the door will open and how deliveries will reach the room. We also check where the condensing unit can go with enough airflow around it, and whether the power supply can carry the extra load.',
        ],
      },
      {
        title: 'Panels, Doors and Floors',
        text: [
          'Cool rooms are built from insulated sandwich panels, made from an EPS or PIR core between steel skins. Fire rated panels, such as EPS FR and PIR, are used where the building or your insurer requires them. Panel thickness is matched to the room temperature, and freezer rooms use thicker panels than cool rooms.',
          'Doors are chosen around how the room is used. Hinged doors suit most kitchen and bar rooms, sliding doors suit rooms where pallets and trolleys move through, and strip curtains reduce the warm air entering each time the door opens.',
        ],
      },
      {
        title: 'Freezer Room Installation',
        text: [
          'Freezer rooms run well below zero, so they need extra parts. These include thicker panels, heated door frames, a pressure relief port that lets the door open easily after it has been closed, and heated drain lines for defrost water. A freezer room built on a concrete slab also needs an insulated floor, and often floor heating, to stop the ground beneath it freezing and lifting the slab.',
        ],
      },
      {
        title: 'Refrigeration Sized for the Room',
        text: [
          'The refrigeration is sized to the room’s volume and temperature, the amount of stock loaded each day, how often the door opens and the heat around the condensing unit. A correctly sized system brings the room back down to temperature after deliveries and runs efficiently through a Sydney summer. We install the condensing unit, evaporator, controller and alarm, and all refrigerant work is carried out by ARC licensed technicians.',
        ],
      },
      {
        title: 'Safety Requirements for Walk In Rooms',
        text: [
          'Part G1 of the [National Construction Code](https://ncc.abcb.gov.au/editions/ncc-2022/adopted/volume-one/g-ancillary-provisions/part-g1-minor-structures-and-components) requires a refrigerated room large enough for a person to enter to have a way for anyone inside to get out and raise the alarm, including a door that opens by hand from inside without a key. We fit an inside release, internal lighting and an alarm in every walk in room we install.',
        ],
      },
      {
        title: 'What Affects the Cost of a Cool Room Installation',
        text: [
          'The cost of a cool room depends on its size and temperature, the panel type and thickness, the number and type of doors, the refrigeration it needs and how easy the site is to access. Electrical work, such as a new circuit for the condensing unit, and any changes to the building also add to the price. We quote each installation after inspecting the site.',
        ],
      },
      {
        title: 'Commissioning and Handover',
        text: [
          'Once the room is built, our technician starts the refrigeration, brings the room down to its set temperature and checks that it holds there. We set the controller and alarm, test the door seals and inside release, and show your staff how to operate the room. Regular servicing keeps it running efficiently from there, and our [cool room repairs](/cool-room-repairs-sydney) team is available 24/7 if a fault comes up.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared refrigeration ones) ======================== */
  faqs: {
    title: 'Cool Room Installation FAQs',
    items: [
      {
        q: 'How long does a cold room installation take?',
        a: 'It depends on the size of the room and the site. A small kitchen cool room takes far less time than a warehouse cold store, and we give you a timeframe with the quote.',
      },
      {
        q: 'Can you build a cool room inside an existing building or outdoors?',
        a: 'Yes. Cool rooms can be built inside a kitchen, warehouse or storeroom, or outdoors with a weatherproof roof. The condensing unit goes where it has good airflow, such as on the roof or an outside wall.',
      },
      {
        q: 'Can you build a combined cool room and freezer room?',
        a: 'Yes. The two rooms can share panel walls, and the freezer room is often entered through the cool room, which reduces the warm air reaching it.',
      },
      {
        q: 'Can my business keep trading during the installation?',
        a: 'Yes. We plan the installation around your trading hours and keep the work area separate from the rest of your site.',
      },
      ...faqs.refrigeration,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function CoolRoomInstallationPage() {
  return <TemplateServicePages page={page} />;
}
