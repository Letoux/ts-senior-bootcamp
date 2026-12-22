import { expectTypeOf, test } from "vitest";
import { batch, collect, mapAsync, type Page, paginate } from "./exercise.js";

test("types", () => {
  const src = paginate(async (): Promise<Page<{ id: number }>> => ({ items: [], nextCursor: null }));
  expectTypeOf(src).toEqualTypeOf<AsyncGenerator<{ id: number }>>();
  expectTypeOf(batch(src, 2)).toEqualTypeOf<AsyncGenerator<{ id: number }[]>>();
  expectTypeOf(mapAsync(src, async (u) => u.id)).toEqualTypeOf<AsyncGenerator<number>>();
  expectTypeOf(collect(src)).toEqualTypeOf<Promise<{ id: number }[]>>();
});
