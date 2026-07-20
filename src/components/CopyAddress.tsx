"use client";

import { useState } from "react";
import { CONTRACT_ADDRESS, COPY_CONFIRMATION } from "@/lib/constants";

export default function CopyAddress({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable -- fail quietly, address is still selectable text.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`group flex w-full max-w-full items-center justify-between gap-3 rounded-sm border border-bone/15 bg-void-deep/60 px-4 py-3 text-left transition-colors hover:border-floor-bright/50 sm:w-auto ${className}`}
      aria-live="polite"
    >
      <span className="truncate font-data text-[11px] tracking-tight text-dust sm:text-xs">
        {copied ? COPY_CONFIRMATION : CONTRACT_ADDRESS}
      </span>
      <span className="shrink-0 font-data text-[10px] uppercase tracking-[0.15em] text-floor-bright/80 group-hover:text-floor-bright">
        {copied ? "✓" : "copy"}
      </span>
    </button>
  );
}
