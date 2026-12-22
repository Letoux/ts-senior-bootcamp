// 53 — Tri topologique. Lance : npm run check -- 53

export type Graph = Record<string, readonly string[]>;

export class CycleError extends Error {
  constructor(readonly cycle: string[]) {
    super("TODO");
  }
}

export function buildOrder(graph: Graph): string[] {
  throw new Error("TODO");
}

export function buildLevels(graph: Graph): string[][] {
  throw new Error("TODO");
}

export function affected(graph: Graph, changed: readonly string[]): string[] {
  throw new Error("TODO");
}
