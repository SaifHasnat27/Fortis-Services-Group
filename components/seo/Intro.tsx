import { CheckCircle2 } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Cards';
import Button from '@/components/ui/Button';
import Reveal from '@/components/animations/Reveal';
import TextWithLinks from '@/components/ui/TextWithLinks';
import RelatedServices, { getRelated } from '@/components/seo/RelatedServices';

type IntroProps = {
  heading: string;
  text: string[];
  listTitle?: string;
  list?: string[];
  current?: string;
};

/* ---- Intro: heading + paragraphs, optional right card (list + related services) ---- */
export default function Intro({ heading, text, listTitle, list, current }: IntroProps) {
  const hasList = !!list?.length;
  const hasRelated = !!current && getRelated(current).length > 0;
  const hasCard = hasList || hasRelated;

  return (
    <SectionWrapper className="bg-base-secondary">
      <div className={`grid grid-cols-1 gap-12 lg:gap-16 ${hasCard ? 'lg:grid-cols-[3fr_2fr]' : ''}`}>
        <Reveal>
          <SectionHeader title={heading} />
          <div className="flex flex-col gap-6">
            {text.map((p, i) => (
              <p key={i} className="text-body-lg font-light text-[var(--text-secondary)]"><TextWithLinks text={p} /></p>
            ))}
          </div>
          <Button variant="fourth" href="/contact#quote-form" className="w-full sm:w-auto mt-10">
            Get a Free Quote
          </Button>
        </Reveal>

        {hasCard && (
          <Reveal index={1}>
            <Card size="lg" className="flex flex-col gap-10">
              {hasList && (
                <div>
                  {listTitle && <h3 className="text-label-sm font-medium uppercase text-[var(--text-primary)] mb-4">{listTitle}</h3>}
                  <ul className="space-y-3">
                    {list.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                        <span className="text-body-md text-[var(--text-secondary)]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {current && <RelatedServices current={current} />}
            </Card>
          </Reveal>
        )}
      </div>
    </SectionWrapper>
  );
}
