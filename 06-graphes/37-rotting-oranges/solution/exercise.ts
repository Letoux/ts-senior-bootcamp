// 37 — Rotting Oranges : solution type.
export function orangesRotting(grid: number[][]): number {
  let fresh = 0;
  let front: [number, number][] = [];
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === 1) fresh++;
      if (grid[r][c] === 2) front.push([r, c]);
    }
  }
  let minutes = 0;
  while (fresh > 0 && front.length > 0) {
    const next: [number, number][] = [];
    for (const [r, c] of front) {
      for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        if (grid[r + dr]?.[c + dc] !== 1) continue;
        grid[r + dr][c + dc] = 2;
        fresh--;
        next.push([r + dr, c + dc]);
      }
    }
    front = next;
    minutes++;
  }
  return fresh === 0 ? minutes : -1;
}
