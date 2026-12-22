// 36 — Number of Islands : solution type.
export function numIslands(grid: string[][]): number {
  const sink = (r: number, c: number): void => {
    if (grid[r]?.[c] !== "1") return; // hors de la grille, eau ou déjà visitée
    grid[r][c] = "0";
    sink(r + 1, c);
    sink(r - 1, c);
    sink(r, c + 1);
    sink(r, c - 1);
  };
  let count = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === "1") {
        count++;
        sink(r, c);
      }
    }
  }
  return count;
}
