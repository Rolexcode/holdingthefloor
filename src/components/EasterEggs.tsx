"use client";

import { useEffect, useRef, useState } from "react";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const IDLE_MS = 30_000;

export default function EasterEggs() {
  const [showKonami, setShowKonami] = useState(false);
  const [showRain, setShowRain] = useState(false);
  const keyBuffer = useRef<string[]>([]);
  const typedBuffer = useRef("");
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function resetIdle() {
      setShowRain(false);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      if (!prefersReducedMotion) {
        idleTimer.current = setTimeout(() => setShowRain(true), IDLE_MS);
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      resetIdle();

      // Konami code
      keyBuffer.current = [...keyBuffer.current, e.key].slice(-KONAMI.length);
      if (
        !prefersReducedMotion &&
        keyBuffer.current.length === KONAMI.length &&
        keyBuffer.current.every((k, i) => k === KONAMI[i])
      ) {
        setShowKonami(true);
        window.setTimeout(() => setShowKonami(false), 2500);
        keyBuffer.current = [];
      }

      // HODOR
      if (e.key.length === 1) {
        typedBuffer.current = (typedBuffer.current + e.key).slice(-10).toLowerCase();
        if (typedBuffer.current.includes("hodor") && !prefersReducedMotion) {
          document.documentElement.classList.add("hodor-frozen");
          window.setTimeout(() => {
            document.documentElement.classList.remove("hodor-frozen");
          }, 4000);
          typedBuffer.current = "";
        }
      }
    }

    function onActivity() {
      resetIdle();
    }

    resetIdle();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousemove", onActivity);
    window.addEventListener("scroll", onActivity, { passive: true });
    window.addEventListener("touchstart", onActivity);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousemove", onActivity);
      window.removeEventListener("scroll", onActivity);
      window.removeEventListener("touchstart", onActivity);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, []);

  return (
    <>
      {showKonami && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
          <div className="konami-crack absolute inset-0 bg-bone/10" />
          <div className="konami-beam absolute bottom-0 left-1/2 h-full w-1 -translate-x-1/2 bg-gradient-to-t from-dawn via-floor-bright to-transparent" />
        </div>
      )}
      {showRain && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-[3000ms]"
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              style={{
                position: "absolute",
                left: `${(i * 31) % 100}%`,
                top: 0,
                width: 1,
                height: 20,
                background:
                  "linear-gradient(to bottom, transparent, rgba(243,239,232,0.35))",
                animation: `fall-${i % 5} ${1 + (i % 4) * 0.2}s linear infinite`,
                animationDelay: `${(i * 0.3) % 3}s`,
              }}
            />
          ))}
          <style>{`
            @keyframes fall-0 { to { transform: translateY(100vh); } }
            @keyframes fall-1 { to { transform: translateY(100vh); } }
            @keyframes fall-2 { to { transform: translateY(100vh); } }
            @keyframes fall-3 { to { transform: translateY(100vh); } }
            @keyframes fall-4 { to { transform: translateY(100vh); } }
          `}</style>
        </div>
      )}
    </>
  );
}
