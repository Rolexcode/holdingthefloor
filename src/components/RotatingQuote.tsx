"use client";

import { useEffect, useState } from "react";

const QUOTES = [
  "We'll still be here.",
  "The floor doesn't check the chart.",
  "No exit strategy. That's the strategy.",
  "You can't get rugged sitting down.",
  "Still here. Still sitting.",
];

export default function RotatingQuote() {
  const [quote, setQuote] = useState<string | null>(null);

  useEffect(() => {
    // One-time random pick on mount -- deliberately not synced to any
    // external system, so the single extra render here is harmless.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  if (!quote) return null;

  return (
    <p className="font-data text-[10px] italic text-dust/50">{quote}</p>
  );
}
