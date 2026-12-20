import { UtensilsCrossed, Factory, Building2, HeartPulse, Store, MapPinned, BadgeCheck, Clock, ClipboardCheck, FileText, Zap, ShieldCheck } from 'lucide-react';
import type { ListCardItem } from '@/components/sections/ListCards';
import type { BadgeOverrides } from '@/components/seo/SeoBanner';

/* ---- Electrical group: shared by every electrical page (FAQs live in content/faqs.ts) ---- */

/* ======================== HERO BADGES ======================== */
/* ---- Only licence changes per service. google, fees, experience badge = shared defaults in components/seo/SeoBanner.tsx ---- */
export const badges: BadgeOverrides = { licence: 'Licensed Electricians' };

/* ======================== WHO WE WORK WITH ======================== */
export const industries: ListCardItem[] = [
  { id: 1, title: 'Hospitality', detail: 'Kitchen circuits, 3 phase equipment and lighting kept running, so service never stops on a busy night.', icon: UtensilsCrossed },
  { id: 2, title: 'Manufacturing & Warehousing', detail: '3 phase faults, machinery circuits and high bay lighting repaired fast to keep production moving.', icon: Factory },
  { id: 3, title: 'Offices', detail: 'Power, lighting, data and switchboard work planned around your tenants and working hours.', icon: Building2 },
  { id: 4, title: 'Aged Care', detail: 'Safe, compliant electrical work and fast fault response for sites that run around the clock.', icon: HeartPulse },
  { id: 5, title: 'Retail & Commercial', detail: 'Lighting, power and signage kept working so your store stays open, safe and presentable.', icon: Store },
  { id: 6, title: 'Multi-Site Businesses', detail: 'Electrical work across every location through one helpdesk, with one set of reports.', icon: MapPinned },
];

/* ======================== WHY CHOOSE US ======================== */
export const whyUs: ListCardItem[] = [
  { id: 1, title: 'Licensed & Insured Electricians', detail: 'Every job is done by fully licensed and insured electricians with commercial experience.', icon: BadgeCheck },
  { id: 2, title: 'Level 2 Accredited', detail: 'We work on service mains, metering and network connections, so there’s no waiting on a second contractor.', icon: Zap },
  { id: 3, title: '24/7 Emergency Response', detail: 'Power outages and electrical faults are handled day or night, weekends and public holidays.', icon: Clock },
  { id: 4, title: 'AS/NZS 3000 Compliant', detail: 'All work meets the Australian wiring rules and is certified on completion.', icon: ShieldCheck },
  { id: 5, title: 'Clear Upfront Quotes', detail: 'You know the cost before any work starts. No surprises on the invoice.', icon: FileText },
  { id: 6, title: 'Documented Every Job', detail: 'Compliance certificates and service reports for your records, insurers and audits.', icon: ClipboardCheck },
];
