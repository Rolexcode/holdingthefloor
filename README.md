# HOLDING THE FLOOR ($FLOOR)

A cinematic, scroll-driven site for the Solana memecoin $FLOOR, built from the
approved creative direction: one mascot who never moves, an environment that
does, and a narrative that earns its contract address and links instead of
leading with them.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

For a production build:

```bash
npm run build
npm run start
```

> **Note on fonts:** this project uses `next/font/google` (Space Grotesk,
> Inter, IBM Plex Mono), which fetches font files at build time. That
> requires normal internet access to fonts.googleapis.com -- it will work
> automatically the first time you `npm install && npm run dev` on your own
> machine or deploy to Vercel. If you ever need to build in a network-locked
> environment, swap the three `next/font/google` imports in
> `src/app/layout.tsx` for self-hosted files via `next/font/local` instead.

## Structure

```
src/
  app/
    layout.tsx        fonts, metadata, Lenis + Framer Motion providers
    page.tsx           composes the seven chapters in order
    globals.css         color tokens, the floor-line signature, reduced-motion rules
  components/
    Chapter.tsx          shared full-height section wrapper + floor-line
    LenisProvider.tsx     smooth scroll, synced with GSAP ScrollTrigger
    ScrollReveal.tsx       one-shot Framer Motion fade/rise-on-view
    ScrollCue.tsx           the hero's quiet scroll invitation
    CopyAddress.tsx          contract address + in-universe copy confirmation
    DexScreenerEmbed.tsx      lazy-loaded live chart, contained frame
    ambient/                 environment motion only -- dust, embers, rain +
                              lightning, cloud drift. The mascot itself is
                              never animated by any of these.
    sections/                 the seven chapters, one file each
  lib/
    constants.ts               contract address, links, ticker -- single source of truth
    pseudoRandom.ts             deterministic "random" for particle layout (render-safe)
public/images/                 your original mascot files, renamed by chapter, untouched
```

## Design tokens

- **Color:** `void` (#0b0e0d, base background) -> `floor` (#1e6f63, the
  mascot's own hoodie teal) -> `floor-bright` (#35d6b8, earned only in The
  Resolve) -> `dawn` (#e9a94e, earned only from Floor to the Moon onward).
  The palette warms up exactly once, at the payoff, and nowhere else.
- **Type:** Space Grotesk for display copy (geometric, slightly deadpan --
  echoes the mascot's own flat, blank-faced design), Inter for body/UI text,
  IBM Plex Mono for anything that reads as data or proof (ticker, contract
  address).
- **Signature element:** the floor-line -- a single thin horizontal rule
  held at the same screen height across every chapter. Everything else
  changes color, lighting, and mood around it; that one line doesn't move,
  the same way the mascot doesn't.

## Chapters -> assets

| Chapter | Image used |
|---|---|
| Hero | `hero-avatar.jpg` |
| The Noise | `the-noise-sheet.jpg` (the only visually dense moment on the site, on purpose) |
| Going Low | `going-low-shutter.jpg` |
| Stored Energy | `stored-energy-beam.jpg` |
| The Resolve | `the-resolve-katana.jpg` |
| Floor to the Moon | `floor-to-moon.jpg` |
| Floor Gang | `floor-gang-comic.jpg` + `hero-avatar.jpg` (bookend) |

Two more routes exist outside the main scroll, linked quietly from the Floor
Gang footer:

- **`/lore`** -- a three-beat comic-style page (everyone chased pumps ->
  everyone got rugged -> one guy held the floor), reusing the meme sheet and
  comic assets.
- **`/memes`** -- a simple grid of all five official mascot assets,
  including the three held back from the main scroll (the pencil sketch,
  the "5% names, 95% memes" square, the couch meme).

## Live bonding curve progress

`src/lib/pumpfun.ts` fetches $FLOOR's real, live pump.fun bonding-curve
progress server-side and renders it as one quiet line in the Floor Gang
footer (`XX.X% to the pool`). Important caveats:

- It hits pump.fun's public but **unofficial, undocumented** coin-read
  endpoint (`frontend-api-v3.pump.fun/coins/{mint}`). This is the same
  endpoint community dashboards commonly rely on, but pump.fun can change
  its response shape without notice.
- The math (`100 * (1 - real_token_reserves / 793,100,000)`) is pump.fun's
  own publicly-documented formula, cross-checked against a working example
  -- but I could not test the live fetch itself from my build sandbox (no
  network access to pump.fun's API there). **Check `/api/progress` once
  you're running this locally** to confirm it returns a real number, not
  `null`.
- It fails silent by design: if the fetch or the response shape ever
  breaks, the progress line simply doesn't render, rather than showing a
  stale or wrong number. If that happens, check the live response shape at
  the endpoint directly and adjust the field name in `pumpfun.ts`.
- Once $FLOOR migrates off the bonding curve entirely, this will need to be
  swapped for something else (or removed) -- it's specifically a
  pre-migration metric.

## Easter eggs

All text/keyboard-only -- none of them touch or redraw the mascot:

- **Konami code** (↑↑↓↓←→←→ba) -- a brief crack of light, ~2.5s
- **Typing "HODOR"** -- freezes every animation on the page for 4s
- **30 seconds idle** -- quiet rain starts, clears on the next interaction
- **Every visit** -- the footer's small italic line rotates between five
  quotes

## The extras (drag, intro, meme maker)

- **Draggable mascot in the hero.** He can be dragged anywhere and always
  springs back to his exact starting position (`dragSnapToOrigin` in Framer
  Motion) -- "Nice try. The floor is home." appears briefly on release.
  This is a deliberate, explicitly-approved exception to "the mascot never
  moves" -- it's the one place the joke is *interacting* with the stillness
  rather than just observing it. Uses the existing `hero-avatar.jpg`, no
  new art.
- **Floor-crack intro** (`FloorCrackIntro.tsx`). On first load, a jagged
  crack splits the screen open to reveal the hero -- plays once per browser
  session (via `sessionStorage`), skipped entirely if the visitor has
  reduced motion enabled.
- **Staggered headline reveal** (`TextReveal.tsx`). Headline copy comes in
  word-by-word instead of as one block fade -- currently used on the hero
  title; drop it into any other chapter's heading the same way.
- **`/make`** -- a free, client-side meme caption tool. Pick one of five
  clean (no baked-in text) mascot templates, add your own top/bottom text,
  download as PNG. Runs entirely in the browser via `<canvas>` -- **no AI
  API, no API key, no cost.** If you want true AI-generated art instead of
  captioned templates later, that's a different, paid integration (e.g.
  OpenAI's image API) requiring your own API key and per-image cost --
  happy to wire that in if/when you want it, just flagging it's a real
  ongoing expense this version deliberately avoids.

## What's deliberately not here

No fake charts, no invented tokenomics, no cursor effects, no mouse
followers, no lorem ipsum, no AI-generation API costs. The only live chart
is the real DexScreener embed in the final chapter.
