import { expectTypeOf, test } from "vitest";
import { createJobQueue } from "./exercise.js";

test("le résultat est typé", () => {
  const q = createJobQueue({ concurrency: 1 });
  expectTypeOf(q.add(async () => ({ url: "x" })).result).toEqualTypeOf<Promise<{ url: string }>>();
});
