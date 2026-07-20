"use client";

import Image from "next/image";
import Chapter from "@/components/Chapter";
import ScrollReveal from "@/components/ScrollReveal";
import AmbientParticles from "@/components/ambient/AmbientParticles";

export default function StoredEnergy() {
  return (
    <Chapter id="stored-energy" className="justify-center">
      <Image
        src="/images/stored-energy-beam.jpg"
        alt="The mascot beside a column of quiet green light"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-void/25" />
      <AmbientParticles color="#35d6b8" count={12} baseDuration={12} size={[2, 4]} />

      <ScrollReveal className="relative px-6 text-center">
        <p className="font-display text-2xl text-bone sm:text-3xl">
          Conviction doesn&rsquo;t shout.
        </p>
        <p className="mt-1 font-display text-2xl text-dust sm:text-3xl">
          It waits.
        </p>
      </ScrollReveal>
    </Chapter>
  );
}
