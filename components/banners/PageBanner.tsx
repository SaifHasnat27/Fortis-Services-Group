import React from 'react';
import { getImageProps } from 'next/image';
import { BUSINESS } from '@/lib/constants';

// .98 covers fractional widths (e.g. 1023.5px) so one image always matches; md here = 1024px
const MOBILE_BANNER_MAX_WIDTH = BUSINESS.mobileBreakpoint + 0.98;

interface PageBannerProps {
  heading: string;
  subheading: string;
  desktopSrc: string;
  mobileSrc: string;
  imageAlt: string;
}

export default function PageBanner({
  heading,
  subheading,
  desktopSrc,
  mobileSrc,
  imageAlt,
}: PageBannerProps) {
  const commonHeroProps = {
    alt: imageAlt,
    fill: true,
    sizes: "100vw",
    priority: true,
  };

  const {
    props: { srcSet: mobileHeroSrcSet },
  } = getImageProps({ ...commonHeroProps, src: mobileSrc });

  const { props: desktopHeroProps } = getImageProps({
    ...commonHeroProps,
    src: desktopSrc,
  });

  return (
    <>
      <style>{`
        .hero-headline span {
          display: inline-block;
          opacity: 0;
          transform: translateY(24px);
          animation: fadeUpHeading 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        @keyframes fadeUpHeading {
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-subtitle {
          opacity: 0;
          transform: translateY(12px);
          animation: fadeUpSubtitle 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          animation-delay: 0.3s;
        }
        @keyframes fadeUpSubtitle {
          to { opacity: 1; transform: translateY(0); }
        }

        .hero-headline,
        .hero-subtitle {
          -webkit-text-stroke: 0.9px rgba(0,0,0,0.30);
          paint-order: stroke fill;
          color: #fff;
          text-shadow:
            0 0 3px rgba(0,0,0,0.09),
            0 0 6px rgba(0,0,0,0.06);
        }
      `}</style>

      <section className="relative w-full md:aspect-[3/1] overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* <picture>: each device downloads only its own crop. The <img> is the desktop image */}
          <picture>
            <source
              media={`(max-width: ${MOBILE_BANNER_MAX_WIDTH}px)`}
              srcSet={mobileHeroSrcSet}
            />
            <img
              {...desktopHeroProps}
              alt={imageAlt}
              decoding="sync"
              fetchPriority="high"
              className="object-cover object-top"
            />
          </picture>
          <div className="absolute inset-0 bg-black/15 z-10" />
        </div>

        {/* Mobile: text sets the height. md+: text sits over the 3/1 image */}
        <div className="relative z-20 flex items-center min-h-[28rem] py-16 md:absolute md:inset-0 md:min-h-0 md:py-0">
          <div className="section-wrapper relative w-full">
            <div className="w-full text-white text-left">
              <h1 className="hero-headline mb-8 text-heading-xl">
                <span className="inline-block">{heading}</span>
              </h1>
              <p className="hero-subtitle text-body-xl font-light mb-10 max-w-3xl text-white/90">
                {subheading}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
