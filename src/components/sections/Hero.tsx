"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Chapter from "@/components/Chapter";
import ScrollCue from "@/components/ScrollCue";
import TextReveal from "@/components/TextReveal";
import { PROJECT_NAME, TICKER } from "@/lib/constants";

export default function Hero() {
  const [justDragged, setJustDragged] = useState(false);
  const [floorPressed, setFloorPressed] = useState(false);

  return (
    <Chapter id="hero" className="justify-center">
      <div className="absolute inset-x-0 bottom-[14vh] h-px bg-gradient-to-r from-transparent via-floor-bright/70 to-transparent" />
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: floorPressed ? 26 : 0 }}
        transition={{ duration: floorPressed ? 0.18 : 1, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => {
          setFloorPressed(true);
          window.setTimeout(() => setFloorPressed(false), 850);
        }}
        className="group absolute inset-x-6 bottom-[calc(14vh-28px)] z-10 mx-auto h-14 max-w-4xl cursor-pointer border-y border-floor-bright/35 bg-floor/10 shadow-[0_0_40px_rgba(53,214,184,0.12)] backdrop-blur-sm transition-colors hover:bg-floor/15 focus-visible:outline-floor-bright"
        aria-label="Press the floor"
      >
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-floor-bright/50 transition-opacity group-hover:opacity-100" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-data text-[10px] uppercase tracking-[0.22em] text-floor-bright/80">
          press the floor
        </span>
      </motion.button>

      <div className="relative z-20 flex -translate-y-8 flex-col items-center gap-7 px-6 text-center sm:-translate-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-36 w-36 sm:h-44 sm:w-44"
        >
          <motion.div
            drag
            dragElastic={0.15}
            dragSnapToOrigin
            dragTransition={{ bounceStiffness: 420, bounceDamping: 24 }}
            whileDrag={{ scale: 1.04 }}
            onDragStart={() => setJustDragged(false)}
            onDragEnd={() => {
              setJustDragged(true);
              window.setTimeout(() => setJustDragged(false), 2200);
            }}
            style={{ cursor: "grab", touchAction: "none" }}
            className="relative h-full w-full active:cursor-grabbing"
          >
            <Image
              src="/images/hero-avatar.jpg"
              alt="The Floor mascot, seated, still"
              fill
              sizes="176px"
              className="rounded-full object-cover"
              priority
              draggable={false}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: justDragged ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute left-1/2 top-full mt-4 w-48 -translate-x-1/2 font-data text-[10px] uppercase tracking-[0.15em] text-dust"
          >
            Nice try. The floor is home.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-3"
        >
          <TextReveal
            as="h1"
            text={`${PROJECT_NAME}.`}
            delay={1.1}
            staggerDelay={0.09}
            className="max-w-4xl font-display text-4xl font-medium tracking-tight text-bone sm:text-6xl"
          />
          <p className="font-data text-xs uppercase tracking-[0.3em] text-dust">
            {TICKER}
          </p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.85 }}
            className="max-w-xl font-display text-base leading-tight text-bone/70 sm:text-xl"
          >
            Markets shake. The mascot stays seated.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.05 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-3"
          >
            <Link
              href="/make"
              className="rounded-sm border border-floor-bright/60 bg-floor-bright px-5 py-3 font-data text-[11px] uppercase tracking-[0.16em] text-void transition-colors hover:bg-bone"
            >
              Make a meme
            </Link>
            <Link
              href="/memes"
              className="rounded-sm border border-bone/20 bg-void-deep/60 px-5 py-3 font-data text-[11px] uppercase tracking-[0.16em] text-bone transition-colors hover:border-floor-bright/60 hover:text-floor-bright"
            >
              See the wall
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <ScrollCue />
    </Chapter>
  );
}
