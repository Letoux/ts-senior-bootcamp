// 49 — Combination Sum : solution type.
export function combinationSum(candidates: number[], target: number): number[][] {
  const out: number[][] = [];
  const path: number[] = [];
  const explore = (start: number, remaining: number): void => {
    if (remaining === 0) {
      out.push([...path]);
      return;
    }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) continue;
      path.push(candidates[i]);
      explore(i, remaining - candidates[i]);
      path.pop();
    }
  };
  explore(0, target);
  return out;
}
