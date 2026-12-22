// 04 — First Unique Character : solution type.
export function firstUniqChar(s: string): number {
  const counts = new Map<string, number>();
  for (const c of s) counts.set(c, (counts.get(c) ?? 0) + 1);
  return [...s].findIndex((c) => counts.get(c) === 1);
}
