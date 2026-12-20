import React from 'react';
import { Phone } from 'lucide-react';
import Button from '@/components/ui/Button';
import HeroSlider from '@/components/banners/HeroSlider';
import { BUSINESS } from '@/lib/constants';

export default function HeroBanner() {
  return (
    <>
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .hero-headline, .hero-subtitle, .hero-ctas {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
        .hero-headline {
          opacity: 0;
          transform: translateY(24px);
          animation: fadeUp 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        .hero-subtitle {
          opacity: 0;
          transform: translateY(16px);
          animation: fadeUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          animation-delay: 0.2s;
        }
        .hero-ctas {
          opacity: 0;
          transform: translateY(8px);
          animation: fadeUp 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          animation-delay: 0.35s;
        }
        @keyframes fadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        /* Diagonal shadow – light from top‑right, shadow bottom‑left */
        .hero-headline, .hero-subtitle {
          text-shadow: -2px 2px 4px rgba(0, 0, 0, 0.6);
        }
      `}</style>

      <section className="relative w-full grid grid-cols-1 grid-rows-1 overflow-hidden">
        <div className="col-start-1 row-start-1 relative w-full aspect-[2/3] md:aspect-[5/2] self-stretch overflow-hidden">
          <HeroSlider />
        </div>
        <div className="col-start-1 row-start-1 z-20 flex items-center py-10 md:py-0">
          <div className="section-wrapper w-full px-5 md:px-10">
            <div className="w-full text-left">
                <h1 className="hero-headline font-bold text-heading-xl text-white max-w-5xl">
                  Refrigeration Repairs & Property Maintenance in Sydney & Surrounds
                </h1>
                <p className="hero-subtitle text-body-xl text-white max-w-3xl mt-5">
                  One point of contact for commercial property maintenance.<br />
                  From refrigeration repairs to electrical services, we coordinate all your trades and mandatory inspections so you can focus on your business.
                </p>
                <div className="hero-ctas flex flex-col sm:flex-row items-start gap-4 mt-8">
                  <Button variant="primary" size="md" href={`tel:${BUSINESS.phoneRaw}`}>
                    <Phone aria-hidden="true" className="w-4 h-4" />
                    {/* Mobile: "Call Us Now" (tap to call). Desktop: show the number itself. */}
                    <span className="md:hidden">Call Us Now</span>
                    <span className="hidden md:inline">{BUSINESS.phone}</span>
                  </Button>
                  <Button variant="primary" size="md" href="/contact#quote-form">
                    Get a Free Quote
                  </Button>
                </div>
              </div>
            </div>
          </div>
      </section>
    </>
  );
}