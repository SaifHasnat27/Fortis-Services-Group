"use client";

import { motion, useReducedMotion } from 'framer-motion';

/* ---- Reveal: slide up + fade in once on scroll. Below the fold only ---- */

const DISTANCE = 20;
const DURATION = 0.5;
const STEP = 0.08;
const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

type RevealProps = { children: React.ReactNode; index?: number; className?: string };

export default function Reveal({ children, index = 0, className = '' }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : DISTANCE }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: DURATION, delay: (index % 3) * STEP, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
