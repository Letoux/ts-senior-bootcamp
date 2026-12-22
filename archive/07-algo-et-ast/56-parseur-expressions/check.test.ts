import { describe, expect, it } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { evaluate, EvaluationError, parse, ParseError, show, tokenize } from "./exercise.js";

describe("tokenize", () => {
  it("produit des jetons avec leur position", () => {
    expect(tokenize(" 3.5*(x_1 , .5)")).toEqual([
      { type: "number", value: "3.5", pos: 1 },
      { type: "op", value: "*", pos: 4 },
      { type: "lparen", value: "(", pos: 5 },
      { type: "ident", value: "x_1", pos: 6 },
      { type: "comma", value: ",", pos: 10 },
      { type: "number", value: ".5", pos: 12 },
      { type: "rparen", value: ")", pos: 14 },
      { type: "eof", value: "", pos: 15 },
    ]);
  });
  it("rejette un caractère inconnu avec sa position", () => {
    try {
      tokenize("1 + $");
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(ParseError);
      if (e instanceof ParseError) expect(e.position).toBe(4);
    }
  });
});

describe("priorités et associativité (show)", () => {
  it.each([
    ["1 + 2 * 3", "(1 + (2 * 3))"],
    ["(1 + 2) * 3", "((1 + 2) * 3)"],
    ["1 - 2 - 3", "((1 - 2) - 3)"],
    ["8 / 4 / 2", "((8 / 4) / 2)"],
    ["2 ^ 3 ^ 2", "(2 ^ (3 ^ 2))"],
    ["-2 ^ 2", "(-(2 ^ 2))"],
    ["2 ^ -1", "(2 ^ (-1))"],
    ["--x", "(-(-x))"],
    ["a % b * c", "((a % b) * c)"],
    ["max(1, 2 + 3) * min()", "(max(1, (2 + 3)) * min())"],
    ["  42  ", "42"],
  ])("%s → %s", (src, expected) => expect(show(parse(src))).toBe(expected));
});

describe("AST", () => {
  it("forme de l'arbre", () => {
    expect(parse("-f(x, 2)")).toEqual({
      type: "neg",
      arg: { type: "call", fn: "f", args: [{ type: "var", name: "x" }, { type: "num", value: 2 }] },
    });
  });
});

describe("erreurs de syntaxe", () => {
  it.each([
    ["1 +", /Fin d'expression inattendue/],
    ["(1 + 2", /Parenthèse fermante attendue à la position 6/],
    ["1 + 2)", /Jeton inattendu "\)" à la position 5/],
    ["* 3", /Jeton inattendu "\*" à la position 0/],
    ["1 2", /Jeton inattendu "2" à la position 2/],
    ["f(1,)", /Jeton inattendu "\)"/],
    ["", /Fin d'expression inattendue/],
  ])("%j", (src, msg) => {
    expect(() => parse(src)).toThrow(ParseError);
    expect(() => parse(src)).toThrow(msg);
  });
});

describe("evaluate", () => {
  const env = { vars: { a: 5, b: 3, pi: Math.PI }, fns: { max: Math.max, min: Math.min, sqrt: Math.sqrt } };
  it.each([
    ["1 + 2 * 3", 7],
    ["2 ^ 3 ^ 2", 512],
    ["-2 ^ 2", -4],
    ["(1 - 2) - 3", -4],
    ["max(a, 2) * -b", -15],
    ["sqrt(16) + 7 % 4", 7],
    ["10 / 4", 2.5],
  ])("%s = %d", (src, expected) => expect(evaluate(parse(src), env)).toBe(expected));
  it("erreurs d'évaluation", () => {
    expect(() => evaluate(parse("x + 1"), env)).toThrow(EvaluationError);
    expect(() => evaluate(parse("x + 1"), env)).toThrow("Variable inconnue : x");
    expect(() => evaluate(parse("foo(1)"), env)).toThrow("Fonction inconnue : foo");
    expect(() => evaluate(parse("1 / (a - 5)"), env)).toThrow("Division par zéro");
    expect(() => evaluate(parse("1 % 0"))).toThrow("Division par zéro");
  });
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas d'eval", () => expectNotUsed(src, /\beval\(|new Function/, "eval / new Function"));
});
