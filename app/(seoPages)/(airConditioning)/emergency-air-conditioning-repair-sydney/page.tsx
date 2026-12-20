import TemplateServicePages, { servicePageMetadata, type ServicePage } from '@/components/seo/TemplateServicePages';
import * as airConditioning from '@/content/airConditioning';
import { faqs } from '@/content/faqs';
import { BUSINESS } from '@/lib/constants';

/* ---- Emergency Air Conditioning Repair: content only, layout lives in TemplateServicePages ---- */
const page: ServicePage = {
  slug: '/emergency-air-conditioning-repair-sydney',
  group: airConditioning,

  /* ======================== META ======================== */
  meta: {
    title: 'Emergency Air Conditioning Repair Sydney | 24/7 AC Repairs',
    description: `24/7 emergency air conditioning repair across Sydney for commercial systems, including breakdowns, leaks and server rooms. Call ${BUSINESS.phone}.`,
  },

  /* ======================== HERO ======================== */
  hero: {
    heading: 'Emergency Air Conditioning Repair Sydney',
    tagline: '24/7 Response, Day or Night',
    subheading: 'Commercial emergency aircon repairs across Sydney for total breakdowns, overheating server rooms and leaking units, with technicians available around the clock.',
    image: '/images/services/response.webp',
    imageAlt: 'Emergency air conditioning repair technician',
  },

  /* ======================== INTRO ======================== */
  intro: {
    heading: '24/7 Emergency Aircon Repair',
    text: [
      'Fortis Services Group provides emergency air conditioning repair across Sydney for aged care facilities, offices, hotels, data rooms and other sites that need heating and cooling running at all times.',
      'Our technicians diagnose the fault on site and carry out the repair or a safe temporary fix, so your building is comfortable again and critical rooms stay cool.',
    ],
    listTitle: 'Emergencies We Attend',
    list: [
      'Complete system breakdowns',
      'Server room cooling failures',
      'Water leaking from units',
      'Electrical faults and tripping',
      'Refrigerant leaks',
      'Central plant faults and more',
    ],
  },

  /* ======================== PROCESS ======================== */
  process: {
    heading: 'Get an Emergency AC Technician Out in 3 Steps',
  },

  /* ======================== CTA ======================== */
  cta: {
    heading: 'Air Conditioning Down?',
    subheading: 'Call us any time and we’ll send a technician to get your system running again.',
  },

  /* ======================== SEO SNIPPET ======================== */
  seoSnippet: {
    heading: 'Emergency AC Repair in Sydney',
    blocks: [
      {
        title: 'What Counts as an Air Conditioning Emergency',
        text: [
          'An emergency is any fault that leaves an occupied building without cooling or heating in extreme weather, affects critical equipment or creates a safety hazard. Common examples include a total system failure on a hot day, a server room overheating, water leaking near electrics or onto floors, a burning smell from a unit, and central plant or chiller faults that affect a whole building.',
        ],
      },
      {
        title: 'What to Do When Your Air Conditioner Stops Working',
        text: [
          'Switch the affected unit off at the controller and, if you can get to it safely, at the isolator switch next to the outdoor unit. Turn it off straight away if you notice a burning smell, smoke or water near electrical parts. Note any error code on the controller or display, as it helps our technician diagnose the fault faster. In a server room, bring in portable fans and shut down equipment that can wait until cooling is restored.',
        ],
      },
      {
        title: 'Server Room Cooling Failures',
        text: [
          'Server rooms are given priority because the equipment inside relies on constant cooling. We repair dedicated units and backup systems, and can recommend a second unit for rooms that run on a single system.',
        ],
      },
      {
        title: 'Urgent AC Repairs in Aged Care',
        text: [
          'In aged care facilities, residents rely on comfortable temperatures through the day and night. Our technicians attend breakdowns in rooms, lounges and common areas and work around residents and staff while the repair is carried out.',
        ],
      },
      {
        title: 'Aircon Breakdowns in a Heatwave',
        text: [
          'Sydney heatwaves put the most load on air conditioning, and that is when breakdowns are most common. [SafeWork NSW guidance on managing extreme heat at work](https://www.safework.nsw.gov.au/hazards-a-z/working-in-extreme-heat/content-page-blocks/managing-extreme-heat-at-your-workplace) covers indoor workplaces as well as outdoor ones, so restoring cooling quickly helps businesses keep staff comfortable and safe.',
        ],
      },
      {
        title: 'Avoiding Emergency AC Callouts',
        text: [
          'Most breakdowns start with a problem a service would catch, such as a blocked filter, a dirty condenser, a weak capacitor or a slow refrigerant leak. Regular [air conditioning servicing](/air-conditioning-servicing-sydney) before summer reduces the chance of a failure during a heatwave. Non urgent faults can be booked with our [air conditioning repairs](/air-conditioning-repairs-sydney) team.',
        ],
      },
    ],
  },

  /* ======================== FAQS (page-only first, then all shared air conditioning ones) ======================== */
  faqs: {
    title: 'Emergency Air Conditioning FAQs',
    items: [
      {
        q: 'Can you get the system running temporarily while parts are ordered?',
        a: 'Often, yes. Where parts have to come from a supplier, we make the system safe and restore as much cooling as possible, such as running the units that still work, then return to finish the repair.',
      },
      {
        q: 'What should we have ready when we call?',
        a: 'The site address and access details, the type of system, how many units are affected, any error codes shown and what the system is doing. This helps our technician arrive with the right tools and parts.',
      },
      ...faqs.airConditioning,
    ],
  },
};

export const metadata = servicePageMetadata(page);

export default function EmergencyAirConditioningRepairPage() {
  return <TemplateServicePages page={page} />;
}
