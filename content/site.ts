import { UtensilsCrossed, Factory, Building2, HeartPulse, Store, PhoneCall, ClipboardCheck, BadgeDollarSign, FileText, Clock } from 'lucide-react';
import type { ListCardItem } from '@/components/sections/ListCards';

/* ---- Main site: homepage + contact page content (FAQs live in content/faqs.ts) ---- */

/* ======================== WHO WE WORK WITH ======================== */
export const industries: ListCardItem[] = [
  { id: 1, title: 'Hospitality', detail: 'Kitchens, cool rooms, HVAC and compliance, kept operational so your guests never notice a thing.', icon: UtensilsCrossed },
  { id: 2, title: 'Manufacturing & Warehousing', detail: 'Minimise production downtime with rapid reactive response and scheduled property maintenance.', icon: Factory },
  { id: 3, title: 'High-Rise Offices', detail: 'End to end compliance, electrical, plumbing and building maintenance under one reliable contact.', icon: Building2 },
  { id: 4, title: 'Aged Care', detail: 'Strict compliance schedules and rapid repairs managed with the sensitivity your environment demands.', icon: HeartPulse },
  { id: 5, title: 'Retail & Commercial', detail: 'Consistent quality and transparent reporting so your sites stay safe, compliant and presentable.', icon: Store },
];

/* ======================== WHY CHOOSE US ======================== */
export const whyUs: ListCardItem[] = [
  { id: 1, title: 'One Point of Contact', detail: 'No more chasing multiple contractors. We coordinate all your trades and provide one simple invoice for every job.', icon: PhoneCall },
  { id: 2, title: 'Compliance Management', detail: 'We track your mandatory inspections, certifications, and deadlines so you never miss a compliance requirement.', icon: ClipboardCheck },
  { id: 3, title: 'Competitive Tailored Pricing', detail: 'No rigid contracts. We build competitive, custom maintenance plans that fit your specific property type, equipment, and budget.', icon: BadgeDollarSign },
  { id: 4, title: 'Full Transparency', detail: "Itemised quotes and detailed service reports for every job. You'll always know exactly what you're paying for.", icon: FileText },
  { id: 5, title: '24/7 Emergency Support', detail: "Breakdowns don't wait for business hours. Neither do we. Our helpdesk is available around the clock for urgent repairs.", icon: Clock },
];
