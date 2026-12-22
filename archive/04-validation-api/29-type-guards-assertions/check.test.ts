import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import {
  assert,
  assertIsDefined,
  firstAdmin,
  hasKey,
  isApiUser,
  isNonEmptyArray,
  isNumber,
  isRecord,
  isString,
  parseUsers,
} from "./exercise.js";

const ada = { id: 1, email: "ada@x.io", roles: ["admin"] };

describe("guards de base", () => {
  it("isString / isNumber", () => {
    expect(isString("")).toBe(true);
    expect(isString(1)).toBe(false);
    expect(isNumber(0)).toBe(true);
    expect(isNumber(Number.NaN)).toBe(false);
    expect(isNumber(Number.POSITIVE_INFINITY)).toBe(false);
    expect(isNumber("1")).toBe(false);
  });
  it("isRecord", () => {
    expect(isRecord({})).toBe(true);
    expect(isRecord([])).toBe(false);
    expect(isRecord(null)).toBe(false);
    expect(isRecord("x")).toBe(false);
  });
  it("hasKey / isNonEmptyArray", () => {
    expect(hasKey({ a: undefined }, "a")).toBe(true);
    expect(hasKey({}, "a")).toBe(false);
    expect(isNonEmptyArray([0])).toBe(true);
    expect(isNonEmptyArray([])).toBe(false);
  });
});

describe("assertions", () => {
  it("assert", () => {
    expect(() => assert(1 > 2, "maths cassées")).toThrow("maths cassées");
    expect(() => assert(true, "x")).not.toThrow();
  });
  it("assertIsDefined", () => {
    expect(() => assertIsDefined(null, "config")).toThrow(/config/);
    expect(() => assertIsDefined(undefined, "port")).toThrow(/port/);
    expect(() => assertIsDefined(0, "zéro")).not.toThrow();
    expect(() => assertIsDefined("", "vide")).not.toThrow();
  });
});

describe("isApiUser / parseUsers", () => {
  it.each([
    [ada, true],
    [{ ...ada, manager: { id: 2 } }, true],
    [{ ...ada, roles: [] }, true],
    [{ ...ada, id: "1" }, false],
    [{ ...ada, roles: ["root"] }, false],
    [{ ...ada, roles: "admin" }, false],
    [{ ...ada, manager: { id: "2" } }, false],
    [{ ...ada, manager: null }, false],
    [{ email: "x", roles: [] }, false],
    [null, false],
  ])("isApiUser(%j) → %s", (x, expected) => expect(isApiUser(x)).toBe(expected));

  it("parseUsers garde les valides et compte les rejetés", () => {
    const r = parseUsers({ users: [ada, { id: "bad" }, { id: 2, email: "b@x.io", roles: ["user"] }, 42] });
    expect(r.users.map((u) => u.id)).toEqual([1, 2]);
    expect(r.rejected).toBe(2);
  });
  it("parseUsers rejette un mauvais format", () => {
    expect(() => parseUsers(null)).toThrow("Format invalide");
    expect(() => parseUsers({ users: "nope" })).toThrow("Format invalide");
    expect(() => parseUsers([ada])).toThrow("Format invalide");
  });
  it("firstAdmin", () => {
    const { users } = parseUsers({ users: [{ id: 3, email: "c@x.io", roles: ["user"] }, ada] });
    expect(firstAdmin(users)?.id).toBe(1);
    expect(firstAdmin([])).toBeUndefined();
  });
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de cast as", () => expect(src).not.toMatch(/\bas\s+(?!const\b)[A-Z{(\w]/));
});
