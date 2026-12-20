"use client";

/* ---- Sectors: 2 at a time, loops all 6 forever. No dots, no pause ---- */

import { useEffect, useRef, useState } from "react";
import { UtensilsCrossed, Beer, ShoppingCart, HeartPulse, Factory, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { H2_LP, H3_ROW_LP, ICON_LP, ACCENT_LINE_LP } from "@/components/googleAds/ui/styles";

const SECTORS: { name: string; icon: LucideIcon }[] = [
  { name: "Restaurants & Cafes", icon: UtensilsCrossed },
  { name: "Pubs, Bars & Clubs", icon: Beer },
  { name: "Supermarkets & Grocers", icon: ShoppingCart },
  { name: "Aged Care", icon: HeartPulse },
  { name: "Manufacturing & Warehousing", icon: Factory },
  { name: "High Rise Offices", icon: Building2 },
];

const PER_VIEW = 2;
const GROUPS = Math.ceil(SECTORS.length / PER_VIEW);
const FIRST_MS = 1800; // first swap starts this long after load
const INTERVAL_MS = 3000; // then one swap starts every 3s

// Content swap: CSS fade out, swap at halfway, fade in
const SWAP_MS = 300;
const SWAP_OUT = "opacity-0 -translate-y-3 ease-[cubic-bezier(0.55,0.085,0.68,0.53)]";
const SWAP_IN = "opacity-100 translate-y-0 ease-[cubic-bezier(0.215,0.61,0.355,1)]";

export default function WhoWeWorkWithLp() {
  const [group, setGroup] = useState(0);
  const [shown, setShown] = useState(true);
  const swapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRef = useRef(true);

  // Card content fades out, next pair swaps in at the halfway point, fades back in. Boxes stay still
  useEffect(() => {
    // Timer restarts at the swap's halfway point, so subtract SWAP_MS to keep starts INTERVAL_MS apart
    const delay = firstRef.current ? FIRST_MS : INTERVAL_MS - SWAP_MS;
    const timer = setTimeout(() => {
      firstRef.current = false;
      setShown(false);
      swapTimerRef.current = setTimeout(() => {
        setGroup((g) => (g + 1) % GROUPS);
        setShown(true);
      }, SWAP_MS);
    }, delay);
    return () => clearTimeout(timer);
  }, [group]);

  useEffect(() => () => {
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
  }, []);

  const visible = SECTORS.slice(group * PER_VIEW, group * PER_VIEW + PER_VIEW);

  return (
    <SectionWrapper className="bg-base-secondary">
      <div className="mb-14">
        <h2 className={H2_LP}>Commercial Refrigeration Specialists</h2>
        <p className={`${ACCENT_LINE_LP} mt-5`}>Any Industry, Any Size</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5" aria-live="polite">
        {visible.map(({ name, icon: Icon }, slot) => (
          <div
            key={slot}
            className="bg-base p-5 md:p-7 border-[length:var(--border-width)] border-[color:var(--border)]"
          >
            {/* Height lock: all sectors stacked invisibly so the card never resizes */}
            <div className="grid items-center">
              {SECTORS.map((s) => (
                <div key={s.name} aria-hidden="true" className="col-start-1 row-start-1 invisible flex items-center gap-4">
                  <s.icon className={`${ICON_LP} shrink-0`} />
                  <span className={H3_ROW_LP}>{s.name}</span>
                </div>
              ))}
              <div
                data-swap
                className={`col-start-1 row-start-1 flex items-center gap-4 transition-[opacity,translate] duration-300 motion-reduce:transition-none ${shown ? SWAP_IN : SWAP_OUT}`}
              >
                <Icon aria-hidden="true" className={`${ICON_LP} shrink-0`} />
                <h3 className={H3_ROW_LP}>{name}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
