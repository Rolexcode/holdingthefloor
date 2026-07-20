import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Meme Wall — HOLDING THE FLOOR ($FLOOR)",
};

const memes = [
  { src: "/images/the-noise-sheet.jpg", w: 1536, h: 1024, alt: "The Floor Gang meme sheet" },
  { src: "/images/floor-gang-comic.jpg", w: 1254, h: 1254, alt: "Someone has to be the reason we bounce back" },
  { src: "/images/meme-brain.jpg", w: 1254, h: 1254, alt: "My brain: 5% names, 95% memes" },
  { src: "/images/meme-couch.jpg", w: 1254, h: 1254, alt: "I'm not lazy, I'm on energy saving mode" },
  { src: "/images/meme-sketch.jpg", w: 1300, h: 1200, alt: "Sketch of the mascot on a chair" },
];

export default function MemesPage() {
  return (
    <main className="min-h-screen bg-void px-6 py-20 text-bone">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="font-data text-[10px] uppercase tracking-[0.2em] text-dust hover:text-floor-bright"
        >
          ← Back to the floor
        </Link>

        <ScrollReveal className="mt-10 mb-14">
          <h1 className="font-display text-2xl text-bone sm:text-3xl">
            Meme Wall
          </h1>
          <p className="mt-2 text-sm text-dust">
            Everything the Floor Gang has made so far. Save whatever you want.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {memes.map((m, i) => (
            <ScrollReveal key={m.src} delay={i * 0.05}>
              <div className="overflow-hidden rounded-sm border border-bone/10">
                <Image
                  src={m.src}
                  alt={m.alt}
                  width={m.w}
                  height={m.h}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <Link
            href="/make"
            className="font-data text-[10px] uppercase tracking-[0.2em] text-dust hover:text-floor-bright"
          >
            Make your own →
          </Link>
        </div>
      </div>
    </main>
  );
}
