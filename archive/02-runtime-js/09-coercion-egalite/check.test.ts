import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { answers, TODO } from "./answers.js";
import { formatCents, nearlyEqual, strictParseInt, sumEuros, toCents } from "./exercise.js";
import { QUESTIONS, type QuestionId } from "./questions.js";

const evaluate = (expr: string): unknown => new Function(`return (${expr});`)();

describe("prédictions (answers.ts)", () => {
  for (const id of Object.keys(QUESTIONS) as QuestionId[]) {
    const expr = QUESTIONS[id];
    it(`${id} : ${expr}`, () => {
      const predicted = answers[id];
      expect(predicted, `${id} : pas encore répondu`).not.toBe(TODO);
      const actual = evaluate(expr);
      expect(predicted, `${expr} vaut en réalité ${JSON.stringify(actual) ?? String(actual)}`).toStrictEqual(actual);
    });
  }
});

describe("toCents", () => {
  it.each([
    ["12", 1200],
    ["12.3", 1230],
    ["12.34", 1234],
    ["1.15", 115],
    ["0.07", 7],
    ["-0.05", -5],
    [" 3.50 ", 350],
  ])("%j → %i", (s, c) => expect(toCents(s)).toBe(c));
  it.each(["", "abc", "1.234", "1,5", "1.", ".5", "--1", "1e3", "NaN"])("refuse %j", (s) => {
    expect(() => toCents(s)).toThrow(RangeError);
  });
});

describe("formatCents", () => {
  it.each([
    [1230, "12.30"],
    [5, "0.05"],
    [-5, "-0.05"],
    [-1234, "-12.34"],
    [0, "0.00"],
    [100000, "1000.00"],
  ])("%i → %j", (c, s) => expect(formatCents(c)).toBe(s));
  it("refuse un nombre non entier", () => expect(() => formatCents(1.5)).toThrow(RangeError));
});

describe("sumEuros", () => {
  it("0.1 + 0.2 = 0.30 exactement", () => expect(sumEuros("0.1", "0.2")).toBe("0.30"));
  it("additionne beaucoup de petits montants sans dérive", () => {
    expect(sumEuros(...Array.from({ length: 1000 }, () => "0.01"))).toBe("10.00");
  });
  it("gère les négatifs et l'absence d'argument", () => {
    expect(sumEuros("10", "-10.01")).toBe("-0.01");
    expect(sumEuros()).toBe("0.00");
  });
});

describe("nearlyEqual", () => {
  it("0.1 + 0.2 ≈ 0.3", () => expect(nearlyEqual(0.1 + 0.2, 0.3)).toBe(true));
  it("tolérance relative pour les grands nombres", () => {
    expect(nearlyEqual(1e20, 1e20 + 1e5)).toBe(true);
    expect(nearlyEqual(1, 1.001)).toBe(false);
  });
  it("cas spéciaux", () => {
    expect(nearlyEqual(Number.NaN, Number.NaN)).toBe(false);
    expect(nearlyEqual(Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY)).toBe(true);
    expect(nearlyEqual(Number.POSITIVE_INFINITY, 1e308)).toBe(false);
    expect(nearlyEqual(0, -0)).toBe(true);
  });
});

describe("strictParseInt", () => {
  it.each([
    [" 42 ", 42],
    ["+7", 7],
    ["-0", -0],
    ["007", 7],
  ])("%j → %d", (s, n) => expect(strictParseInt(s)).toBe(n));
  it.each(["08abc", "1e3", "", "4.0", "0x10", "9007199254740993", "١٢"])("refuse %j", (s) => {
    expect(() => strictParseInt(s)).toThrow(RangeError);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
  it("pas de parseFloat * 100", () => expect(source(import.meta.dirname)).not.toMatch(/parseFloat\([^)]*\)\s*\*\s*100/));
});
