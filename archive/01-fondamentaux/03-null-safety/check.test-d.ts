import { expectTypeOf, test } from "vitest";
import { firstDefined } from "./exercise.js";

test("firstDefined retire null/undefined du type", () => {
  const v: string | null | undefined = Math.random() > 2 ? null : "x";
  expectTypeOf(firstDefined(v, "défaut")).toEqualTypeOf<string | undefined>();
  expectTypeOf(firstDefined<number | null>(null, 1)).toEqualTypeOf<number | undefined>();
});
