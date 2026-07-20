"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ZIGZAG: [number, number][] = [
  [50, 0], [44, 10], [56, 20], [41, 30], [57, 40],
  [47, 50], [53, 60], [40, 70], [58, 80], [46, 90], [52, 100],
];

function poly(points: [number, number][]) {
  return points.map(([x, y]) => `${x}% ${y}%`).join(", ");
}

const leftClip = `polygon(0% 0%, ${poly(ZIGZAG)}, 0% 100%)`;
const rightClip = `polygon(${poly(ZIGZAG)}, 100% 100%, 100% 0%)`;

export default function FloorCrackIntro() {
  const [phase, setPhase] = useState<"hidden" | "holding" | "splitting" | "done">(
    "hidden"
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("done");
      return;
    }

    setPhase("holding");
    if ("vibrate" in navigator) {
      navigator.vibrate([80, 45, 120, 45, 180]);
    }
    const t1 = setTimeout(() => setPhase("splitting"), 900);
    const t2 = setTimeout(() => setPhase("done"), 2200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] overflow-hidden bg-void-deep"
        aria-hidden="true"
        animate={
          phase === "holding"
            ? {
                x: [0, -18, 16, -14, 12, -9, 7, -4, 0],
                y: [0, 10, -10, 8, -7, 5, -4, 2, 0],
                rotate: [0, -0.55, 0.48, -0.4, 0.32, -0.2, 0],
                scale: [1, 1.01, 0.995, 1.012, 0.998, 1],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={{ duration: 0.86, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(30,111,99,0.18),transparent_22%),linear-gradient(90deg,#141716,#050605)]"
          style={{ clipPath: leftClip }}
          animate={
            phase === "splitting"
              ? { x: "-112%", y: "-3%", rotate: -2, opacity: 0 }
              : { x: phase === "holding" ? [0, -18, 13, -16, 10, -7, 0] : 0, y: phase === "holding" ? [0, 8, -9, 7, -5, 3, 0] : 0, rotate: phase === "holding" ? [0, -0.7, 0.45, -0.35, 0] : 0, opacity: 1 }
          }
          transition={{ duration: phase === "splitting" ? 1.15 : 0.86, ease: [0.6, 0, 0.9, 0.2] }}
        />
        <motion.div
          className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(30,111,99,0.14),transparent_24%),linear-gradient(270deg,#111413,#050605)]"
          style={{ clipPath: rightClip }}
          animate={
            phase === "splitting"
              ? { x: "112%", y: "3%", rotate: 2, opacity: 0 }
              : { x: phase === "holding" ? [0, 18, -13, 16, -10, 7, 0] : 0, y: phase === "holding" ? [0, -8, 9, -7, 5, -3, 0] : 0, rotate: phase === "holding" ? [0, 0.7, -0.45, 0.35, 0] : 0, opacity: 1 }
          }
          transition={{ duration: phase === "splitting" ? 1.15 : 0.86, ease: [0.6, 0, 0.9, 0.2] }}
        />
        <motion.div
          initial={{ opacity: 0, scaleY: 0.3, x: "-50%" }}
          animate={{
            opacity: phase === "holding" ? [0, 1, 0.95] : [0.95, 1, 0],
            scaleY: phase === "holding" ? [0.3, 0.88, 1] : [1, 1.08, 1.25],
            x: phase === "holding" ? ["-50%", "calc(-50% - 10px)", "calc(-50% + 9px)", "calc(-50% - 6px)", "-50%"] : "-50%",
          }}
          transition={{ duration: phase === "holding" ? 0.75 : 0.55 }}
          className="absolute left-1/2 top-1/2 z-30 h-[120vh] w-1 -translate-x-1/2 -translate-y-1/2 bg-bone/80 shadow-[0_0_28px_rgba(53,214,184,0.9)]"
        />
        <motion.svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 z-30 h-full w-full"
        >
          <motion.polyline
            points="50,0 44,10 56,20 41,30 57,40 47,50 53,60 40,70 58,80 46,90 52,100"
            fill="none"
            stroke="rgba(243,239,232,0.95)"
            strokeWidth="0.65"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{
              pathLength: 1,
              x: phase === "holding" ? [0, -1.4, 1.2, -0.9, 0.7, 0] : 0,
            }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          />
          <polyline
            points="56,20 66,18 62,23 72,24"
            fill="none"
            stroke="rgba(53,214,184,0.75)"
            strokeWidth="0.32"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points="47,50 37,48 41,53 31,55"
            fill="none"
            stroke="rgba(53,214,184,0.8)"
            strokeWidth="0.32"
            vectorEffect="non-scaling-stroke"
          />
          <polyline
            points="58,80 69,83 64,78 74,76"
            fill="none"
            stroke="rgba(53,214,184,0.7)"
            strokeWidth="0.32"
            vectorEffect="non-scaling-stroke"
          />
        </motion.svg>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "splitting" ? [0, 1, 0] : 0 }}
          transition={{ duration: 0.7, times: [0, 0.35, 1] }}
          className="absolute inset-y-0 left-1/2 z-20 w-36 -translate-x-1/2 bg-gradient-to-b from-transparent via-floor-bright to-transparent blur-2xl"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: phase === "splitting" ? 1 : 0, y: phase === "splitting" ? 0 : 10 }}
          transition={{ duration: 0.35 }}
          className="absolute inset-x-0 top-[42%] z-40 px-6 text-center font-display text-lg text-bone drop-shadow-[0_0_20px_rgba(53,214,184,0.5)] sm:text-2xl"
        >
          Don&rsquo;t fret, we&rsquo;re simply holding the floor.
        </motion.p>
      </motion.div>
    </AnimatePresence>
  );
}
