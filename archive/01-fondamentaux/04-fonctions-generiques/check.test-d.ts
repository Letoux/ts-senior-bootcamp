import { expectTypeOf, test } from "vitest";
import { chunk, groupBy, maxBy, partition, uniqBy, zip } from "./exercise.js";

test("groupBy infère T et K", () => {
  expectTypeOf(groupBy(["a"], (s) => s.length)).toEqualTypeOf<Map<number, string[]>>();
});

test("partition avec type guard rétrécit les deux côtés", () => {
  const items: (number | string)[] = [1, "a"];
  const r = partition(items, (x): x is number => typeof x === "number");
  expectTypeOf(r).toEqualTypeOf<[number[], string[]]>();
});

test("partition avec booléen garde T", () => {
  expectTypeOf(partition([1, 2], (n) => n > 1)).toEqualTypeOf<[number[], number[]]>();
});

test("zip, chunk, uniqBy, maxBy", () => {
  expectTypeOf(zip([1], ["a"])).toEqualTypeOf<[number, string][]>();
  expectTypeOf(chunk(["a"], 1)).toEqualTypeOf<string[][]>();
  expectTypeOf(uniqBy([{ id: 1 }], (u) => u.id)).toEqualTypeOf<{ id: number }[]>();
  expectTypeOf(maxBy([1, 2], (n) => n)).toEqualTypeOf<number | undefined>();
});

test("acceptent des tableaux readonly", () => {
  const ro: readonly number[] = [1, 2];
  expectTypeOf(chunk(ro, 1)).toEqualTypeOf<number[][]>();
  // @ts-expect-error le score doit être un number
  maxBy(ro, (n) => String(n));
});
