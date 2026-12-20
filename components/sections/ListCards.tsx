import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Card, { CardGrid } from '@/components/ui/Cards';
import Reveal from '@/components/animations/Reveal';
import type { LucideIcon } from 'lucide-react';

/* ---- ListCards: section of icon + title + detail rows ---- */

export type ListCardItem = {
  id: number;
  title: string;
  detail: string;
  icon: LucideIcon;
};

type ListCardsProps = {
  title: string;
  tagline?: string;
  items: ListCardItem[];
};

export default function ListCards({ title, tagline, items }: ListCardsProps) {
  return (
    <SectionWrapper className="bg-base-secondary">

      {/* Header */}
      <Reveal>
        <SectionHeader title={title} tagline={tagline} />
      </Reveal>

      {/* Rows, each with its own scroll reveal */}
      <CardGrid cols={1}>
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.id} index={index}>
              <Card size="none" hover="simple" className="group grid grid-cols-1 md:grid-cols-[1fr_1.7fr] overflow-hidden">
                {/* Title zone */}
                <div className="bg-base flex items-center gap-4 px-7 py-4 pb-2 md:py-7">
                  <Icon
                    aria-hidden="true"
                    className="w-6 h-6 stroke-[1.5] text-[var(--color-accent)] shrink-0 transition-transform duration-[var(--transition-base)] group-hover:scale-110 origin-left"
                  />
                  <h3 className="text-heading-xs font-medium text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                </div>

                {/* Detail zone */}
                <div className="bg-base flex items-center px-7 pt-2 pb-5 md:py-7">
                  <p className="text-[var(--text-secondary)] font-light text-body-md">
                    {item.detail}
                  </p>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </CardGrid>

    </SectionWrapper>
  );
}
