import type { ComponentProps } from 'react';
import type { Metadata } from 'next';
import SeoBanner, { type BadgeOverrides } from '@/components/seo/SeoBanner';
import Reviews from '@/components/seo/Reviews';
import Intro from '@/components/seo/Intro';
import Process from '@/components/seo/Process';
import ListCards, { type ListCardItem } from '@/components/sections/ListCards';
import Cta from '@/components/seo/Cta';
import SeoSnippet from '@/components/seo/SeoSnippet';
import QuickContact from '@/components/contact/QuickContact';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/animations/Reveal';
import FAQ, { type FAQItem } from '@/components/faq/faq';
import { BUSINESS } from '@/lib/constants';

/* ---- ServicePage: everything one SEO page writes, section by section ---- */
export type ServicePage = {
  slug: string;
  meta: { title: string; description: string };
  hero: ComponentProps<typeof SeoBanner>;
  intro: Omit<ComponentProps<typeof Intro>, 'current'>;
  process: ComponentProps<typeof Process>;
  cta: ComponentProps<typeof Cta>;
  seoSnippet: ComponentProps<typeof SeoSnippet>;
  faqs: { title: string; items: FAQItem[] };
  contactTitle?: string;
  group: { industries: ListCardItem[]; whyUs: ListCardItem[]; badges?: BadgeOverrides };
};

/* ---- servicePageMetadata: title, description, canonical + share tags from the page ---- */
export function servicePageMetadata({ slug, meta }: ServicePage): Metadata {
  const image = '/images/og/default.jpg';
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: slug },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: slug,
      siteName: BUSINESS.name,
      locale: 'en_AU',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: BUSINESS.name }],
    },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description, images: [image] },
  };
}

/* ---- TemplateServicePages: fixed section order for every SEO page ---- */
export default function TemplateServicePages({ page }: { page: ServicePage }) {
  return (
    <div className="w-full bg-base-secondary">

      {/* ---- 1. Hero ---- */}
      <SeoBanner badges={page.group.badges} {...page.hero} />

      {/* ---- 2. Reviews ---- */}
      <Reviews />

      {/* ---- 3. Intro + faults list + related services ---- */}
      <Intro {...page.intro} current={page.slug} />

      {/* ---- 4. Process ---- */}
      <Process {...page.process} />

      {/* ---- 5. Who We Work With ---- */}
      <ListCards title="Who We Work With" tagline="Any Business, Any Size" items={page.group.industries} />

      {/* ---- 6. CTA ---- */}
      <Cta {...page.cta} />

      {/* ---- 7. Why Choose Us ---- */}
      <ListCards title="Why Choose Fortis Services Group" items={page.group.whyUs} />

      {/* ---- 8. SEO Snippet ---- */}
      <SeoSnippet {...page.seoSnippet} />

      {/* ---- 9. FAQ ---- */}
      <SectionWrapper id="faq" className="bg-base-secondary">
        <Reveal>
          <FAQ {...page.faqs} className="" />
        </Reveal>
      </SectionWrapper>

      {/* ---- 10. Contact ---- */}
      <SectionWrapper id="quick-contact" className="bg-base-secondary">
        <Reveal>
          <SectionHeader title={page.contactTitle ?? 'Contact Us Anytime'} />
        </Reveal>
        <QuickContact />
      </SectionWrapper>

    </div>
  );
}
