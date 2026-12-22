import { expectTypeOf, test } from "vitest";
import { createLimiter, mapConcurrent } from "./exercise.js";

test("types", () => {
  expectTypeOf(mapConcurrent([1], 2, async (n) => String(n))).toEqualTypeOf<Promise<string[]>>();
  const limit = createLimiter(2);
  expectTypeOf(limit(async () => 42)).toEqualTypeOf<Promise<number>>();
});
