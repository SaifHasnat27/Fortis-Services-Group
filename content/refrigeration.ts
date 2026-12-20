import { UtensilsCrossed, Beer, ShoppingCart, HeartPulse, Factory, ChefHat, BadgeCheck, Clock, ShieldCheck, FileText, ClipboardCheck, CalendarCheck } from 'lucide-react';
import type { ListCardItem } from '@/components/sections/ListCards';
import type { BadgeOverrides } from '@/components/seo/SeoBanner';

/* ---- Refrigeration group: shared by every refrigeration page (FAQs live in content/faqs.ts) ---- */

/* ======================== HERO BADGES ======================== */
/* ---- Only licence changes per service. google, fees, experience badge = shared defaults in components/seo/SeoBanner.tsx ---- */
export const badges: BadgeOverrides = { licence: 'ARC Licensed Technicians' };

/* ======================== WHO WE WORK WITH ======================== */
export const industries: ListCardItem[] = [
  { id: 1, title: 'Restaurants & Cafes', detail: 'Fridges, freezers and cool rooms kept holding temperature through every service, so kitchen stock stays safe.', icon: UtensilsCrossed },
  { id: 2, title: 'Pubs, Bars & Clubs', detail: 'Cool rooms, keg rooms, bar fridges and ice machines repaired fast, so drinks stay cold on your busiest nights.', icon: Beer },
  { id: 3, title: 'Supermarkets & Grocers', detail: 'Display cabinets, freezers and cool rooms repaired quickly to protect high volume stock and meet food safety rules.', icon: ShoppingCart },
  { id: 4, title: 'Aged Care', detail: 'Reliable refrigeration for kitchens that must hold food at safe temperatures for residents every day.', icon: HeartPulse },
  { id: 5, title: 'Food Production & Catering', detail: 'Refrigeration that holds ingredients and finished product at the right temperature, so production never stops.', icon: ChefHat },
  { id: 6, title: 'Manufacturing & Warehousing', detail: 'Cold storage and freezer rooms repaired on site to minimise downtime and protect stock in storage.', icon: Factory },
];

/* ======================== WHY CHOOSE US ======================== */
export const whyUs: ListCardItem[] = [
  { id: 1, title: 'ARC Licensed Technicians', detail: 'All refrigerant work is done by Australian Refrigeration Council licensed technicians, so your equipment is repaired safely and legally.', icon: BadgeCheck },
  { id: 2, title: '24/7 Emergency Response', detail: 'Day or night, weekends and public holidays. Refrigeration breakdowns don’t wait, and neither do we.', icon: Clock },
  { id: 3, title: 'Stock Loss Prevention', detail: 'Urgent breakdowns are prioritised to restore safe temperatures as quickly as possible and protect your stock.', icon: ShieldCheck },
  { id: 4, title: 'Clear Upfront Quotes', detail: 'You know the cost before any work starts. No surprises on the invoice.', icon: FileText },
  { id: 5, title: 'Service Report Every Job', detail: 'Every repair is documented, giving you a clear service history for each unit.', icon: ClipboardCheck },
  { id: 6, title: 'Preventative Maintenance', detail: 'Regular servicing catches faults early, so your refrigeration keeps running and breakdowns don’t happen.', icon: CalendarCheck },
];
