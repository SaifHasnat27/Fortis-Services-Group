import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Reveal from '@/components/animations/Reveal';
import TextWithLinks from '@/components/ui/TextWithLinks';

export type SeoBlock = { title?: string; text: string[] };

/* ---- SeoSnippet: long-form text, one flat column. Subheading optional, paragraphs only ---- */
export default function SeoSnippet({ heading, blocks }: { heading: string; blocks: SeoBlock[] }) {
  return (
    <SectionWrapper className="bg-base-secondary">
      <Reveal>
        <SectionHeader title={heading} />
        <div className="flex flex-col gap-10">
          {blocks.map((b, i) => (
            <div key={i} className="flex flex-col gap-4">
              {b.title && <h3 className="text-heading-sm text-[var(--text-primary)]">{b.title}</h3>}
              {b.text.map((p, j) => (
                <p key={j} className="text-body-md font-light text-[var(--text-secondary)]"><TextWithLinks text={p} /></p>
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </SectionWrapper>
  );
}
