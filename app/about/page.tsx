import Link from 'next/link';
import { getImageProps } from 'next/image';
import Reveal from '@/components/animations/Reveal';
import { Shield, Heart, ClipboardCheck, MessageSquare } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Card, { CardGrid } from '@/components/ui/Cards';
import { BUSINESS } from '@/lib/constants';
import PageBanner from '@/components/banners/PageBanner';
import { PAGE_BANNERS } from '@/lib/pageBannerData';
import { buildMetadata } from '@/lib/seo';
import PageSchema from '@/components/seo/PageSchema';

export const metadata = buildMetadata('about');

const VALUES = [
  {
    title: "Reliability",
    desc: "When something breaks down in a commercial environment, every hour counts. We show up, we follow through, and we keep you informed at every step. No chasing, no ambiguity.",
    icon: Shield,
  },
  {
    title: "Transparency",
    desc: "We believe businesses deserve clear communication and honest pricing. No hidden call-out fees, no vague invoices. You know what you're getting before we start and after we finish.",
    icon: Heart,
  },
  {
    title: "Accountability",
    desc: "Every job is done with quality and care. We coordinate every trade, track every compliance obligation, and take ownership of outcomes, not just individual tasks.",
    icon: ClipboardCheck,
  },
];

export default function AboutPage() {
  // --- Reusable image props (placeholder images – replace with real fencing/glass photos later) ---
  const commonImageProps = {
    alt: "Fortis Services Group commercial asset maintenance and trade services",
    fill: true,
    sizes: "(max-width: 767px) 100vw, 50vw",
  };
  const {
    props: { srcSet: desktopStoryImageSrcSet, ...desktopStoryImageRest },
  } = getImageProps({ ...commonImageProps, src: '/images/about/our-story-desktop.webp' });
  const {
    props: { srcSet: mobileStoryImageSrcSet },
  } = getImageProps({ ...commonImageProps, src: '/images/about/our-story-mobile.webp' });
  const {
    props: { srcSet: desktopPracticeImageSrcSet, ...desktopPracticeImageRest },
  } = getImageProps({ ...commonImageProps, src: '/images/about/our-practice-desktop.webp' });
  const {
    props: { srcSet: mobilePracticeImageSrcSet },
  } = getImageProps({ ...commonImageProps, src: '/images/about/our-practice-mobile.webp' });

  return (
    <div className="w-full">
      <PageSchema page="about" />
      <PageBanner {...PAGE_BANNERS.about} />

      {/* Our Story – two‑column with image */}
      <SectionWrapper className="bg-base-secondary">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal index={0}>
            <h2 className="text-heading-lg text-[var(--text-primary)] mb-8">
              Built on the Belief That Maintenance Should Never Be a Distraction
            </h2>
            <div className="prose prose-stone text-[var(--text-secondary)] font-light text-body-md space-y-6">
              <p>
                Most businesses spend more time managing maintenance than they realise. Chasing different contractors, re-explaining the same problem, juggling separate invoices for plumbing, electrical and refrigeration — it adds up. Fortis Services Group was built to remove that friction entirely.
              </p>
              <p>
                We operate as a single point of contact for asset compliance, reactive maintenance and integrated trade services across Sydney, Wollongong, Central Coast & surrounds. Whether you manage a hospitality venue, a manufacturing facility, a high-rise office or an aged care home, we take the coordination off your plate and give you confidence that your site is covered.
              </p>
              <p>
                Our team works with vetted, qualified tradespeople and manages every job from request through to resolution. You focus on your business. We handle the rest.
              </p>
            </div>
          </Reveal>
          <Reveal index={1} className="relative aspect-square md:aspect-[5/4] rounded-[var(--radius-card)] overflow-hidden">
            <picture>
              <source media={`(max-width: ${BUSINESS.mobileBreakpoint}px)`} srcSet={mobileStoryImageSrcSet} />
              <source media={`(min-width: ${BUSINESS.mobileBreakpoint + 1}px)`} srcSet={desktopStoryImageSrcSet} />
              <img
                {...desktopStoryImageRest}
                decoding="async"
                className="object-cover"
              />
            </picture>
          </Reveal>
        </div>
      </SectionWrapper>

      {/* Our Values – left‑aligned cards */}
      <SectionWrapper className="bg-base-secondary">
        <Reveal>
          <SectionHeader title="Our Values" />
        </Reveal>

        <CardGrid>
          {VALUES.map((val, index) => {
            const Icon = val.icon;
            return (
              <Reveal key={val.title} index={index} className="h-full">
                <Card hover="simple" className="text-left h-full">
                  <div className="w-14 h-14 rounded-full bg-base-secondary flex items-center justify-center mb-7">
                    <Icon className="w-5 h-5 text-[var(--text-primary)]" />
                  </div>
                  <h3 className="text-heading-sm text-[var(--text-primary)] mb-3">
                    {val.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] font-light text-body-md">
                    {val.desc}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </CardGrid>
      </SectionWrapper>

      {/* Our Process (was "Our Practice") */}
      <SectionWrapper className="bg-base-secondary">
        <div className="flex flex-col lg:grid lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16">
          <Reveal index={0} className="lg:col-start-2 lg:row-start-2">
            <h2 className="text-heading-lg text-[var(--text-primary)] mb-8">
              Our Process: You Reach Out. We Handle the Rest.
            </h2>
          </Reveal>

          {/* Image */}
          <Reveal index={1} className="relative aspect-square md:aspect-[5/4] rounded-[var(--radius-card)] overflow-hidden mb-16 lg:mb-0 lg:col-start-1 lg:row-start-1 lg:row-span-4">
            <picture>
              <source media={`(max-width: ${BUSINESS.mobileBreakpoint}px)`} srcSet={mobilePracticeImageSrcSet} />
              <source media={`(min-width: ${BUSINESS.mobileBreakpoint + 1}px)`} srcSet={desktopPracticeImageSrcSet} />
              <img
                {...desktopPracticeImageRest}
                decoding="async"
                className="object-cover"
              />
            </picture>
          </Reveal>

          {/* Content */}
          <Reveal index={2} className="lg:col-start-2 lg:row-start-3">
            <div className="prose prose-stone text-[var(--text-secondary)] font-light text-body-md mb-8 space-y-4">
              <p>
                We make commercial property maintenance simple, transparent and genuinely effortless to manage.
              </p>
              <p>
              <strong className="font-semibold text-[var(--text-primary)]">How It Works:</strong>
              </p>
              <p>
                1. A single call or email to our helpdesk. We log your request, assess the priority, and decide whether it is a scheduled inspection or an urgent breakdown.
              </p>
              <p>
                2. Our network of qualified, vetted tradespeople is dispatched to your site. We keep you updated in real time, no back and forth, no chasing.
              </p>
              <p>
                3. Every job is closed with a service report. Compliance obligations are tracked, recurring issues are flagged, and your asset register stays current.
              </p>
            </div>
            <Link
              href="/contact#quote-form"
              className="block group"
            >
              <Card size="sm" hover="special" className="flex items-center gap-4 cursor-pointer">
                <MessageSquare className="w-6 h-6 text-[var(--color-white)] shrink-0 transition-transform group-hover:scale-110" />
                <div>
                  <h3 className="font-medium text-[var(--text-primary)] mb-1">
                    Request a Free Quote
                  </h3>
                  <p className="text-[var(--text-secondary)] font-light text-body-md">
                    Tell us about your site and requirements. We will get back to you within 24 hours.
                  </p>
                </div>
              </Card>
            </Link>
          </Reveal>
        </div>
      </SectionWrapper>
    </div>
  );
}