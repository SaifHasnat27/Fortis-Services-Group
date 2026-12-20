import Button from '@/components/ui/Button';
import ScrollParallax from '@/components/animations/ScrollParallax';
import Card from '@/components/ui/Cards';
import Reveal from '@/components/animations/Reveal';

export default function HomeSpecialty() {
  return (
    <ScrollParallax
      src="/images/specialty-desktop.webp"
      mobileSrc="/images/specialty-mobile.webp"
      alt="Fortis Services Group commercial asset compliance and maintenance management"
      overlayOpacity={0}
      className="specialty-section min-h-[70vh] py-section-md flex items-center"
    >
      <div className="section-wrapper relative z-10 w-full">
        {/* Reveal inside the card only: a transform above ScrollParallax breaks the fixed photo */}
        <Card hover="3d" className="max-w-xl text-left backdrop-blur-sm">
          <Reveal index={0}>
            <h2 className="text-heading-md mb-4 text-text-primary">
              Simplify Asset Compliance & Maintenance
            </h2>
          </Reveal>
          <Reveal index={1}>
            <p className="text-text-secondary text-body-lg font-light mb-8">
              We keep your business compliant and operational. From mandatory inspections and certifications to proactive maintenance that prevents costly downtime, our team has you covered.
            </p>
          </Reveal>
          <Reveal index={2}>
            <Button variant="primary" href="/services">View Our Services</Button>
          </Reveal>
        </Card>
      </div>
    </ScrollParallax>
  );
}
