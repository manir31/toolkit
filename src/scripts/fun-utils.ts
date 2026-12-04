/** Small helpers for the fun and game tools. All random picks use the browser's secure random numbers. */
export function randInt(max: number): number {
  const r = new Uint32Array(1);
  const limit = Math.floor(2 ** 32 / max) * max;
  let x: number;
  do { crypto.getRandomValues(r); x = r[0]; } while (x >= limit);
  return x % max;
}
export function pick<T>(a: T[]): T { return a[randInt(a.length)]; }
export function shuffle<T>(src: T[]): T[] {
  const a = src.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export function lines(text: string): string[] {
  return text.split('\n').map((s) => s.trim()).filter(Boolean);
}
