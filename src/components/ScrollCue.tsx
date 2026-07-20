"use client";

import { motion } from "framer-motion";

export default function ScrollCue() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.5, 0.2, 0.5] }}
      transition={{
        opacity: {
          duration: 4,
          times: [0, 0.3, 0.65, 1],
          repeat: Infinity,
          repeatDelay: 1,
          delay: 3,
          ease: "easeInOut",
        },
      }}
      className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2"
    >
      <span className="block h-10 w-px bg-bone/60" />
    </motion.div>
  );
}
