import { expectTypeOf, test } from "vitest";
import { type Priority, PRIORITIES } from "./exercise.js";

test("Priority est dérivé de PRIORITIES", () => {
  expectTypeOf<Priority>().toEqualTypeOf<"low" | "medium" | "high">();
  expectTypeOf(PRIORITIES).toEqualTypeOf<readonly ["low", "medium", "high"]>();
});
