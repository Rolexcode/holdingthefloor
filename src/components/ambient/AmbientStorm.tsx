"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { pseudoRandom } from "@/lib/pseudoRandom";

/**
 * Rain drifting past the frame and a distant lightning flicker, roughly
 * every 8-10s, never strobing. Environment atmosphere only.
 */
export default function AmbientStorm() {
  const flashRef = useRef<HTMLDivElement>(null);
  const rainRef = useRef<HTMLDivElement>(null);

  const drops = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        left: pseudoRandom(i * 4.4 + 1) * 100,
      })),
    []
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (rainRef.current) {
        const dropEls = rainRef.current.querySelectorAll<HTMLElement>(
          "[data-drop]"
        );
        dropEls.forEach((drop) => {
          const duration = 0.8 + Math.random() * 0.6;
          gsap.fromTo(
            drop,
            { y: -40, opacity: 0 },
            {
              y: window.innerHeight * 0.6,
              opacity: 0.35,
              duration,
              delay: Math.random() * 3,
              repeat: -1,
              ease: "none",
            }
          );
        });
      }

      if (flashRef.current) {
        const flicker = () => {
          gsap
            .timeline({ delay: 6 + Math.random() * 5 })
            .to(flashRef.current, { opacity: 0.14, duration: 0.06 })
            .to(flashRef.current, { opacity: 0, duration: 0.15 })
            .to(flashRef.current, { opacity: 0.08, duration: 0.05, delay: 0.08 })
            .to(flashRef.current, { opacity: 0, duration: 0.2, onComplete: flicker });
        };
        flicker();
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        ref={flashRef}
        className="absolute inset-0 bg-floor-bright opacity-0"
      />
      <div ref={rainRef} className="absolute inset-0">
        {drops.map((d, i) => (
          <span
            key={i}
            data-drop
            style={{
              position: "absolute",
              left: `${d.left}%`,
              top: 0,
              width: 1,
              height: 24,
              background:
                "linear-gradient(to bottom, transparent, rgba(243,239,232,0.5))",
            }}
          />
        ))}
      </div>
    </div>
  );
}
