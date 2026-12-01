'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface MotionHeroProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/** Immediate mount entrance for above-the-fold mastheads and heroes. */
export function MotionHero({ children, className, delay = 0 }: MotionHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Scroll-triggered reveal for page sections inside Server Components. */
export function MotionSection({ children, className, delay = 0, y = 18 }: MotionSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.38, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionItemProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
  hoverY?: number;
}

/** Staggered card/row reveal with subtle tactile hover lift. */
export function MotionItem({ children, className, index = 0, hoverY = -2 }: MotionItemProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
      whileHover={hoverY !== 0 ? { y: hoverY, transition: { duration: 0.16 } } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
