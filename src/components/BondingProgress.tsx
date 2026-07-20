"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BondingProgress() {
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/progress")
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled && typeof data.progress === "number") {
          setProgress(data.progress);
        }
      })
      .catch(() => {
        // Stay silent -- no progress bar is better than a wrong one.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (progress === null) return null;

  return (
    <div className="w-full max-w-[220px]">
      <div className="mb-1.5 flex items-center justify-between font-data text-[10px] uppercase tracking-[0.15em] text-dust/70">
        <span>To the pool</span>
        <span>{progress}%</span>
      </div>
      <div className="h-[3px] w-full overflow-hidden rounded-full bg-bone/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-floor-bright"
        />
      </div>
    </div>
  );
}
