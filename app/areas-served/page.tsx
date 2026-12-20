import Reveal from '@/components/animations/Reveal';
import { CheckCircle2 } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import QuickContact from '@/components/contact/QuickContact';
import Button from '@/components/ui/Button';
import Card, { CardGrid } from '@/components/ui/Cards';
import PageBanner from '@/components/banners/PageBanner';
import { PAGE_BANNERS } from '@/lib/pageBannerData';
import { buildMetadata } from '@/lib/seo';
import PageSchema from '@/components/seo/PageSchema';

export const metadata = buildMetadata('areasServed');

const REGIONS = [
  {
    name: "Sydney",
    suburbs: ["Eastern Suburbs", "Northern Beaches", "North Shore", "Inner West", "Western Sydney", "South Sydney"],
  },
  {
    name: "Wollongong",
    suburbs: ["Wollongong CBD", "Port Kembla", "Unanderra", "Fairy Meadow", "Coniston", "Albion Park Rail"],
  },
  {
    name: "Central Coast",
    suburbs: ["Gosford", "West Gosford", "Somersby", "Tuggerah", "Warnervale", "Erina"],
  },
  {
    name: "Blue Mountains",
    suburbs: ["Katoomba", "Springwood", "Leura", "Wentworth Falls", "Lawson", "Glenbrook"],
  },
  {
    name: "Southern Highlands",
    suburbs: ["Moss Vale", "Bowral", "Mittagong", "Braemar", "Bundanoon", "Berrima"],
  },
  {
    name: "Hawkesbury",
    suburbs: ["Richmond", "Windsor", "South Windsor", "North Richmond", "Mulgrave", "Pitt Town"],
  },
];

export default function AreasServedPage() {
  return (
    <div className="w-full bg-base-secondary min-h-screen pb-section-md">
      <PageSchema page="areasServed" />
      <PageBanner {...PAGE_BANNERS.areasServed} />

      {/* Regions Grid */}
      <SectionWrapper>
        <Reveal>
          <SectionHeader
            title="Where We Operate"
            intro="From the regions and suburbs below to the areas surrounding them, our helpdesk, technicians and trade partners have you covered."
          />
        </Reveal>

        <CardGrid className="mb-12">
          {REGIONS.map((region, index) => (
            <Reveal key={region.name} index={index} className="h-full">
              <Card hover="3d" className="text-left h-full">
                <h3 className="text-heading-sm text-[var(--text-primary)] mb-5">
                  {region.name}
                </h3>
                <ul className="space-y-2">
                  {region.suburbs.map((suburb) => (
                    <li key={suburb} className="flex items-center gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[var(--color-accent)] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--text-secondary)] font-light text-body-md">
                        {suburb}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </CardGrid>

        <Reveal>
          <Button variant="primary" href="/contact#quote-form">Get a Free Quote</Button>
        </Reveal>
      </SectionWrapper>

      {/* Not Listed CTA + Quick Contact */}
      <SectionWrapper>
        <Reveal>
          <SectionHeader
            title="Don't See Your Suburb?"
            intro="Our service network covers all areas across Sydney, Wollongong, Central Coast and surrounding regions. If your location isn't listed above, get in touch, chances are we've already got you covered."
          />
        </Reveal>
        <QuickContact />
      </SectionWrapper>
    </div>
  );
}
