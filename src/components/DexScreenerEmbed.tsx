"use client";

import { useEffect, useRef, useState } from "react";
import { DEXSCREENER_EMBED_URL } from "@/lib/constants";

/**
 * A real, live DexScreener chart -- contained in a small quiet frame that
 * matches the site's border and radius language, loaded only once it's
 * actually scrolled into view. Data, not decoration; not the centerpiece.
 */
export default function DexScreenerEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden rounded-sm border border-bone/15 bg-void-deep/60"
    >
      <div className="flex items-center justify-between border-b border-bone/10 px-4 py-2.5">
        <span className="font-data text-[10px] uppercase tracking-[0.15em] text-dust">
          Watch the floor
        </span>
        <span className="font-data text-[10px] text-dust/60">DexScreener · live</span>
      </div>
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
        {shouldLoad ? (
          <iframe
            src={DEXSCREENER_EMBED_URL}
            title="$FLOOR live chart on DexScreener"
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-data text-[10px] uppercase tracking-[0.15em] text-dust/50">
              loading chart…
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
