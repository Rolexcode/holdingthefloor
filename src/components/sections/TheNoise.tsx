"use client";

import Image from "next/image";
import Chapter from "@/components/Chapter";
import ScrollReveal from "@/components/ScrollReveal";

export default function TheNoise() {
  return (
    <Chapter id="the-noise" className="flex-col justify-center gap-12 py-24">
      <ScrollReveal className="px-6 text-center">
        <p className="font-display text-2xl text-bone sm:text-3xl">
          Buy. Pump. Moon.
          <br />
          <span className="text-dust">We heard you.</span>
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.15} className="w-full px-6">
        <div className="mx-auto max-w-2xl -rotate-1 overflow-hidden rounded-sm border border-bone/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
          <Image
            src="/images/the-noise-sheet.jpg"
            alt="A wall of the Floor Gang's own memes -- the only loud thing on this site"
            width={1536}
            height={1024}
            sizes="(max-width: 768px) 100vw, 672px"
            className="h-auto w-full"
          />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.3} className="px-6 text-center">
        <p className="font-display text-xl text-bone sm:text-2xl">
          We&rsquo;re not moving.
        </p>
      </ScrollReveal>
    </Chapter>
  );
}
