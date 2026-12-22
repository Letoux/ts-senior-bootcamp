// 02 — Unions discriminées. Complète les TODO puis lance : npm run check -- 02

// TODO : remplace `never` par une union discriminée de 3 variantes (voir README).
export type Shape = never;

export function assertNever(x: never): never {
  throw new Error("TODO");
}

export function area(shape: Shape): number {
  throw new Error("TODO");
}

export function perimeter(shape: Shape): number {
  throw new Error("TODO");
}

export function describe(shape: Shape): string {
  throw new Error("TODO");
}

export function isValid(shape: Shape): boolean {
  throw new Error("TODO");
}
