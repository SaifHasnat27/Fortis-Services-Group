import type { FAQItem } from '@/components/faq/faq';

/* ---- FAQ bank: every shared question lives here once. Page-only questions stay in the page ---- */
export const faqs = {

  /* ======================== MAIN SITE (homepage + contact) ======================== */
  site: [
    {
      q: "What does the 'single point of contact' actually mean for my business?",
      a: 'It means you stop juggling multiple numbers for different trades. You call or email Fortis Services Group, and our helpdesk coordinates the entire process—finding the right technician, scheduling the work, and following through until the job is done. You get one point of contact and one set of reports for all your electrical, plumbing, refrigeration, HVAC, and general maintenance needs across your property.',
    },
    {
      q: 'What is the difference between your Asset Compliance & Management service and regular maintenance?',
      a: 'Regular maintenance often just fixes things when they break. Our Asset Compliance & Management service focuses on scheduled, proactive work: tracking mandatory inspections (like smoke alarms and electrical checks) and managing routine upkeep. The goal is to help you avoid unexpected breakdowns, meet legal obligations, and extend the working life of your equipment and building systems to keep downtime and disruptions to a minimum.',
    },
    {
      q: 'Do you offer fixed price or ongoing maintenance plans?',
      a: "We focus on competitive tailored plans rather than listing a standard price list. This means we work with you to create a maintenance package that fits your specific property type, equipment, and budget—whether that's a full preventative schedule or a flexible agreement for on‑demand work and breakdown works.",
    },
    {
      q: 'How quickly can you respond to an urgent breakdown?',
      a: 'Our 24/7 Reactive Maintenance & Rapid Response service is built to get your business back online as fast as possible. When you report a breakdown, we log the request immediately and dispatch a qualified, vetted technician from our network across Sydney, Wollongong, Central Coast, and surrounds. While specific response times can depend on location and the nature of the fault, our entire process is designed to minimise downtime and resolve critical repairs without delay whilst also working around your schedule.',
    },
    {
      q: 'What types of mandatory compliance inspections can you manage for me?',
      a: 'We coordinate your schedule of legally required assessments, including: smoke alarm testing (in line with NSW regulations), switchboard thermal imaging, emergency & exit light testing, fire equipment servicing, electrical checks, and where applicable, refrigeration tests for commercial settings and maintaining cleanliness to name a few. Our role is to oversee and track these obligations so you can stay compliant across your property portfolio, keeping the focus on growing your business efficiently.',
    },
    {
      q: 'Which industries do you specialise in?',
      a: 'Our services are specifically targeted at hospitality (kitchens, bars, beer systems, cool rooms, guest areas), manufacturing and warehouse (production lines, storage facilities, loading docks), high-rise offices (tenant floors, common areas), and aged care (resident-safe environments, compliance records, cleaning, pest control and garden maintenance). We adapt the maintenance approach to suit the operational needs of each sector. If you need it, we provide it.',
    },
    {
      q: 'Do you cover a single property or a portfolio of sites?',
      a: "We work with both. Whether you manage one high‑rise office or a portfolio of warehouses across Sydney, Wollongong, and the Central Coast, our single point of contact model scales to cover multiple locations. We centralise reporting and coordination so you don't have to re‑explain your assets to different contractors at each site.",
    },
    {
      q: "What happens if a repair isn't fixed on the first visit?",
      a: "Our goal is always a first‑time fix. However, if a repair requires additional parts or a follow‑up specialist trade, our helpdesk stays on the case. You won't need to restart the process; we manage the next steps, keep you updated, and arrange the return visit as quickly as possible. Open communication and transparency are fundamental to the way we operate.",
    },
    {
      q: 'Can you provide a dedicated on‑site maintenance person for a large facility?',
      a: 'Yes. For large, complex sites ranging from manufacturing facilities and high‑rise office towers to aged care homes, we can provide an on‑site maintenance person to handle day‑to‑day planned tasks and immediate corrective repairs. This ensures constant operational oversight without needing to call out for every small issue. From small enterprises to large-scale operations, we deliver tailored solutions to meet your needs.',
    },
    {
      q: 'Do you have experience with NSW compliance standards like AS1851 for fire systems?',
      a: 'Yes. Our mandatory inspection coordination includes fire equipment servicing in line with NSW requirements, including the current AS1851 standard for routine service of fire protection systems. We help you keep the necessary documentation and logs that demonstrate compliance during any audit or inspection.',
    },
  ],

  /* ======================== REFRIGERATION (all refrigeration SEO pages) ======================== */
  refrigeration: [
    {
      q: 'Do you offer 24/7 emergency refrigeration repairs?',
      a: 'Yes. Refrigeration breakdowns don’t wait for business hours, so our team responds day or night, seven days a week, including weekends and public holidays.',
    },
    {
      q: 'Are your technicians licensed?',
      a: 'Yes. All refrigerant handling is carried out by technicians holding an Australian Refrigeration Council (ARC) licence, so the work is safe, legal and done to industry standards.',
    },
    {
      q: 'What refrigeration equipment do you repair?',
      a: 'We repair all types of commercial refrigeration equipment, including upright and under bench fridges, display cabinets, freezers, walk-in cool rooms, freezer rooms, ice machines, glycol beer systems and more.',
    },
    {
      q: 'How do I get a quote?',
      a: 'Call us or send the details through our [online quote form](/contact#quote-form). We give you an upfront price before any work starts, and we only go ahead once you approve it.',
    },
  ],

  /* ======================== PROPERTY MAINTENANCE (all property maintenance SEO pages) ======================== */
  propertyMaintenance: [
    {
      q: 'Do you offer 24/7 emergency maintenance?',
      a: 'Yes. Our helpdesk takes urgent requests day or night, seven days a week, including weekends and public holidays, and dispatches a qualified technician to your site.',
    },
    {
      q: 'What trades do you cover?',
      a: 'Electrical, plumbing, refrigeration, air conditioning and general building maintenance, plus carpentry, painting, flooring, roofing, cleaning, pest control, landscaping and security. Everything is coordinated through one helpdesk.',
    },
    {
      q: 'Can you look after multiple sites?',
      a: 'Yes. We manage maintenance across multiple properties through one helpdesk, with consistent quality, one point of contact and one set of reports for every site.',
    },
    {
      q: 'How do I get a quote?',
      a: 'Call us or send the details through our [online quote form](/contact#quote-form). We give you an upfront price before any work starts, and we only go ahead once you approve it.',
    },
  ],

  /* ======================== ELECTRICAL (all electrical SEO pages) ======================== */
  electrical: [
    {
      q: 'Do you offer 24/7 emergency electrical repairs?',
      a: 'Yes. Power outages and electrical faults are handled day or night, seven days a week, including weekends and public holidays.',
    },
    {
      q: 'Are your electricians licensed and insured?',
      a: 'Yes. Every job is carried out by fully licensed and insured electricians, and all work is completed to AS/NZS 3000 and certified on completion.',
    },
    {
      q: 'Are you Level 2 accredited?',
      a: 'Yes. As a Level 2 accredited service provider, we can work on service mains, metering and the connection to the electricity network.',
    },
    {
      q: 'How do I get a quote?',
      a: 'Call us or send the details through our [online quote form](/contact#quote-form). We give you an upfront price before any work starts, and we only go ahead once you approve it.',
    },
  ],

  /* ======================== PLUMBING (all plumbing SEO pages) ======================== */
  plumbing: [
    {
      q: 'Do you offer 24/7 emergency plumbing?',
      a: 'Yes. Burst pipes, major leaks and blocked drains are handled day or night, seven days a week, including weekends and public holidays.',
    },
    {
      q: 'Are your plumbers licensed and insured?',
      a: 'Yes. Every job is carried out by fully licensed and insured plumbers, and all work is completed to AS/NZS 3500 with compliance documentation provided.',
    },
    {
      q: 'Can you work around our trading hours?',
      a: 'Yes. Planned work can be booked before opening, after close or on quieter days, and emergencies are attended 24/7.',
    },
    {
      q: 'How do I get a quote?',
      a: 'Call us or send the details through our [online quote form](/contact#quote-form). We give you an upfront price before any work starts, and we only go ahead once you approve it.',
    },
  ],

  /* ======================== AIR CONDITIONING (all air conditioning SEO pages) ======================== */
  airConditioning: [
    {
      q: 'Do you offer 24/7 emergency air conditioning repairs?',
      a: 'Yes. Our technicians respond day or night, seven days a week, including weekends and public holidays.',
    },
    {
      q: 'Are your technicians licensed?',
      a: 'Yes. All refrigerant handling is carried out by technicians holding an Australian Refrigeration Council (ARC) licence, so the work is safe, legal and done to industry standards.',
    },
    {
      q: 'What types of air conditioning do you work on?',
      a: 'We service and repair commercial split, ducted and VRF systems of all makes and models, from single units in small offices to large systems in multi-level buildings.',
    },
    {
      q: 'How do I get a quote?',
      a: 'Call us or send the details through our [online quote form](/contact#quote-form). We give you an upfront price before any work starts, and we only go ahead once you approve it.',
    },
  ],

} satisfies Record<string, FAQItem[]>;
