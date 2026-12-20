"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Cards";
import Reveal from "@/components/animations/Reveal";

export interface Testimonial {
  name: string;
  review: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "David",
    review: "We run a decent sized warehouse out near Penrith and used to have three different contractors for electrical, plumbing and general maintenance. Fortis took over everything. One phone call when something breaks and they just handle it. Saved me a lot of headaches and the response time is genuinely fast.",
  },
  {
    name: "Michelle",
    review: "Working in aged care compliance is a nightmare if you let things slip. Fortis keeps on top of all our mandatory inspections smoke alarms electrical testing fire equipment the whole lot. I get a proper report every time and when auditors come around Ive got everything I need. Worth every dollar.",
  },
  {
    name: "Tony",
    review: "Got a few hospitality venues in the CBD and the inner west. Kitchen equipment breaks down at the worst times obviously. Fortis has been solid for us. Refrigeration goes down we call them and theyve got someone out usually within a couple hours. Their proactive maintenance has actually stopped a few breakdowns before they happened which never used to happen with our old guys.",
  },
  {
    name: "Sarah",
    review: "We manage a high rise office tower in North Sydney. Having one company handle the reactive repairs and the scheduled compliance checks has made my job so much easier. The helpdesk actually answers the phone and follows up. They even flagged a recurring electrical issue we didnt know we had and sorted it properly.",
  },
  {
    name: "James",
    review: "Manufacturing plant with old infrastructure is a headache. We needed someone who could do everything from electrical switchboard upgrades to urgent plumbing fixes to hvac servicing. Fortis came in gave us a tailored plan and the team they send actually know what theyre doing. Downtime has dropped noticeably since we switched.",
  },
  {
    name: "Emma",
    review: "Had a leaking cool room at our restaurant on a Friday night. Called Fortis they had a refrigeration tech out within two hours. Saved our weekend stock. Been using them for all our maintenance ever since. Reliable fair priced and they actually communicate when someone is on the way.",
  },
  {
    name: "Peter",
    review: "What I like most is the reporting. Every job no matter how small comes with a service report. For a facilities manager that kind of documentation is gold. Theyve also helped us get on top of our asset register which was a complete mess before. Top blokes to deal with.",
  },
];


/* ---- Review swap: CSS fade out, swap at halfway, fade in ---- */
const SWAP_MS = 300;
const AUTOPLAY_MS = 4500;
const TEXT_OUT = 'opacity-0 -translate-y-3 ease-[cubic-bezier(0.55,0.085,0.68,0.53)]';
const TEXT_IN = 'opacity-100 translate-y-0 ease-[cubic-bezier(0.215,0.61,0.355,1)]';

export default function TestimonialsCarousel({ className = 'bg-base-secondary', cardClassName = 'bg-base' }: { className?: string; cardClassName?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const indexRef = useRef(currentIndex);
  const swapTimerRef = useRef<NodeJS.Timeout | null>(null);

  indexRef.current = currentIndex;

  // Fade out, swap review at the halfway point, fade back in
  const transitionTo = useCallback((nextIndex: number) => {
    if (nextIndex === indexRef.current) return;
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
    setVisible(false);
    swapTimerRef.current = setTimeout(() => {
      setCurrentIndex(nextIndex);
      setVisible(true);
    }, SWAP_MS);
  }, []);

  // Autoplay: restarts whenever the review changes
  useEffect(() => {
    const timer = setTimeout(() => transitionTo((currentIndex + 1) % testimonials.length), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [currentIndex, transitionTo]);

  useEffect(() => () => {
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
  }, []);

  const t = testimonials[currentIndex];

  return (
    <section
      className={`py-section-md ${className} overflow-hidden`}
      aria-label="Client testimonials"
    >
      <div className="section-wrapper max-w-4xl mx-auto">
        <Reveal>
          <SectionHeader title="Client Reviews" />
        </Reveal>

        <Reveal>
          <Card size="lg" hover="simple" className={cardClassName}>
            <div
              className={`flex flex-col items-center text-center transition-[opacity,translate] duration-300 motion-reduce:transition-none ${visible ? TEXT_IN : TEXT_OUT}`}
              aria-live="polite"
              aria-atomic="true"
            >
              {/* Row 1 — fixed height stars */}
              <div className="h-16 md:h-20 flex items-start justify-center shrink-0">
                <span
                  className="text-3xl tracking-[0.2em] text-[var(--text-primary)]"
                  aria-label="5 stars"
                >
                  ★★★★★
                </span>
              </div>

              {/* Row 2 — height locked to tallest review via stacked invisible spacers */}
              <div className="relative w-full">
                {/* All reviews in one grid cell → container height = tallest review */}
                <div aria-hidden="true" className="grid">
                  {testimonials.map((testimonial) => (
                    <p
                      key={testimonial.name}
                      className="col-start-1 row-start-1 invisible w-full text-heading-sm italic font-light text-center"
                    >
                      {testimonial.review}
                    </p>
                  ))}
                </div>

                {/* Active review centred over spacers */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="w-full text-heading-sm text-[var(--text-primary)] italic font-light text-center">
                    {t.review}
                  </p>
                </div>
              </div>
            </div>

            {/* Name — fixed position below the box */}
            <div className="flex flex-col items-center gap-2 mt-6">
              <span className="text-label-lg font-medium uppercase text-[var(--text-primary)]">
                {t.name}
              </span>
            </div>

            <div
              className="flex justify-center items-center gap-3 mt-12"
              role="tablist"
              aria-label="Testimonial navigation"
            >
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === currentIndex}
                  onClick={() => transitionTo(i)}
                  className={`
                    h-1 rounded-full transition-all duration-500
                    ${i === currentIndex
                      ? "bg-[var(--text-primary)] w-10"
                      : "bg-[var(--text-muted)] w-3 hover:w-5 hover:bg-[var(--text-secondary)]"
                    }
                  `}
                  aria-label={`View testimonial from ${testimonials[i].name}`}
                />
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
