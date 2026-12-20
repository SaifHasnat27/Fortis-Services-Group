import { Phone } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import Card from '@/components/ui/Cards';
import Button from '@/components/ui/Button';
import Reveal from '@/components/animations/Reveal';
import { BUSINESS } from '@/lib/constants';

/* ---- Cta: centred call card. Heading + subheading come from the page ---- */
export default function Cta({ heading, subheading }: { heading: string; subheading: string }) {
  return (
    <SectionWrapper className="bg-base-secondary">
      <Reveal>
        <Card size="lg" hover="simple" className="flex flex-col items-center text-center">
          <h2 className="text-heading-lg text-[var(--text-primary)] max-w-3xl">{heading}</h2>
          <p className="text-label-lg font-semibold uppercase text-[var(--text-accent)] mt-5">24/7 Emergency Repairs Available</p>
          <p className="text-body-lg font-light text-[var(--text-secondary)] mt-5 max-w-2xl">
            {subheading}
          </p>
          <Button variant="third" size="lg" href={`tel:${BUSINESS.phoneRaw}`} className="w-full sm:w-auto mt-10">
            <Phone aria-hidden="true" className="w-4 h-4" />
            Call {BUSINESS.phone}
          </Button>
        </Card>
      </Reveal>
    </SectionWrapper>
  );
}
