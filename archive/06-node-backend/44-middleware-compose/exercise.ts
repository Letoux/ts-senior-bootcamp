// 44 — Chaîne de middlewares. Lance : npm run check -- 44

export type Next = () => Promise<void>;
export type Middleware<C> = (ctx: C, next: Next) => Promise<void> | void;

export interface HttpContext {
  method: string;
  path: string;
  status: number;
  body: unknown;
  headers: Record<string, string>;
}

export function compose<C>(middlewares: readonly Middleware<C>[]): (ctx: C, final?: Next) => Promise<void> {
  throw new Error("TODO");
}

export function errorBoundary(onError: (error: unknown) => void): Middleware<HttpContext> {
  throw new Error("TODO");
}

export function timing(now: () => number): Middleware<HttpContext> {
  throw new Error("TODO");
}
