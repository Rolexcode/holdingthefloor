import { NextResponse } from "next/server";
import { getBondingCurveProgress } from "@/lib/pumpfun";

export async function GET() {
  const progress = await getBondingCurveProgress();
  return NextResponse.json(
    { progress },
    { headers: { "Cache-Control": "public, max-age=60, stale-while-revalidate=120" } }
  );
}
