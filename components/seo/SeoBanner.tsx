import Image from 'next/image';
import { Phone, Star, BadgeCheck, Award, BadgeDollarSign } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Button from '@/components/ui/Button';
import { BUSINESS } from '@/lib/constants';

/* ---- Trust badges: shared defaults, swap by id (licence set per service in content/<service>.ts) ---- */
const BADGES = [
  { id: 'google', label: 'Rated 5 Stars on Google', icon: Star },
  { id: 'licence', label: 'Licensed Technicians', icon: BadgeCheck },
  { id: 'fees', label: 'No Hidden Fees', icon: BadgeDollarSign },
  { id: 'experience', label: '20 Years of Experience', icon: Award },
] as const satisfies readonly { id: string; label: string; icon: LucideIcon }[];

export type BadgeOverrides = Partial<Record<(typeof BADGES)[number]['id'], string>>;

type SeoBannerProps = {
  heading: string;
  tagline: string;
  subheading: string;
  image: string;
  imageAlt: string;
  badges?: BadgeOverrides;
};

/* ---- SeoBanner: SEO page hero. One image: mobile background, desktop side image ---- */
export default function SeoBanner({ heading, tagline, subheading, image, imageAlt, badges }: SeoBannerProps) {
  return (
    <section className="relative overflow-hidden bg-base-secondary py-section-md">
      {/* Mobile only: image behind the hero, fading into the page */}
      <div aria-hidden="true" className="md:hidden">
        <Image
          src={image}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 768px) 0px, 100vw"
          className="object-cover saturate-[0.6]"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(10,10,11,0.8) 0%, rgba(10,10,11,0.9) 50%, var(--bg-secondary) 100%)' }}
        />
      </div>

      <div className="relative section-wrapper grid grid-cols-1 md:grid-cols-[3fr_2fr] lg:grid-cols-[2fr_1fr] gap-12 lg:gap-16 items-stretch">
        {/* Copy: sets the hero height */}
        <div className="flex flex-col justify-center">
          <h1 className="text-heading-2xl font-bold text-[var(--text-primary)] max-w-3xl">
            {heading}
          </h1>
          <p className="text-label-lg uppercase font-semibold text-[var(--text-accent)] mt-5">
            {tagline}
          </p>
          <p className="text-body-xl font-light text-[var(--text-secondary)] max-md:text-[var(--text-primary)] mt-5 max-w-xl">
            {subheading}
          </p>

          {/* Buttons: full width on mobile, call first */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Button variant="third" href={`tel:${BUSINESS.phoneRaw}`} className="w-full sm:w-auto">
              <Phone aria-hidden="true" className="w-4 h-4" />
              Call {BUSINESS.phone}
            </Button>
            <Button variant="fourth" href="/contact#quote-form" className="w-full sm:w-auto">
              Get a Free Quote
            </Button>
          </div>

          {/* Badges: 1 col mobile, 2x2 tablet, one row desktop */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-3 mt-10 max-w-xl lg:max-w-none">
            {BADGES.map(({ id, label, icon: Icon }) => (
              <li key={id} className="bg-base flex items-center gap-3 px-4 py-3 lg:whitespace-nowrap border border-[var(--border)]">
                <Icon aria-hidden="true" className="w-4 h-4 stroke-[1.5] text-[var(--color-accent)] shrink-0" />
                <span className="text-body-md text-[var(--text-primary)]">{badges?.[id] ?? label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop only: side image, stretches to the copy's height */}
        <div className="hidden md:block relative min-h-[420px] overflow-hidden border border-[var(--border)]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            fetchPriority="high"
            sizes="(min-width: 1024px) 35vw, (min-width: 768px) 40vw, 0px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
