// 41 — House Robber : solution type.
export function rob(nums: number[]): number {
  let twoBack = 0;
  let oneBack = 0;
  for (const money of nums) [twoBack, oneBack] = [oneBack, Math.max(oneBack, twoBack + money)];
  return oneBack;
}
