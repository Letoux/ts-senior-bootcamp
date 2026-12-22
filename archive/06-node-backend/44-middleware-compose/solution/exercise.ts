// 44 — Chaîne de middlewares : solution type.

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
  return (ctx, final) => {
    const dispatch = async (i: number): Promise<void> => {
      const mw = middlewares[i];
      if (!mw) return final?.();
      let called = false;
      const next: Next = async () => {
        // `async` : le throw devient une promesse rejetée, que le middleware peut attraper.
        if (called) throw new Error("next() appelé plusieurs fois");
        called = true;
        return dispatch(i + 1);
      };
      await mw(ctx, next); // `await` absorbe aussi les middlewares synchrones et leurs exceptions
    };
    return dispatch(0);
  };
}

const statusOf = (error: unknown): number => {
  if (typeof error === "object" && error !== null && "status" in error && typeof error.status === "number") {
    return error.status;
  }
  return 500;
};

export function errorBoundary(onError: (error: unknown) => void): Middleware<HttpContext> {
  return async (ctx, next) => {
    try {
      await next();
    } catch (error) {
      ctx.status = statusOf(error);
      ctx.body = { error: error instanceof Error ? error.message : String(error) };
      onError(error);
    }
  };
}

export function timing(now: () => number): Middleware<HttpContext> {
  return async (ctx, next) => {
    const start = now();
    try {
      await next();
    } finally {
      ctx.headers["x-response-time"] = `${now() - start}ms`;
    }
  };
}
