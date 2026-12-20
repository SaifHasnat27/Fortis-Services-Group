import React from 'react';

/* ---- Section heading block: eyebrow, title, teal tagline, intro + gap below ---- */

const SIZES = {
  lg: { title: 'text-heading-lg', gap: 'mb-14' },
  md: { title: 'text-heading-md', gap: 'mb-8' },
} as const;

type SectionHeaderProps = {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  tagline?: React.ReactNode;
  intro?: React.ReactNode;
  size?: keyof typeof SIZES;
  as?: 'h1' | 'h2';
  className?: string;
};

export default function SectionHeader({
  title,
  eyebrow,
  tagline,
  intro,
  size = 'lg',
  as: Heading = 'h2',
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`${SIZES[size].gap} text-left ${className}`}>
      {eyebrow && (
        <p className="text-label-sm font-medium uppercase text-[var(--text-muted)] mb-4">
          {eyebrow}
        </p>
      )}
      <Heading className={`${SIZES[size].title} text-[var(--text-primary)]`}>
        {title}
      </Heading>
      {tagline && (
        <p className="text-label-lg font-semibold uppercase text-[var(--text-accent)] mt-5">
          {tagline}
        </p>
      )}
      {intro && (
        <p className="text-body-md font-light text-[var(--text-secondary)] mt-4">
          {intro}
        </p>
      )}
    </div>
  );
}
