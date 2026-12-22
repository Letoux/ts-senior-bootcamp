// 07 — Intersection of Two Arrays II : solution type.
export function intersect(a: number[], b: number[]): number[] {
  const counts = new Map<number, number>();
  for (const n of a) counts.set(n, (counts.get(n) ?? 0) + 1);
  const out: number[] = [];
  for (const n of b) {
    const left = counts.get(n) ?? 0;
    if (left > 0) {
      out.push(n);
      counts.set(n, left - 1);
    }
  }
  return out;
}
