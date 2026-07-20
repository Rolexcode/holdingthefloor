"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
};

/**
 * A single, quiet fade-and-rise reveal, triggered once when the element
 * enters the viewport. No loops, no repeated triggers on scroll back up --
 * the story only happens once, the way a film only plays forward.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  y = 18,
  duration = 1.1,
  className,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
