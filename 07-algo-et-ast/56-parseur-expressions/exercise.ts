// 56 — Parseur d'expressions. Lance : npm run check -- 56

export type Token = { type: "number" | "ident" | "op" | "lparen" | "rparen" | "comma" | "eof"; value: string; pos: number };

// TODO : union discriminée des nœuds (voir README)
export type Expr = { type: "num"; value: number };

export interface Env {
  vars?: Record<string, number>;
  fns?: Record<string, (...args: number[]) => number>;
}

export class ParseError extends Error {
  constructor(
    message: string,
    readonly position: number,
  ) {
    super(message);
  }
}
export class EvaluationError extends Error {}

export function tokenize(src: string): Token[] {
  throw new Error("TODO");
}
export function parse(src: string): Expr {
  throw new Error("TODO");
}
export function evaluate(expr: Expr, env: Env = {}): number {
  throw new Error("TODO");
}
export function show(expr: Expr): string {
  throw new Error("TODO");
}
