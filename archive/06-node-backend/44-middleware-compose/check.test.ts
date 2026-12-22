import { describe, expect, it, vi } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { compose, errorBoundary, type HttpContext, type Middleware, timing } from "./exercise.js";

const ctx = (): HttpContext => ({ method: "GET", path: "/", status: 404, body: undefined, headers: {} });

describe("compose", () => {
  it("modèle en oignon", async () => {
    const log: string[] = [];
    const mw = (name: string): Middleware<HttpContext> => async (_c, next) => {
      log.push(`>${name}`);
      await next();
      log.push(`<${name}`);
    };
    await compose([mw("a"), mw("b"), mw("c")])(ctx());
    expect(log).toEqual([">a", ">b", ">c", "<c", "<b", "<a"]);
  });
  it("appelle final après le dernier middleware", async () => {
    const final = vi.fn(async () => {});
    await compose<HttpContext>([async (_c, next) => next()])(ctx(), final);
    expect(final).toHaveBeenCalledTimes(1);
  });
  it("court-circuite si next n'est pas appelé", async () => {
    const after = vi.fn();
    const c = ctx();
    await compose<HttpContext>([(x) => void (x.status = 401), after])(c);
    expect(c.status).toBe(401);
    expect(after).not.toHaveBeenCalled();
  });
  it("accepte des middlewares synchrones", async () => {
    const c = ctx();
    await compose<HttpContext>([
      (x, next) => {
        x.headers.a = "1";
        return next();
      },
      (x) => {
        x.status = 200;
      },
    ])(c);
    expect(c).toMatchObject({ status: 200, headers: { a: "1" } });
  });
  it("une erreur remonte et peut être attrapée en amont", async () => {
    const seen: string[] = [];
    await compose<HttpContext>([
      async (_c, next) => {
        try {
          await next();
        } catch (e) {
          seen.push((e as Error).message);
        }
      },
      () => {
        throw new Error("synchrone");
      },
    ])(ctx());
    expect(seen).toEqual(["synchrone"]);
  });
  it("une erreur non attrapée rejette la promesse", async () => {
    await expect(compose<HttpContext>([async () => Promise.reject(new Error("async"))])(ctx())).rejects.toThrow("async");
  });
  it("next() deux fois → erreur", async () => {
    await expect(
      compose<HttpContext>([
        async (_c, next) => {
          await next();
          await next();
        },
      ])(ctx()),
    ).rejects.toThrow("next() appelé plusieurs fois");
  });
  it("compose([]) et réutilisation sur plusieurs requêtes", async () => {
    await expect(compose<HttpContext>([])(ctx())).resolves.toBeUndefined();
    const app = compose<HttpContext>([(c) => void (c.status = 200)]);
    const c1 = ctx();
    const c2 = ctx();
    await app(c1);
    await app(c2);
    expect([c1.status, c2.status]).toEqual([200, 200]);
  });
});

describe("errorBoundary", () => {
  it("transforme une erreur en 500 et appelle onError", async () => {
    const onError = vi.fn();
    const c = ctx();
    await compose([errorBoundary(onError), () => {
      throw new Error("base indisponible");
    }])(c);
    expect(c.status).toBe(500);
    expect(c.body).toEqual({ error: "base indisponible" });
    expect(onError).toHaveBeenCalledTimes(1);
  });
  it("respecte un status porté par l'erreur", async () => {
    const c = ctx();
    await compose([errorBoundary(() => {}), () => {
      throw Object.assign(new Error("introuvable"), { status: 404 });
    }])(c);
    expect(c.status).toBe(404);
  });
  it("gère une valeur non-Error", async () => {
    const c = ctx();
    await compose([errorBoundary(() => {}), () => {
      throw "texte";
    }])(c);
    expect(c.body).toEqual({ error: "texte" });
  });
});

describe("timing", () => {
  it("écrit la durée même en cas d'erreur", async () => {
    let t = 100;
    const c = ctx();
    await expect(
      compose([timing(() => t), async () => {
        t = 142;
        throw new Error("x");
      }])(c),
    ).rejects.toThrow("x");
    expect(c.headers["x-response-time"]).toBe("42ms");
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
