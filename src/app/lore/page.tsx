import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "The Lore — HOLDING THE FLOOR ($FLOOR)",
};

export default function LorePage() {
  return (
    <main className="min-h-screen bg-void px-6 py-20 text-bone">
      <div className="mx-auto max-w-xl">
        <Link
          href="/"
          className="font-data text-[10px] uppercase tracking-[0.2em] text-dust hover:text-floor-bright"
        >
          ← Back to the floor
        </Link>

        <ScrollReveal className="mt-10">
          <h1 className="font-display text-2xl text-bone sm:text-3xl">
            The Lore
          </h1>
        </ScrollReveal>

        <div className="mt-16 flex flex-col gap-20">
          <ScrollReveal>
            <p className="font-display text-xl text-bone sm:text-2xl">
              Everyone chased the pumps.
            </p>
            <div className="mt-6 -rotate-1 overflow-hidden rounded-sm border border-bone/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/the-noise-sheet.jpg"
                alt="A wall of the Floor Gang's own memes"
                width={1536}
                height={1024}
                sizes="(max-width: 768px) 100vw, 576px"
                className="h-auto w-full"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <p className="font-display text-xl text-floor-bright sm:text-2xl">
              Everyone got rugged.
            </p>
            <p className="mt-3 max-w-md text-sm text-dust">
              Panic. Selling. Rugged. Not again. The same four words, every
              cycle, in a different font.
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <p className="font-display text-xl text-bone sm:text-2xl">
              One guy simply&hellip;
            </p>
            <p className="font-display text-xl text-dawn sm:text-2xl">
              held the floor.
            </p>
            <div className="mt-6 rotate-1 max-w-sm overflow-hidden rounded-sm border border-bone/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/floor-gang-comic.jpg"
                alt="Someone has to be the reason we bounce back"
                width={1254}
                height={1254}
                sizes="(max-width: 640px) 90vw, 384px"
                className="h-auto w-full"
              />
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-24 flex justify-center">
          <Link
            href="/memes"
            className="font-data text-[10px] uppercase tracking-[0.2em] text-dust hover:text-floor-bright"
          >
            See the meme wall →
          </Link>
        </div>
      </div>
    </main>
  );
}
