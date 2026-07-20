import { CONTRACT_ADDRESS } from "@/lib/constants";

// Pump.fun's bonding curve starts each coin's `real_token_reserves` at
// 793,100,000 tokens (in raw base units, i.e. x 10^6 for 6 decimals) and
// counts it down to 0 as the curve fills. Progress = how much of that has
// been sold. This is the formula pump.fun's own frontend uses.
const INITIAL_REAL_TOKEN_RESERVES = 793_100_000_000_000;

type PumpFunCoin = {
  complete?: boolean;
  real_token_reserves?: number;
};

/**
 * Fetches live bonding-curve progress for $FLOOR. Returns null on any
 * failure -- deliberately fails silent. A wrong or stale-looking number is
 * worse than no number for something meant to read as quiet and factual.
 *
 * Note: this hits pump.fun's public (unofficial, undocumented) coin-read
 * endpoint. It's the same one community dashboards rely on, but pump.fun
 * can change its shape without notice -- if this stops returning a
 * progress figure, check the live response shape at the endpoint directly.
 */
export async function getBondingCurveProgress(): Promise<number | null> {
  try {
    const res = await fetch(
      `https://frontend-api-v3.pump.fun/coins/${CONTRACT_ADDRESS}`,
      {
        headers: { accept: "application/json" },
        next: { revalidate: 120 }, // real number, refreshed every couple minutes -- not polled hard
        signal: AbortSignal.timeout(4000),
      }
    );
    if (!res.ok) return null;

    const coin: PumpFunCoin = await res.json();

    if (coin.complete) return 100;

    if (typeof coin.real_token_reserves === "number") {
      const progress =
        100 * (1 - coin.real_token_reserves / INITIAL_REAL_TOKEN_RESERVES);
      if (Number.isFinite(progress)) {
        return Math.min(100, Math.max(0, Math.round(progress * 10) / 10));
      }
    }

    return null;
  } catch {
    return null;
  }
}

