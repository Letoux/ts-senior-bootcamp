// 39 — Climbing Stairs : solution type.
export function climbStairs(n: number): number {
  let previous = 1;
  let current = 1;
  for (let step = 2; step <= n; step++) [previous, current] = [current, previous + current];
  return current;
}
