// 45 — Routeur. Lance : npm run check -- 45

export type Handler = (params: Record<string, string>) => unknown;

export class Router {
  add(method: string, pattern: string, handler: Handler): this {
    throw new Error("TODO");
  }
  match(method: string, path: string): unknown {
    throw new Error("TODO");
  }
}
