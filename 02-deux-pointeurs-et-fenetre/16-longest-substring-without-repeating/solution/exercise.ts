// 16 — Longest Substring Without Repeating Characters : solution type.
export function lengthOfLongestSubstring(s: string): number {
  const last = new Map<string, number>(); // caractère → dernier indice vu
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const previous = last.get(s[right]);
    if (previous !== undefined && previous >= left) left = previous + 1;
    last.set(s[right], right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
