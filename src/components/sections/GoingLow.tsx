"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Chapter from "@/components/Chapter";
import ScrollReveal from "@/components/ScrollReveal";
import AmbientParticles from "@/components/ambient/AmbientParticles";

gsap.registerPlugin(ScrollTrigger);

export default function GoingLow() {
  const sectionRef = useRef<HTMLElement>(null);
  const shutterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current || !shutterRef.current)
      return;

    const ctx = gsap.context(() => {
      // The gap under the shutter widens as the visitor scrolls through --
      // the only place on the site where scroll position directly drives
      // the environment, because it's the section literally about descent.
      gsap.to(shutterRef.current, {
        height: "12%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <Chapter id="going-low">
      <section
        ref={sectionRef as React.RefObject<HTMLElement>}
        className="relative h-full w-full"
      >
        <Image
          src="/images/going-low-shutter.jpg"
          alt="The mascot beneath a rising shutter, dust in the light"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-void/35" />
        <AmbientParticles color="#d8d2c4" count={16} baseDuration={10} />

        <div
          ref={shutterRef}
          className="absolute inset-x-0 top-0 bg-void-deep"
          style={{ height: "55%" }}
        />

        <ScrollReveal className="absolute bottom-16 left-0 right-0 px-6 text-center">
          <p className="font-display text-2xl text-bone sm:text-3xl">
            The floor isn&rsquo;t the bottom.
          </p>
          <p className="font-display text-2xl text-floor-bright sm:text-3xl">
            It&rsquo;s home.
          </p>
        </ScrollReveal>
      </section>
    </Chapter>
  );
}
