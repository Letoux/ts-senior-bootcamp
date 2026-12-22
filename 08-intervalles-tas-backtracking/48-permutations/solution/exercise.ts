// 48 — Permutations : solution type.
export function permute(nums: number[]): number[][] {
  const out: number[][] = [];
  const path = new Set<number>(); // une Set garde l'ordre d'insertion
  const explore = (): void => {
    if (path.size === nums.length) {
      out.push([...path]);
      return;
    }
    for (const n of nums) {
      if (path.has(n)) continue;
      path.add(n);
      explore();
      path.delete(n);
    }
  };
  explore();
  return out;
}
