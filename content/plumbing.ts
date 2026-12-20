import { UtensilsCrossed, Factory, Building2, HeartPulse, Store, MapPinned, BadgeCheck, Clock, ShieldCheck, FileText, Camera, ClipboardCheck } from 'lucide-react';
import type { ListCardItem } from '@/components/sections/ListCards';
import type { BadgeOverrides } from '@/components/seo/SeoBanner';

/* ---- Plumbing group: shared by every plumbing page (FAQs live in content/faqs.ts) ---- */

/* ======================== HERO BADGES ======================== */
/* ---- Only licence changes per service. google, fees, experience badge = shared defaults in components/seo/SeoBanner.tsx ---- */
export const badges: BadgeOverrides = { licence: 'Licensed Plumbers' };

/* ======================== WHO WE WORK WITH ======================== */
export const industries: ListCardItem[] = [
  { id: 1, title: 'Hospitality', detail: 'Kitchen drains, grease traps, hot water and gas kept working around your service times.', icon: UtensilsCrossed },
  { id: 2, title: 'Manufacturing & Warehousing', detail: 'Leaks, drainage and amenities repaired fast so your site stays safe and operational.', icon: Factory },
  { id: 3, title: 'Offices', detail: 'Bathrooms, kitchens and hot water maintained across every floor, with minimal disruption.', icon: Building2 },
  { id: 4, title: 'Aged Care', detail: 'Reliable hot water and fast leak and drain repairs for sites that can’t go without.', icon: HeartPulse },
  { id: 5, title: 'Retail & Commercial', detail: 'Amenities, drains and leaks sorted quickly so customers and staff are never affected.', icon: Store },
  { id: 6, title: 'Multi-Site Businesses', detail: 'Plumbing across every location through one helpdesk, with one set of reports.', icon: MapPinned },
];

/* ======================== WHY CHOOSE US ======================== */
export const whyUs: ListCardItem[] = [
  { id: 1, title: 'Licensed & Insured Plumbers', detail: 'Every job is done by fully licensed and insured plumbers experienced in commercial properties.', icon: BadgeCheck },
  { id: 2, title: '24/7 Emergency Response', detail: 'Burst pipes, major leaks and blocked drains are handled day or night.', icon: Clock },
  { id: 3, title: 'CCTV Drain Diagnostics', detail: 'Drain cameras show exactly what’s wrong, so the right fix is done first time.', icon: Camera },
  { id: 4, title: 'AS/NZS 3500 Compliant', detail: 'All plumbing and drainage work meets the Australian standard, with documentation provided.', icon: ShieldCheck },
  { id: 5, title: 'Clear Upfront Quotes', detail: 'You know the cost before any work starts. No surprises on the invoice.', icon: FileText },
  { id: 6, title: 'Service Report Every Job', detail: 'Every job is documented, giving you a clear history for your property.', icon: ClipboardCheck },
];
