"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  visible: (staggerDelay: number) => ({
    transition: { staggerChildren: staggerDelay },
  }),
};

const word: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export default function TextReveal({
  text,
  as: Tag = "p",
  className,
  delay = 0,
  staggerDelay = 0.06,
}: {
  text: string;
  as?: "p" | "h1" | "h2";
  className?: string;
  delay?: number;
  staggerDelay?: number;
}) {
  const words = text.split(" ");
  return (
    <motion.div
      variants={container}
      custom={staggerDelay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ delayChildren: delay }}
    >
      <Tag className={className}>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden">
            <motion.span variants={word} className="inline-block">
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </Tag>
    </motion.div>
  );
}

export function TextRevealChild({ children }: { children: ReactNode }) {
  return <motion.span variants={word}>{children}</motion.span>;
}
