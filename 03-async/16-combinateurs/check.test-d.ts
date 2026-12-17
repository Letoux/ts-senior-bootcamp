import { expectTypeOf, test } from "vitest";
import { all, allSettled, any, race, type Settled } from "./exercise.js";

test("all renvoie un tuple typé", () => {
  expectTypeOf(all([1, Promise.resolve("a"), true])).toEqualTypeOf<Promise<[number, string, boolean]>>();
  const arr: Promise<number>[] = [];
  expectTypeOf(all(arr)).toEqualTypeOf<Promise<number[]>>();
});

test("allSettled, race, any", () => {
  expectTypeOf(allSettled([1, Promise.resolve("a")])).toEqualTypeOf<Promise<[Settled<number>, Settled<string>]>>();
  expectTypeOf(race([Promise.resolve(1), Promise.resolve("a")])).toEqualTypeOf<Promise<number | string>>();
  expectTypeOf(any([Promise.resolve(1)])).toEqualTypeOf<Promise<number>>();
});
