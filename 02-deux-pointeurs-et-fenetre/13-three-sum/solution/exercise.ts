// 13 — 3Sum : solution type.
export function threeSum(nums: number[]): number[][] {
  const sorted = nums.toSorted((a, b) => a - b);
  const out: number[][] = [];
  for (let i = 0; i < sorted.length - 2; i++) {
    if (sorted[i] > 0) break;
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;
    let left = i + 1;
    let right = sorted.length - 1;
    while (left < right) {
      const sum = sorted[i] + sorted[left] + sorted[right];
      if (sum < 0) left++;
      else if (sum > 0) right--;
      else {
        out.push([sorted[i], sorted[left], sorted[right]]);
        left++;
        while (left < right && sorted[left] === sorted[left - 1]) left++;
      }
    }
  }
  return out;
}
