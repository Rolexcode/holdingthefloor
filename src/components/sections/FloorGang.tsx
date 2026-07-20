"use client";

import RotatingQuote from "@/components/RotatingQuote";
import Image from "next/image";
import Link from "next/link";
import Chapter from "@/components/Chapter";
import ScrollReveal from "@/components/ScrollReveal";
import CopyAddress from "@/components/CopyAddress";
import DexScreenerEmbed from "@/components/DexScreenerEmbed";
import BondingProgress from "@/components/BondingProgress";
import { LINKS, TICKER } from "@/lib/constants";

export default function FloorGang() {
  return (
    <Chapter
      id="floor-gang"
      className="flex-col justify-center gap-14 py-28"
      bg="bg-void-deep"
    >
      <ScrollReveal className="px-6 text-center">
        <p className="font-display text-2xl text-bone sm:text-3xl">
          You&rsquo;re not early. You&rsquo;re not late.
        </p>
        <p className="mt-1 font-display text-2xl text-dust sm:text-3xl">
          You&rsquo;re just here.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.1} className="w-full px-6">
        <div className="mx-auto max-w-md rotate-1 overflow-hidden rounded-sm border border-bone/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
          <Image
            src="/images/floor-gang-comic.jpg"
            alt="Someone has to be the reason we bounce back -- holding the floor"
            width={1254}
            height={1254}
            sizes="(max-width: 640px) 90vw, 420px"
            className="h-auto w-full"
          />
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.2} className="flex flex-col items-center gap-3 px-6 text-center">
        <p className="font-display text-xl text-bone sm:text-2xl">
          Welcome to the floor.
        </p>
        <p className="max-w-sm text-sm text-dust">
          Where the rest of us are.
        </p>
        <div className="mt-2 flex items-center gap-8 font-data text-xs uppercase tracking-[0.2em]">
          <a
            href={LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-floor-bright/0 text-bone transition-colors hover:border-floor-bright/60 hover:text-floor-bright"
          >
            Telegram
          </a>
          <a
            href={LINKS.x}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-floor-bright/0 text-bone transition-colors hover:border-floor-bright/60 hover:text-floor-bright"
          >
            X
          </a>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.3} className="w-full max-w-xl px-6">
        <DexScreenerEmbed />
      </ScrollReveal>

      <ScrollReveal delay={0.35} className="w-full max-w-md px-6">
        <CopyAddress className="mx-auto" />
      </ScrollReveal>

      <div className="flex flex-col items-center gap-3 px-6 pt-8">
        <div className="relative h-9 w-9 opacity-80">
          <Image
            src="/images/hero-avatar.jpg"
            alt=""
            fill
            sizes="36px"
            className="rounded-full object-cover"
          />
        </div>
        <p className="font-data text-[10px] uppercase tracking-[0.25em] text-dust/60">
          {TICKER} · the floor holds
        </p>
        <BondingProgress />
        <div className="mt-1 flex items-center gap-5 font-data text-[10px] uppercase tracking-[0.2em] text-dust/50">
          <Link href="/lore" className="hover:text-floor-bright">
            The Lore
          </Link>
          <Link href="/memes" className="hover:text-floor-bright">
            Meme Wall
          </Link>
          <Link href="/make" className="hover:text-floor-bright">
            Make One
          </Link>
        </div>
        <div className="mt-2">
          <RotatingQuote />
        </div>
      </div>
    </Chapter>
  );
}
