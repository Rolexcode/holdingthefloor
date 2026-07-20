"use client";

import Image from "next/image";
import Chapter from "@/components/Chapter";
import ScrollReveal from "@/components/ScrollReveal";
import AmbientAtmosphere from "@/components/ambient/AmbientAtmosphere";

export default function FloorToMoon() {
  return (
    <Chapter id="floor-to-moon" showFloorLine={false}>
      <Image
        src="/images/floor-to-moon.jpg"
        alt="The mascot on a mountaintop at sunrise, a beam of light rising into the sky"
        fill
        sizes="100vw"
        className="object-cover"
        priority={false}
      />
      <AmbientAtmosphere />

      <ScrollReveal className="absolute bottom-14 left-6 sm:bottom-16 sm:left-16">
        <p className="font-display text-lg text-bone/90 sm:text-xl">
          We didn&rsquo;t chase it.
        </p>
        <p className="font-display text-lg text-dawn sm:text-xl">
          We arrived.
        </p>
      </ScrollReveal>
    </Chapter>
  );
}
