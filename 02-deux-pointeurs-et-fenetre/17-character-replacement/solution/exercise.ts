// 17 — Longest Repeating Character Replacement : solution type.
export function characterReplacement(s: string, k: number): number {
  const counts = new Map<string, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    counts.set(s[right], (counts.get(s[right]) ?? 0) + 1);
    while (right - left + 1 - Math.max(...counts.values()) > k) {
      counts.set(s[left], (counts.get(s[left]) ?? 0) - 1);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
