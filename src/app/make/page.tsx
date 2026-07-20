import Link from "next/link";
import type { Metadata } from "next";
import MemeMaker from "@/components/MemeMaker";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Make a Meme — HOLDING THE FLOOR ($FLOOR)",
};

export default function MakePage() {
  return (
    <main className="min-h-screen bg-void px-6 py-20 text-bone">
      <div className="mx-auto max-w-xl">
        <Link
          href="/"
          className="font-data text-[10px] uppercase tracking-[0.2em] text-dust hover:text-floor-bright"
        >
          ← Back to the floor
        </Link>

        <ScrollReveal className="mt-10 mb-10">
          <h1 className="font-display text-2xl text-bone sm:text-3xl">
            Make it yours.
          </h1>
          <p className="mt-2 text-sm text-dust">
            Pick a scene, add your own caption, download it. Yours to post
            anywhere.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <MemeMaker />
        </ScrollReveal>
      </div>
    </main>
  );
}
