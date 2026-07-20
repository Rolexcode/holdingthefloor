"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * One slow-drifting light layer and one almost-imperceptible glow breath.
 * This is the single biggest ambient moment on the site, on purpose --
 * the climax gets one extra layer of life, nothing more.
 */
export default function AmbientAtmosphere() {
  const driftRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (driftRef.current) {
        gsap.to(driftRef.current, {
          xPercent: 6,
          duration: 40,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          opacity: 0.5,
          duration: 8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        ref={driftRef}
        className="absolute -inset-x-10 inset-y-0 opacity-30"
        style={{
          background:
            "radial-gradient(60% 40% at 30% 20%, rgba(233,169,78,0.25), transparent 70%)",
        }}
      />
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "linear-gradient(to top, rgba(233,169,78,0.12), transparent 60%)",
        }}
      />
    </div>
  );
}
