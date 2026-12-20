"use client";

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { MapPin } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import ContactForm from '@/components/forms/ContactForm';
import OpeningHours from '@/components/contact/OpeningHours';
import Card from '@/components/ui/Cards';
import { BUSINESS } from '@/lib/constants';

/* ---- Form + info entrance: CSS motion, useInView flips it. Mobile per card, desktop shared ---- */
const ENTER_BASE =
  'transition-[opacity,translate,transform] duration-800 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] motion-reduce:transition-none lg:translate-y-0';
const ENTER_FORM = 'lg:duration-900 lg:ease-[cubic-bezier(0.215,0.61,0.355,1)]';
const ENTER_INFO = 'lg:duration-750 lg:ease-[cubic-bezier(0.34,1.3,0.64,1)]';

const enter = (mobileIn: boolean, desktopIn: boolean, desktopFrom: string) =>
  `${mobileIn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ` +
  `${desktopIn ? 'lg:opacity-100 lg:translate-x-0 lg:rotate-y-0' : `lg:opacity-0 ${desktopFrom}`}`;

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const hoursRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);

  const sectionIn = useInView(sectionRef, { once: true, margin: '0px 0px -20% 0px' });
  const formIn = useInView(formRef, { once: true, margin: '0px 0px -15% 0px' });
  const hoursIn = useInView(hoursRef, { once: true, margin: '0px 0px -15% 0px' });
  const areaIn = useInView(areaRef, { once: true, margin: '0px 0px -15% 0px' });

  return (
    <SectionWrapper>
      <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form Card: keep id + form-card (jump links, GTM) */}
        <div
          ref={formRef}
          className={`lg:col-span-8 ${ENTER_BASE} ${ENTER_FORM} ${enter(formIn, sectionIn, 'lg:-translate-x-15')}`}
        >
          <Card
            id="quote-form"
            size="lg"
            hover="simple"
            className="form-card scroll-mt-[calc(var(--nav-height)+1.5rem)]"
          >
            <SectionHeader size="md" eyebrow="We’re Here to Help." title="Get a Free Quote" />
            <ContactForm />
          </Card>
        </div>

        {/* Info Side */}
        <div className="lg:col-span-4 flex flex-col gap-grid">
          <div
            ref={hoursRef}
            className={`${ENTER_BASE} ${ENTER_INFO} lg:delay-600 ${enter(hoursIn, sectionIn, 'lg:translate-x-15 lg:rotate-y-15')}`}
          >
            <OpeningHours className="info-card" />
          </div>

          <div
            ref={areaRef}
            className={`${ENTER_BASE} ${ENTER_INFO} lg:delay-720 ${enter(areaIn, sectionIn, 'lg:translate-x-15 lg:rotate-y-15')}`}
          >
            <Card hover="simple" className="info-card">
              <div className="flex items-center gap-3 mb-5">
                <MapPin aria-hidden="true" className="w-4 h-4 text-[var(--text-muted)]" />
                <p className="text-label-sm font-medium uppercase text-[var(--text-muted)]">
                  Service Area
                </p>
              </div>
              <p className="text-heading-xs text-[var(--text-primary)]">
                {BUSINESS.serviceArea}
              </p>
            </Card>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
