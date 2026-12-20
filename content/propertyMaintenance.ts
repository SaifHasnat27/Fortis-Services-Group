import { UtensilsCrossed, Factory, Building2, HeartPulse, Store, MapPinned, PhoneCall, ClipboardCheck, Wrench, Clock, CalendarCheck, FileText } from 'lucide-react';
import type { ListCardItem } from '@/components/sections/ListCards';
import type { BadgeOverrides } from '@/components/seo/SeoBanner';

/* ---- Property maintenance group: shared by every property maintenance page (FAQs live in content/faqs.ts) ---- */

/* ======================== HERO BADGES ======================== */
/* ---- No overrides: all 4 badges use the shared defaults in components/seo/SeoBanner.tsx ---- */
export const badges: BadgeOverrides = {};

/* ======================== WHO WE WORK WITH ======================== */
export const industries: ListCardItem[] = [
  { id: 1, title: 'Hospitality', detail: 'Kitchens, cool rooms, bars and guest areas kept operational, with repairs planned around your trading hours.', icon: UtensilsCrossed },
  { id: 2, title: 'Manufacturing & Warehousing', detail: 'Rapid reactive response and scheduled maintenance that keep production lines, storage and loading docks running.', icon: Factory },
  { id: 3, title: 'High-Rise Offices', detail: 'Tenant floors, common areas and building services maintained and compliant under one reliable contact.', icon: Building2 },
  { id: 4, title: 'Aged Care', detail: 'Strict compliance schedules and resident-safe repairs, carried out with the care your environment demands.', icon: HeartPulse },
  { id: 5, title: 'Retail & Commercial', detail: 'Stores and commercial sites kept safe, presentable and compliant, with transparent reporting on every job.', icon: Store },
  { id: 6, title: 'Multi-Site Businesses', detail: 'Every location managed through one helpdesk, with consistent quality and one set of reports across your portfolio.', icon: MapPinned },
];

/* ======================== WHY CHOOSE US ======================== */
export const whyUs: ListCardItem[] = [
  { id: 1, title: 'One Point of Contact', detail: 'One call or email to our helpdesk. We coordinate every trade, so you never chase contractors again.', icon: PhoneCall },
  { id: 2, title: 'Compliance Management', detail: 'We schedule and track your mandatory inspections and certifications, and keep the paperwork in order.', icon: ClipboardCheck },
  { id: 3, title: 'Integrated Trade Services', detail: 'Electrical, plumbing, refrigeration, air conditioning and building work, all coordinated through one team.', icon: Wrench },
  { id: 4, title: '24/7 Reactive Maintenance', detail: 'Breakdowns don’t wait for business hours. Urgent requests are logged straight away and a technician dispatched.', icon: Clock },
  { id: 5, title: 'Preventative Maintenance Plans', detail: 'Planned servicing built around your property and budget, for fewer failures and predictable costs.', icon: CalendarCheck },
  { id: 6, title: 'Service Report Every Job', detail: 'Every job is documented and recurring issues are flagged, giving you a clear history for your property.', icon: FileText },
];
