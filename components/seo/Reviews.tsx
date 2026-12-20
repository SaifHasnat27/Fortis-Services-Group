"use client";

import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { motion, animate, useInView, useMotionValue, useReducedMotion, type PanInfo } from 'framer-motion';
import { Phone, Star } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Cards';
import Button from '@/components/ui/Button';
import GoogleIcon from '@/components/ui/GoogleIcon';
import Reveal from '@/components/animations/Reveal';
import { BUSINESS } from '@/lib/constants';
import { GOOGLE_REVIEWS as REVIEWS } from '@/lib/googleReviews';

/* ---- Google's own colours: star yellow + avatar initials ---- */
const GOOGLE_STAR = 'text-[#FBBC05]';
const AVATAR_COLOURS = ['#1A73E8', '#188038', '#E37400', '#D93025', '#A142F4', '#129EAF'];
// Colour picked from the name, so each reviewer keeps theirs whatever the list order
const avatarColour = (name: string) =>
  AVATAR_COLOURS[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % AVATAR_COLOURS.length];

/* ---- Slider: reviews tripled so it loops forever, one card per step ---- */
const N = REVIEWS.length;
const SLIDES = [...REVIEWS, ...REVIEWS, ...REVIEWS];
const AUTOPLAY_MS = 4500;
const SLIDE_S = 0.6;
const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];
const wrap = (i: number) => ((((i - N) % N) + N) % N) + N;
// Touch release: spring that starts at the finger's speed, no bounce
const SPRING = { type: 'spring', stiffness: 400, damping: 40 } as const;
const FLICK_PX = 25;
const FLICK_SPEED = 400;
const DRAG_RATIO = 0.3;

