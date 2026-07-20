"use client";

import Image from "next/image";
import Chapter from "@/components/Chapter";
import ScrollReveal from "@/components/ScrollReveal";
import AmbientStorm from "@/components/ambient/AmbientStorm";
import CopyAddress from "@/components/CopyAddress";

export default function TheResolve() {
  return (
    <Chapter id="the-resolve" className="justify-center">
      <Image
        src="/images/the-resolve-katana.jpg"
        alt="The mascot holding a sword, lightning behind them"
        fill
        sizes="100vw"
        className="object-cover"
        priority={false}
      />
      <div className="absolute inset-0 bg-void/20" />
      <AmbientStorm />

      <div className="relative flex flex-col items-center gap-8 px-6 text-center">
        <ScrollReveal>
          <p className="font-display text-2xl text-bone sm:text-3xl">
            No chairs. No CEOs. No exit strategy.
          </p>
          <p className="mt-1 font-display text-2xl text-floor-bright sm:text-3xl">
            Just the floor.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="w-full max-w-md">
          <CopyAddress className="mx-auto" />
        </ScrollReveal>
      </div>
    </Chapter>
  );
}
