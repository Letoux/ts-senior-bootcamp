import { expectTypeOf, test } from "vitest";
import { type ApiUser, assert, assertIsDefined, hasKey, isApiUser, isNonEmptyArray, isRecord, isString } from "./exercise.js";

test("les guards rétrécissent", () => {
  const x: unknown = null;
  if (isString(x)) expectTypeOf(x).toEqualTypeOf<string>();
  if (isRecord(x)) expectTypeOf(x).toEqualTypeOf<Record<string, unknown>>();
  if (isApiUser(x)) expectTypeOf(x).toEqualTypeOf<ApiUser>();
  const o: object = {};
  if (hasKey(o, "id")) expectTypeOf(o.id).toEqualTypeOf<unknown>();
  const arr: number[] = [];
  if (isNonEmptyArray(arr)) expectTypeOf(arr[0]).toEqualTypeOf<number>();
});

test("les assertions rétrécissent la suite du code", () => {
  const v: string | undefined = undefined as string | undefined;
  assertIsDefined(v, "v");
  expectTypeOf(v).toEqualTypeOf<string>();
  const u: unknown = "x";
  assert(typeof u === "string", "string attendue");
  expectTypeOf(u).toEqualTypeOf<string>();
});

test("filter avec un guard", () => {
  const raw: unknown[] = [];
  expectTypeOf(raw.filter(isApiUser)).toEqualTypeOf<ApiUser[]>();
});
