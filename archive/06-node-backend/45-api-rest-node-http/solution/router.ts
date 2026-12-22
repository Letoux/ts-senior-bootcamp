// 45 — Routeur : solution type.

type ParamNames<P extends string> = P extends `${string}:${infer Param}/${infer Rest}`
  ? Param | ParamNames<Rest>
  : P extends `${string}:${infer Param}`
    ? Param
    : never;
export type RouteParams<P extends string> = { [K in ParamNames<P>]: string };

type AnyHandler<Ctx, R> = (ctx: Ctx, params: Record<string, string>) => R;

interface Route<Ctx, R> {
  method: string;
  segments: string[];
  handler: AnyHandler<Ctx, R>;
}

export type MatchResult<Ctx, R> =
  | { kind: "found"; handler: AnyHandler<Ctx, R>; params: Record<string, string> }
  | { kind: "not-found" }
  | { kind: "method-not-allowed"; allowed: string[] };

const split = (path: string): string[] => path.split("/").filter((s) => s.length > 0);

export class Router<Ctx, R = unknown> {
  readonly #routes: Route<Ctx, R>[] = [];

  add<P extends string>(method: string, pattern: P, handler: (ctx: Ctx, params: RouteParams<P>) => R): this {
    // Le stockage est « effacé » ; la sûreté vient de la signature d'add (les noms de paramètres
    // extraits du motif sont exactement ceux que match() remplira).
    this.#routes.push({ method: method.toUpperCase(), segments: split(pattern), handler: handler as AnyHandler<Ctx, R> });
    return this;
  }

  match(method: string, path: string): MatchResult<Ctx, R> {
    const parts = split(path);
    const allowed = new Set<string>();
    for (const route of this.#routes) {
      const params = matchSegments(route.segments, parts);
      if (!params) continue;
      if (route.method === method.toUpperCase()) return { kind: "found", handler: route.handler, params };
      allowed.add(route.method);
    }
    return allowed.size > 0 ? { kind: "method-not-allowed", allowed: [...allowed] } : { kind: "not-found" };
  }
}

function matchSegments(pattern: string[], parts: string[]): Record<string, string> | undefined {
  if (pattern.length !== parts.length) return undefined;
  const params: Record<string, string> = {};
  for (const [i, seg] of pattern.entries()) {
    const part = parts[i] ?? "";
    if (seg.startsWith(":")) {
      try {
        params[seg.slice(1)] = decodeURIComponent(part);
      } catch {
        return undefined; // encodage invalide : la route ne correspond pas
      }
    } else if (seg !== part) {
      return undefined;
    }
  }
  return params;
}
