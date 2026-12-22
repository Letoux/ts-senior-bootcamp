import { expectTypeOf, test } from "vitest";
import { Lazy } from "./exercise.js";

test("Lazy est bien typé", () => {
  const l = Lazy.of([1, 2]).map((n) => String(n));
  expectTypeOf(l).toEqualTypeOf<Lazy<string>>();
  const mixed = Lazy.of<number | string>([1, "a"]).filter((x): x is string => typeof x === "string");
  expectTypeOf(mixed.toArray()).toEqualTypeOf<string[]>();
  expectTypeOf(l.first()).toEqualTypeOf<string | undefined>();
  expectTypeOf(l).toMatchTypeOf<Iterable<string>>();
});
