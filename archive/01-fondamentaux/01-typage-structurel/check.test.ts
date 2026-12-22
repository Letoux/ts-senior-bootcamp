import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { distance2D, isPoint2D, to2D, toPublicUser, type UserRow } from "./exercise.js";

const row: UserRow = { id: 7, email: "ada@example.com", passwordHash: "$2b$secret", createdAt: new Date(0) };

describe("distance2D", () => {
  it("calcule la distance euclidienne (3-4-5)", () => expect(distance2D({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5));
  it("est symétrique et nulle entre un point et lui-même", () => {
    expect(distance2D({ x: 1, y: 2 }, { x: -2, y: 6 })).toBe(distance2D({ x: -2, y: 6 }, { x: 1, y: 2 }));
    expect(distance2D({ x: 1, y: 1 }, { x: 1, y: 1 })).toBe(0);
  });
  it("ignore z quand on lui passe des Point3D", () => {
    const a = { x: 0, y: 0, z: 100 };
    const b = { x: 3, y: 4, z: -100 };
    expect(distance2D(a, b)).toBe(5);
  });
});

describe("to2D", () => {
  it("renvoie un nouvel objet avec seulement x et y", () => {
    const p = { x: 1, y: 2, z: 3 };
    const r = to2D(p);
    expect(r).toEqual({ x: 1, y: 2 });
    expect(Object.keys(r).sort()).toEqual(["x", "y"]);
    expect(r).not.toBe(p);
  });
});

describe("toPublicUser", () => {
  it("ne garde que id et email", () => {
    const pub = toPublicUser(row);
    expect(pub).toEqual({ id: 7, email: "ada@example.com" });
    expect(Object.keys(pub).sort()).toEqual(["email", "id"]);
  });
  it("ne fait jamais fuiter le hash du mot de passe", () => {
    expect(JSON.stringify(toPublicUser(row))).not.toContain("secret");
  });
  it("ne laisse pas passer un champ inconnu ajouté à l'objet", () => {
    const sneaky = { ...row, isAdmin: true };
    expect(Object.keys(toPublicUser(sneaky))).not.toContain("isAdmin");
  });
});

describe("isPoint2D", () => {
  it.each([
    [{ x: 1, y: 2 }, true],
    [{ x: 1, y: 2, z: 3 }, true],
    [{ x: 1, y: "2" }, false],
    [{ x: 1 }, false],
    [null, false],
    [undefined, false],
    ["point", false],
    [[1, 2], false],
    [{ x: Number.NaN, y: 0 }, false],
    [{ x: Number.POSITIVE_INFINITY, y: 0 }, false],
  ])("isPoint2D(%j) → %s", (v, expected) => expect(isPoint2D(v)).toBe(expected));
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