export default function Reviews() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef(0);
  const indexRef = useRef(N);
  const [index, setIndex] = useState(N);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [held, setHeld] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(regionRef);

  // Move by delta cards. First jumps unseen into the middle copy, so the loop never runs out
  const goTo = useCallback((delta: number, velocity?: number) => {
    const step = stepRef.current;
    const from = wrap(indexRef.current);
    x.stop();
    x.set(x.get() + (indexRef.current - from) * step);
    const target = from + delta;
    indexRef.current = target;
    setIndex(target);
    if (reduce) x.set(-target * step);
    else if (velocity !== undefined) animate(x, -target * step, { ...SPRING, velocity });
    else animate(x, -target * step, { duration: SLIDE_S, ease: EASE });
  }, [x, reduce]);

  // One step = card width + gap. Re-measured on resize (1 card mobile, 2 desktop)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      const [a, b] = Array.from(track.children) as HTMLElement[];
      stepRef.current = b.offsetLeft - a.offsetLeft;
      x.set(-indexRef.current * stepRef.current);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [x]);

  // Autoplay. Restarts on every move, stops off screen, on hover, drag, tap or reduced motion
  useEffect(() => {
    if (!inView || hovered || dragging || held || reduce) return;
    const timer = setTimeout(() => goTo(1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [index, inView, hovered, dragging, held, reduce, goTo]);

  // Tap pause: a tap anywhere outside the cards resumes
  useEffect(() => {
    if (!held) return;
    const resume = (e: PointerEvent) => {
      if (!(e.target as Element).closest('[data-card]')) setHeld(false);
    };
    document.addEventListener('pointerdown', resume);
    return () => document.removeEventListener('pointerdown', resume);
  }, [held]);

  // Drag start: count from the card actually in view (a slide may have been cut short)
  const onDragStart = () => {
    setDragging(true);
    setHeld(false);
    indexRef.current = Math.round(-x.get() / stepRef.current);
  };

  // Drag end, native phone paging rule: quick flick (25px at 400px/s) or slow drag past 30% of a card. Touch keeps the finger's speed
  const onDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, { offset, velocity }: PanInfo) => {
    setDragging(false);
    const speed = (e as PointerEvent).pointerType === 'mouse' ? undefined : velocity.x;
    const flick = Math.abs(offset.x) >= FLICK_PX && Math.abs(velocity.x) >= FLICK_SPEED;
    if (flick) goTo(velocity.x < 0 ? 1 : -1, speed);
    else if (Math.abs(offset.x) > stepRef.current * DRAG_RATIO) goTo(offset.x < 0 ? 1 : -1, speed);
    else goTo(0, speed);
  };

  // Tap (touch): only a tap on a card toggles the pause, gaps are ignored
  const onTap = (e: MouseEvent | TouchEvent | PointerEvent) => {
    if ((e as PointerEvent).pointerType === 'mouse') return;
    if ((e.target as Element).closest('[data-card]')) setHeld((h) => !h);
  };

  const active = index % N;

  return (
    <SectionWrapper className="bg-base-secondary overflow-hidden">
      <Reveal>
        <SectionHeader
          title={
            <>
              Rated 5 Stars on Google{' '}
              <span role="img" aria-label="5 out of 5 stars" className={`whitespace-nowrap ${GOOGLE_STAR}`}>★★★★★</span>
            </>
          }
        />
      </Reveal>

      <Reveal>
        {/* Hover pauses (mouse), tap toggles pause (touch). py-1 leaves room for the card hover lift */}
        <div
          ref={regionRef}
          className="overflow-hidden py-1"
          role="region"
          aria-roledescription="carousel"
          aria-label="Google reviews"
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(true); }}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHovered(false); }}
        >
          <motion.div
            ref={trackRef}
            className="flex gap-grid cursor-grab active:cursor-grabbing will-change-transform"
            style={{ x }}
            drag="x"
            dragDirectionLock
            dragMomentum={false}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onTap={onTap}
          >
            {SLIDES.map((r, i) => (
              <div
                key={`${i}-${r.name}`}
                aria-hidden={i < N || i >= 2 * N}
                className="shrink-0 basis-full md:basis-[calc((100%-var(--spacing-grid))/2)]"
              >
                <ReviewCard name={r.name} review={r.review} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Dots */}
        <div className="flex justify-center items-center gap-3 mt-8" role="tablist" aria-label="Review navigation">
          {REVIEWS.map((r, i) => (
            <button
              key={r.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show review from ${r.name}`}
              onClick={() => { if (i !== active) goTo(i - active); }}
              className={`h-1 rounded-full transition-[width,background-color] duration-500 cursor-pointer ${
                i === active
                  ? 'w-10 bg-[var(--text-primary)]'
                  : 'w-3 bg-[var(--text-muted)] hover:w-5 hover:bg-[var(--text-secondary)]'
              }`}
            />
          ))}
        </div>

        {/* All reviews + call */}
        <div className="flex flex-col sm:flex-row gap-4 mt-12">
          <Button variant="fourth" href={BUSINESS.googleReviewsAll} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            Read All Reviews
          </Button>
          <Button variant="third" href={`tel:${BUSINESS.phoneRaw}`} className="w-full sm:w-auto">
            <Phone aria-hidden="true" className="w-4 h-4" />
            Call {BUSINESS.phone}
          </Button>
        </div>
      </Reveal>
    </SectionWrapper>
  );
}

/* ---- Review card: initial, name, Google G, stars, review. memo: not redrawn on slide ---- */
const ReviewCard = memo(function ReviewCard({ name, review }: { name: string; review: string }) {
  return (
    <Card data-card size="md" hover="simple" className="h-full select-none">
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-body-lg font-medium text-[var(--color-white)]"
          style={{ backgroundColor: avatarColour(name) }}
        >
          {name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-body-md font-medium text-[var(--text-primary)] truncate">{name}</p>
          <p className="text-body-sm text-[var(--text-muted)]">Reviewed on Google</p>
        </div>
        <GoogleIcon className="w-7 h-7 shrink-0" />
      </div>

      <div role="img" aria-label="5 out of 5 stars" className={`flex gap-1 mt-6 ${GOOGLE_STAR}`}>
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} aria-hidden="true" className="w-5 h-5 fill-current" />
        ))}
      </div>

      <p className="text-body-md text-[var(--text-secondary)] mt-4">{review}</p>
    </Card>
  );
});
