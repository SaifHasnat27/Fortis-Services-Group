import React from 'react';

/* Section spacing sizes. Values live in globals.css (SPACING TOKENS). */
const SIZES = {
  sm: 'py-section-sm',
  md: 'py-section-md',
  lg: 'py-section-lg',
} as const;

type SectionWrapperProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  size?: keyof typeof SIZES;
  noPadding?: boolean;
};

export default function SectionWrapper({
  children,
  className = '',
  id,
  size = 'md',
  noPadding = false
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`${noPadding ? '' : SIZES[size]} ${className}`}
    >
      <div className="section-wrapper">
        {children}
      </div>
    </section>
  );
}
