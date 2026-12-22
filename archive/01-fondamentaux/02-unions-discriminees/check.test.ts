import fs from "node:fs";
import path from "node:path";
import { describe as suite, expect, it } from "vitest";
import { area, assertNever, describe, isValid, perimeter, type Shape } from "./exercise.js";

const circle = { kind: "circle", radius: 2 } as const satisfies Shape;
const rect = { kind: "rect", width: 3, height: 4 } as const satisfies Shape;
const square = { kind: "rect", width: 3, height: 3 } as const satisfies Shape;
const tri = { kind: "triangle", a: 3, b: 4, c: 5 } as const satisfies Shape;

suite("area", () => {
  it("calcule l'aire d'un cercle", () => expect(area(circle)).toBeCloseTo(Math.PI * 4));
  it("calcule l'aire d'un rectangle", () => expect(area(rect)).toBe(12));
  it("calcule l'aire d'un triangle avec Héron (3-4-5 → 6)", () => expect(area(tri)).toBeCloseTo(6));
});

suite("perimeter", () => {
  it("calcule le périmètre d'un cercle", () => expect(perimeter({ kind: "circle", radius: 1 })).toBeCloseTo(2 * Math.PI));
  it("calcule le périmètre d'un rectangle", () => expect(perimeter(rect)).toBe(14));
  it("calcule le périmètre d'un triangle", () => expect(perimeter(tri)).toBe(12));
});

suite("describe", () => {
  it("décrit un cercle", () => expect(describe(circle)).toBe("Cercle de rayon 2"));
  it("décrit un rectangle", () => expect(describe(rect)).toBe("Rectangle 3x4"));
  it("reconnaît un carré", () => expect(describe(square)).toBe("Carré 3x3"));
  it("décrit un triangle", () => expect(describe(tri)).toBe("Triangle 3-4-5"));
});

suite("isValid", () => {
  it("accepte des formes correctes", () => {
    expect(isValid(circle)).toBe(true);
    expect(isValid(rect)).toBe(true);
    expect(isValid(tri)).toBe(true);
  });
  it("refuse une dimension nulle ou négative", () => {
    expect(isValid({ kind: "circle", radius: 0 })).toBe(false);
    expect(isValid({ kind: "rect", width: -1, height: 2 })).toBe(false);
  });
  it("refuse NaN et Infinity", () => {
    expect(isValid({ kind: "circle", radius: Number.NaN })).toBe(false);
    expect(isValid({ kind: "rect", width: Number.POSITIVE_INFINITY, height: 2 })).toBe(false);
  });
  it("refuse un triangle dégénéré ou impossible", () => {
    expect(isValid({ kind: "triangle", a: 1, b: 2, c: 3 })).toBe(false);
    expect(isValid({ kind: "triangle", a: 1, b: 1, c: 10 })).toBe(false);
  });
});

suite("assertNever", () => {
  it("lève une erreur explicite contenant la valeur", () => {
    const bad = { kind: "hexagon" } as unknown as never;
    expect(() => assertNever(bad)).toThrow(/Variante inattendue/);
    expect(() => assertNever(bad)).toThrow(/hexagon/);
  });
  it("est utilisée par area/perimeter/describe pour une variante inconnue", () => {
    const bad = { kind: "hexagon", side: 1 } as unknown as Shape;
    expect(() => area(bad)).toThrow(/Variante inattendue/);
    expect(() => perimeter(bad)).toThrow(/Variante inattendue/);
    expect(() => describe(bad)).toThrow(/Variante inattendue/);
  });
});

suite("contraintes", () => {
  const src = fs.readFileSync(path.join(import.meta.dirname, "exercise.ts"), "utf8");
  it("n'utilise pas de classe", () => expect(src).not.toMatch(/\bclass\s+\w/));
  it("n'utilise ni any, ni @ts-ignore, ni assertion `as`", () => {
    expect(src).not.toMatch(/:\s*any\b|<any>|@ts-ignore|\bas\s+(?!const\b)\w/);
  });
  it("utilise switch + assertNever dans les trois fonctions", () => {
    expect(src.match(/switch\s*\(\s*shape\.kind\s*\)/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
    expect(src.match(/assertNever\(\s*shape\s*\)/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
  });
});
