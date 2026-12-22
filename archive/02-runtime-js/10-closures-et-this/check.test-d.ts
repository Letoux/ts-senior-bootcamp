import { expectTypeOf, test } from "vitest";
import { memoize, once } from "./exercise.js";

test("once et memoize conservent la signature", () => {
  const f = once((a: number, b: string) => `${a}${b}`);
  expectTypeOf(f).toEqualTypeOf<(a: number, b: string) => string>();
  const m = memoize((n: number) => n > 0);
  expectTypeOf(m(1)).toEqualTypeOf<boolean>();
  expectTypeOf(m.cache).toEqualTypeOf<Map<string, boolean>>();
  // @ts-expect-error mauvais type d'argument
  m("1");
});
