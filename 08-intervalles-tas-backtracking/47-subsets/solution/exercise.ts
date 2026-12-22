// 47 — Subsets : solution type.
export function subsets(nums: number[]): number[][] {
  const out: number[][] = [];
  const path: number[] = [];
  const explore = (start: number): void => {
    out.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      explore(i + 1);
      path.pop();
    }
  };
  explore(0);
  return out;
}
