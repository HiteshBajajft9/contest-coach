"use client";

import { MotionConfig, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface NotebookMotionProviderProps {
  children: ReactNode;
}

export function NotebookMotionProvider({
  children,
}: NotebookMotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface PaperSettleProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function PaperSettle({
  children,
  className,
  delay = 0,
  y = 12,
}: PaperSettleProps) {
  const prefersReduced = useReducedMotion();

  // Always render the same element so server and client markup match;
  // with reduced motion the card just appears, with no movement or fade.
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        prefersReduced
          ? { duration: 0 }
          : { duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
