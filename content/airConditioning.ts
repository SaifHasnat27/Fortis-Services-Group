import { UtensilsCrossed, Factory, Building2, HeartPulse, Store, MapPinned, BadgeCheck, Clock, Wrench, FileText, ClipboardCheck, CalendarCheck } from 'lucide-react';
import type { ListCardItem } from '@/components/sections/ListCards';
import type { BadgeOverrides } from '@/components/seo/SeoBanner';

/* ---- Air conditioning group: shared by every air conditioning page (FAQs live in content/faqs.ts) ---- */

/* ======================== HERO BADGES ======================== */
/* ---- Only licence changes per service. google, fees, experience badge = shared defaults in components/seo/SeoBanner.tsx ---- */
export const badges: BadgeOverrides = { licence: 'ARC Licensed Technicians' };

/* ======================== WHO WE WORK WITH ======================== */
export const industries: ListCardItem[] = [
  { id: 1, title: 'Hospitality', detail: 'Dining rooms, bars and kitchens kept comfortable for guests and staff, even on the hottest days.', icon: UtensilsCrossed },
  { id: 2, title: 'Manufacturing & Warehousing', detail: 'Offices, control rooms and work areas kept at safe, comfortable temperatures.', icon: Factory },
  { id: 3, title: 'Offices', detail: 'Split, ducted and VRF systems maintained across every floor so staff stay productive.', icon: Building2 },
  { id: 4, title: 'Aged Care', detail: 'Reliable heating and cooling for residents who are most affected by heat and cold.', icon: HeartPulse },
  { id: 5, title: 'Retail & Commercial', detail: 'Stores kept comfortable for customers, with repairs planned around trading hours.', icon: Store },
  { id: 6, title: 'Multi-Site Businesses', detail: 'Every system across every location serviced through one helpdesk, with one set of reports.', icon: MapPinned },
];

/* ======================== WHY CHOOSE US ======================== */
export const whyUs: ListCardItem[] = [
  { id: 1, title: 'ARC Licensed Technicians', detail: 'All refrigerant work is done by Australian Refrigeration Council licensed technicians.', icon: BadgeCheck },
  { id: 2, title: 'All Makes & Models', detail: 'Split, ducted and VRF systems of every brand, so one team covers every unit on your site.', icon: Wrench },
  { id: 3, title: '24/7 Emergency Response', detail: 'A breakdown on a hot day can’t wait. We respond day or night, weekends included.', icon: Clock },
  { id: 4, title: 'Clear Upfront Quotes', detail: 'You know the cost before any work starts. No surprises on the invoice.', icon: FileText },
  { id: 5, title: 'Service Report Every Job', detail: 'Every service and repair is documented, giving you a clear history for each unit.', icon: ClipboardCheck },
  { id: 6, title: 'Preventative Maintenance', detail: 'Regular servicing keeps systems efficient, lowers energy bills and prevents breakdowns.', icon: CalendarCheck },
];
