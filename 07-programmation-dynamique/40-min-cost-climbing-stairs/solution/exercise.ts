// 40 — Min Cost Climbing Stairs : solution type.
export function minCostClimbingStairs(cost: number[]): number {
  let twoBack = 0; // coût minimal pour se trouver sur la marche i - 2
  let oneBack = 0; // ... et sur la marche i - 1
  for (let i = 2; i <= cost.length; i++) {
    const here = Math.min(oneBack + cost[i - 1], twoBack + cost[i - 2]);
    twoBack = oneBack;
    oneBack = here;
  }
  return oneBack;
}
