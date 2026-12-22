import { expectTypeOf, test } from "vitest";
import { Router } from "./router.js";

test("les paramètres sont typés d'après le motif", () => {
  new Router<{ user: string }, void>()
    .add("GET", "/orgs/:orgId/users/:userId", (ctx, params) => {
      expectTypeOf(params).toEqualTypeOf<{ orgId: string; userId: string }>();
      expectTypeOf(ctx.user).toEqualTypeOf<string>();
    })
    .add("GET", "/health", (_ctx, params) => {
      expectTypeOf(params).toEqualTypeOf<{}>();
    });
});
