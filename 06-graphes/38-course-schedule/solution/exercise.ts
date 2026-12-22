// 38 — Course Schedule : solution type.
export function canFinish(n: number, prerequisites: number[][]): boolean {
  const unlocks = Array.from({ length: n }, (): number[] => []); // cours → cours qui en dépendent
  const missing = new Array<number>(n).fill(0); // nombre de prérequis restants
  for (const [course, before] of prerequisites) {
    unlocks[before].push(course);
    missing[course]++;
  }
  const ready: number[] = [];
  for (let course = 0; course < n; course++) if (missing[course] === 0) ready.push(course);
  let done = 0;
  while (ready.length > 0) {
    const course = ready.pop()!;
    done++;
    for (const next of unlocks[course]) {
      missing[next]--;
      if (missing[next] === 0) ready.push(next);
    }
  }
  return done === n;
}
