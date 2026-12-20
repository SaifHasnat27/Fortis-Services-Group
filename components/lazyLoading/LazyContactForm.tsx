"use client";

import dynamic from 'next/dynamic';

/* ---- ContactForm, client-only, split from the page bundle ---- */
const LazyContactForm = dynamic(() => import('@/components/forms/ContactForm'), {
  ssr: false,
});

export default LazyContactForm;
