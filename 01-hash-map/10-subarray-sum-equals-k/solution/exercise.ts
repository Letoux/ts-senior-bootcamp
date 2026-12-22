// 10 — Subarray Sum Equals K : solution type.
export function subarraySum(nums: number[], k: number): number {
  const prefixes = new Map<number, number>([[0, 1]]); // somme cumulée → nombre de fois vue
  let sum = 0;
  let count = 0;
  for (const n of nums) {
    sum += n;
    count += prefixes.get(sum - k) ?? 0;
    prefixes.set(sum, (prefixes.get(sum) ?? 0) + 1);
  }
  return count;
}
