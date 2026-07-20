/**
 * A deterministic, seeded "random" value in [0, 1). Same seed always
 * produces the same output -- unlike Math.random(), this is safe to call
 * during render (React treats components as pure functions of their
 * inputs), and it keeps server and client output identical.
 */
export function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}
