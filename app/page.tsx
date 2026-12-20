import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Cards';
import QuickContact from '@/components/contact/QuickContact';
import TestimonialsCarousel from '@/components/sections/TestimonialsCarousel';
import HeroBanner from '@/components/banners/HeroBanner';
import ServiceCards from '@/components/sections/ServiceCards';
import FAQ from '@/components/faq/faq';
import LazyContactForm from '@/components/lazyLoading/LazyContactForm';
import HomeSpecialty from '@/components/sections/HomeSpecialty';
import ListCards from '@/components/sections/ListCards';
import * as site from '@/content/site';
import { faqs } from '@/content/faqs';
import Reveal from '@/components/animations/Reveal';
import { buildMetadata } from '@/lib/seo';
import PageSchema from '@/components/seo/PageSchema';

export const metadata = buildMetadata('home');

export default function Home() {
  return (
    <div className="w-full">
      <PageSchema page="home" />

      {/* 1. Hero */}
      <HeroBanner />

      {/* 2. Our Services */}
      <SectionWrapper className="bg-base-secondary" id="services-preview">
        <Reveal>
          <SectionHeader title="Our Services" />
        </Reveal>
        <ServiceCards />
      </SectionWrapper>

      {/* 3. Who We Work With */}
      <ListCards title="Who We Work With" items={site.industries} />

      {/* 4. Specialty Section */}
      <HomeSpecialty />

      {/* 5. Why Choose Us */}
      <ListCards title="Why Choose Us" items={site.whyUs} />

      {/* 6. Google Reviews */}
      <TestimonialsCarousel />

      {/* 7. Contact Form */}
      <SectionWrapper id="contact-form" className="bg-base-secondary">
        <Reveal>
          <Card size="lg" hover="simple">
            <SectionHeader size="md" eyebrow="We’re Here to Help" title="Get a Free Quote" />
            <LazyContactForm layout="wide" />
          </Card>
        </Reveal>
      </SectionWrapper>

      {/* 7. FAQs */}
      <SectionWrapper id="faq" className="bg-base-secondary">
        <Reveal>
          <FAQ items={faqs.site} />
        </Reveal>
      </SectionWrapper>

      {/* 8. Quick Contact */}
      <SectionWrapper className="bg-base-secondary" id="quick-contact">
        {/* QuickContact reveals its own cards: don't wrap it in Reveal */}
        <Reveal>
          <SectionHeader title="Get in Touch" />
        </Reveal>
        <QuickContact />
      </SectionWrapper>

    </div>
  );
}
