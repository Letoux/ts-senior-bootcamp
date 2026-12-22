// 43 — Longest Increasing Subsequence : solution type.
export function lengthOfLIS(nums: number[]): number {
  const lengths = new Array<number>(nums.length).fill(1); // meilleure suite finissant en i
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) lengths[i] = Math.max(lengths[i], lengths[j] + 1);
    }
  }
  return Math.max(0, ...lengths);
}
