import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";

/* ---- Page SEO: title 50-60 chars, description 150-160 (key message in first 120), schemaSummary = plain facts for AI (schema) ---- */

export type PageKey =
  | "home"
  | "about"
  | "services"
  | "contact"
  | "areasServed"
  | "policy"
  | "terms"
  | "sitemap";

interface PageSeo {
  title: string;
  description: string;
  schemaSummary: string; // what this page really is, for AI tools reading schema. Not the meta description
  canonical: string; // path only, e.g. "/about"
  ogImage?: string; // optional per-page share image (1200x630, in /public). Defaults to DEFAULT_OG_IMAGE
}

/* ---- Default share image (Open Graph + Twitter): 1200x630 JPG in public/images/og ---- */
const DEFAULT_OG_IMAGE = "/images/og/default.jpg";

export const PAGE_SEO: Record<PageKey, PageSeo> = {
  home: {
    title: "Refrigeration Repairs & Property Maintenance Sydney",
    description: `Refrigeration repairs and property maintenance for Sydney businesses. Licensed technicians. 24/7 emergency response. Call ${BUSINESS.phone}.`,
    schemaSummary: `${BUSINESS.name} is a commercial refrigeration repair and property maintenance company serving businesses across Sydney, Wollongong and the Central Coast. It provides refrigeration and air conditioning repairs by ARC licensed technicians, electrical, plumbing and general property maintenance, managed through one helpdesk with 24/7 emergency response.`,
    canonical: "/",
  },
  about: {
    title: `About ${BUSINESS.name} | Refrigeration & Maintenance`,
    description:
      "Over 20 years of experience helping Sydney businesses stay operational and compliant with expert refrigeration repairs and property maintenance.",
    schemaSummary: `About ${BUSINESS.name}: a commercial refrigeration repairs and property maintenance company with over 20 years of experience. It works with hospitality venues, manufacturing and warehousing sites, high-rise offices, aged care facilities and retail businesses, coordinating every trade through a single point of contact.`,
    canonical: "/about",
  },
  services: {
    title: "Property Maintenance & Refrigeration Repair Services Sydney",
    description:
      "Licensed technicians for refrigeration repairs, property maintenance, electrical, plumbing and every other trade, available 24/7 across Sydney.",
    schemaSummary: `The commercial services ${BUSINESS.name} provides: refrigeration repairs, commercial property maintenance, electrical services, plumbing services, air conditioning repairs, and every other trade service required for commercial property maintenance, including carpentry, painting, flooring, roofing, cleaning, pest control, landscaping and security. Available across Sydney, Wollongong, the Central Coast and surrounding regions.`,
    canonical: "/services",
  },
  contact: {
    title: `Contact ${BUSINESS.name} | 24/7 Repairs & Free Quotes`,
    description: `Request a free quote, book a repair or report an urgent breakdown. Our helpdesk is available 24/7 for Sydney businesses. Call ${BUSINESS.phone}.`,
    schemaSummary: `How to contact ${BUSINESS.name}: businesses can request a free quote, book a repair or report an urgent breakdown by phone on ${BUSINESS.phone}, email at ${BUSINESS.email}, WhatsApp on ${BUSINESS.whatsapp} or the online quote form. The helpdesk responds 24/7.`,
    canonical: "/contact",
  },
  areasServed: {
    title: "Service Areas | Sydney, Wollongong & Central Coast",
    description:
      "Refrigeration repairs and property maintenance for businesses across Sydney, Wollongong, the Central Coast and surrounding regions.",
    schemaSummary: `The areas ${BUSINESS.name} services: Sydney, Wollongong, the Central Coast and surrounding regions. Its technicians provide commercial refrigeration repairs and property maintenance on site across these areas.`,
    canonical: "/areas-served",
  },
  policy: {
    title: `Privacy Policy | ${BUSINESS.name}`,
    description: `How ${BUSINESS.name} collects, uses and protects your personal information when you use our website or request our services.`,
    schemaSummary: `How ${BUSINESS.name} collects, uses, stores and protects personal information submitted through its website or when requesting its services.`,
    canonical: "/policy",
  },
  terms: {
    title: `Terms & Conditions | ${BUSINESS.name}`,
    description: `The terms that apply when you use the ${BUSINESS.name} website or book our refrigeration, property maintenance and trade services.`,
    schemaSummary: `The terms and conditions for using the ${BUSINESS.name} website and booking its refrigeration, property maintenance and trade services.`,
    canonical: "/terms",
  },
  sitemap: {
    title: `Sitemap | ${BUSINESS.name}`,
    description: `Every page on the ${BUSINESS.name} website, including refrigeration, electrical, plumbing, air conditioning and property maintenance services.`,
    schemaSummary: `A list of every page on the ${BUSINESS.name} website, including its refrigeration, electrical, plumbing, air conditioning and property maintenance service pages.`,
    canonical: "/sitemap",
  },
};

/* ---- buildMetadata: a page's Next.js metadata from PAGE_SEO ---- */
export function buildMetadata(key: PageKey): Metadata {
  const seo = PAGE_SEO[key];
  const image = seo.ogImage ?? DEFAULT_OG_IMAGE;
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: seo.canonical },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      siteName: BUSINESS.name,
      locale: "en_AU",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: BUSINESS.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  };
}
