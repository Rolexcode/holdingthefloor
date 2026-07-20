"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { pseudoRandom } from "@/lib/pseudoRandom";

type AmbientParticlesProps = {
  count?: number;
  color: string;
  className?: string;
  /** seconds for one full drift cycle, randomized +/- 40% per particle */
  baseDuration?: number;
  size?: [number, number];
};

/**
 * A small field of soft drifting particles (dust under the shutter,
 * embers in the beam). Purely decorative environment motion -- the
 * mascot in the same frame never moves.
 */
export default function AmbientParticles({
  count = 14,
  color,
  className = "",
  baseDuration = 9,
  size = [2, 5],
}: AmbientParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Deterministic layout -- same on server and client, no impure calls
  // during render, no post-mount layout shift.
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: pseudoRandom(i * 3.1 + 1) * 100,
        bottom: pseudoRandom(i * 7.7 + 2) * 30,
        size: size[0] + pseudoRandom(i * 5.3 + 3) * (size[1] - size[0]),
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [count, size[0], size[1]]
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const els = containerRef.current.querySelectorAll<HTMLElement>(
      "[data-particle]"
    );

    // Timing jitter only affects animation, not initial render output, so
    // true randomness here is fine -- this runs after mount, in an effect.
    const tweens = Array.from(els).map((el) => {
      const duration = baseDuration * (0.6 + Math.random() * 0.8);
      const drift = 20 + Math.random() * 40;
      return gsap.fromTo(
        el,
        { y: 0, x: 0, opacity: 0 },
        {
          y: -window.innerHeight * 0.5,
          x: `+=${Math.random() > 0.5 ? drift : -drift}`,
          opacity: 0.5 + Math.random() * 0.3,
          duration,
          delay: Math.random() * duration,
          repeat: -1,
          ease: "sine.inOut",
        }
      );
    });

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [particles, baseDuration]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((p, i) => (
        <span
          key={i}
          data-particle
          style={{
            position: "absolute",
            left: `${p.left}%`,
            bottom: `${p.bottom}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: color,
            opacity: 0.4,
            filter: "blur(0.5px)",
          }}
        />
      ))}
    </div>
  );
}
