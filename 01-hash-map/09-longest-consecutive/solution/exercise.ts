// 09 — Longest Consecutive Sequence : solution type.
export function longestConsecutive(nums: number[]): number {
  const set = new Set(nums);
  let best = 0;
  for (const n of set) {
    if (set.has(n - 1)) continue; // pas le début d'une suite
    let end = n;
    while (set.has(end + 1)) end++;
    best = Math.max(best, end - n + 1);
  }
  return best;
}
