import { Phone } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Card, { CardGrid } from '@/components/ui/Cards';
import Button from '@/components/ui/Button';
import Reveal from '@/components/animations/Reveal';
import { BUSINESS } from '@/lib/constants';

/* ---- Steps: universal, same on every page ---- */
const STEPS = [
  { title: 'Contact Us', desc: 'Call us or submit our online form to tell us what problem you’re facing.' },
  { title: 'Approve the Price', desc: 'Our team gives you an upfront quote. We only start if you accept it.' },
  { title: 'Everything Operational Again', desc: 'We complete the work and get everything running properly again.' },
];

/* ---- Process: page heading + 3 step cards + call / quote buttons ---- */
export default function Process({ heading }: { heading: string }) {
  return (
    <SectionWrapper className="bg-base-secondary">
      <Reveal>
        <SectionHeader title={heading} />
      </Reveal>

      <CardGrid>
        {STEPS.map((step, i) => (
          <Reveal key={step.title} index={i} className="h-full">
            <Card hover="3d" className="h-full flex flex-col">
              <span className="text-label-sm font-medium uppercase text-[var(--text-accent)] mb-7">
                Step {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-heading-sm text-[var(--text-primary)] mb-3">{step.title}</h3>
              <p className="text-body-md font-light text-[var(--text-secondary)]">{step.desc}</p>
            </Card>
          </Reveal>
        ))}
      </CardGrid>

      {/* Same pair as the hero: call first, full width on mobile */}
      <div className="flex flex-col sm:flex-row gap-4 mt-14">
        <Button variant="third" href={`tel:${BUSINESS.phoneRaw}`} className="w-full sm:w-auto">
          <Phone aria-hidden="true" className="w-4 h-4" />
          Call {BUSINESS.phone}
        </Button>
        <Button variant="fourth" href="/contact#quote-form" className="w-full sm:w-auto">
          Get a Free Quote
        </Button>
      </div>
    </SectionWrapper>
  );
}
