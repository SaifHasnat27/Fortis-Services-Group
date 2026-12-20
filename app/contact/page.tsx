import SectionWrapper from '@/components/ui/SectionWrapper';
import QuickContact from '@/components/contact/QuickContact';
import ContactSection from '@/components/contact/ContactSection';
import FAQSection from '@/components/faq/faq';
import { faqs } from '@/content/faqs';
import Reveal from '@/components/animations/Reveal';
import PageBanner from '@/components/banners/PageBanner';
import { PAGE_BANNERS } from '@/lib/pageBannerData';
import { buildMetadata } from '@/lib/seo';
import PageSchema from '@/components/seo/PageSchema';

export const metadata = buildMetadata('contact');

export default function ContactPage() {
  return (
    <div className="w-full bg-base-secondary min-h-screen pb-section-md">
      <PageSchema page="contact" />
      <PageBanner {...PAGE_BANNERS.contact} />

      {/* QuickContact: sr-only h2 keeps heading order h1 > h2 > h3 */}
      <SectionWrapper noPadding>
        <h2 className="sr-only">Contact us directly</h2>
        <QuickContact />
      </SectionWrapper>

      {/* Form + Info Section */}
      <ContactSection />

      {/* FAQ */}
      <SectionWrapper>
        <Reveal>
          <FAQSection items={faqs.site} />
        </Reveal>
      </SectionWrapper>
    </div>
  );
}
