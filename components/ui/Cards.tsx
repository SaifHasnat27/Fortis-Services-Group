import React from 'react';

/* ---- Card: box, padding size, hover style ---- */

const BASE =
  'bg-base border-[length:var(--border-width)] border-[color:var(--border)] rounded-[var(--radius-card)]';

const SIZES = {
  none: '',
  sm: 'p-6',
  md: 'p-8',
  lg: 'p-8 md:p-12',
} as const;

const HOVERS = {
  none: '',
  simple:
    '[transition:translate_var(--transition-base),border-color_var(--transition-base)] [@media(hover:hover)]:will-change-[translate] ' +
    'hover:border-[color:var(--border-dark)] motion-safe:hover:-translate-y-0.75',
  special:
    '[transition:border-color_var(--transition-base)] hover:border-[color:var(--color-white)]',
  '3d':
    '[transition:translate_var(--transition-bounce),scale_var(--transition-bounce)] [@media(hover:hover)]:will-change-[translate,scale] ' +
    'motion-safe:hover:-translate-y-3 motion-safe:hover:scale-103 ' +
    '[&_.icon-wrapper]:[transition:scale_var(--transition-bounce)] motion-safe:hover:[&_.icon-wrapper]:scale-112',
} as const;

type CardProps = React.ComponentProps<'div'> & {
  size?: keyof typeof SIZES;
  hover?: keyof typeof HOVERS;
};

/* ---- CardGrid: holds cards, shared gap from globals.css ---- */

const COLS = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
} as const;

type CardGridProps = React.ComponentProps<'div'> & {
  cols?: keyof typeof COLS;
};

export function CardGrid({ cols = 3, className = '', children, ...props }: CardGridProps) {
  return (
    <div className={`grid gap-grid ${COLS[cols]} ${className}`} {...props}>
      {children}
    </div>
  );
}

export default function Card({ size = 'md', hover = 'none', className = '', children, ...props }: CardProps) {
  return (
    <div className={`${BASE} ${SIZES[size]} ${HOVERS[hover]} ${className}`} {...props}>
      {children}
    </div>
  );
}
