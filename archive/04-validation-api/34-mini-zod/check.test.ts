import { describe, expect, it } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { ParseError, z } from "./exercise.js";

describe("primitifs", () => {
  it("string / number / boolean", () => {
    expect(z.string().parse("a")).toBe("a");
    expect(z.number().parse(0)).toBe(0);
    expect(z.boolean().parse(false)).toBe(false);
  });
  it("messages d'erreur", () => {
    expect(z.string().safeParse(1)).toEqual({ success: false, issues: [{ path: [], message: "Chaîne attendue" }] });
    expect(z.number().safeParse("1")).toEqual({ success: false, issues: [{ path: [], message: "Nombre attendu" }] });
    expect(z.boolean().safeParse(0)).toEqual({ success: false, issues: [{ path: [], message: "Booléen attendu" }] });
  });
  it("number refuse NaN et Infinity", () => {
    expect(z.number().safeParse(Number.NaN).success).toBe(false);
    expect(z.number().safeParse(Number.POSITIVE_INFINITY).success).toBe(false);
  });
  it("literal", () => {
    expect(z.literal("admin").parse("admin")).toBe("admin");
    expect(z.literal(42).safeParse(43)).toEqual({ success: false, issues: [{ path: [], message: "Valeur attendue : 42" }] });
    expect(z.literal("a").safeParse("b")).toEqual({ success: false, issues: [{ path: [], message: 'Valeur attendue : "a"' }] });
  });
});

describe("parse / safeParse", () => {
  it("parse lève une ParseError avec les issues", () => {
    try {
      z.string().parse(3);
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(ParseError);
      expect(e).toBeInstanceOf(Error);
      if (!(e instanceof ParseError)) throw e;
      expect(e.issues).toEqual([{ path: [], message: "Chaîne attendue" }]);
    }
  });
  it("safeParse réussi", () => expect(z.number().safeParse(5)).toEqual({ success: true, data: 5 }));
});

describe("optional / refine", () => {
  it("optional accepte undefined", () => {
    expect(z.string().optional().parse(undefined)).toBeUndefined();
    expect(z.string().optional().safeParse(null).success).toBe(false);
  });
  it("refine ajoute une règle", () => {
    const email = z.string().refine((s) => s.includes("@"), "Email invalide");
    expect(email.parse("a@b")).toBe("a@b");
    expect(email.safeParse("ab")).toEqual({ success: false, issues: [{ path: [], message: "Email invalide" }] });
  });
  it("refine ne s'exécute pas si la base échoue", () => {
    let called = false;
    const s = z.string().refine(() => {
      called = true;
      return true;
    }, "x");
    expect(s.safeParse(1)).toEqual({ success: false, issues: [{ path: [], message: "Chaîne attendue" }] });
    expect(called).toBe(false);
  });
  it("refine enchaînés", () => {
    const pwd = z.string().refine((s) => s.length >= 8, "Trop court").refine((s) => /\d/.test(s), "Chiffre requis");
    expect(pwd.safeParse("abc")).toEqual({ success: false, issues: [{ path: [], message: "Trop court" }] });
    expect(pwd.safeParse("abcdefgh")).toEqual({ success: false, issues: [{ path: [], message: "Chiffre requis" }] });
    expect(pwd.parse("abcdefg1")).toBe("abcdefg1");
  });
});

describe("array", () => {
  it("valide chaque élément avec son index dans le chemin", () => {
    expect(z.array(z.number()).parse([1, 2])).toEqual([1, 2]);
    expect(z.array(z.number()).safeParse([1, "x", 3, null])).toEqual({
      success: false,
      issues: [
        { path: [1], message: "Nombre attendu" },
        { path: [3], message: "Nombre attendu" },
      ],
    });
  });
  it("refuse un non-tableau", () => {
    expect(z.array(z.string()).safeParse({ length: 0 })).toEqual({ success: false, issues: [{ path: [], message: "Tableau attendu" }] });
  });
});

describe("object", () => {
  const User = z.object({
    id: z.number(),
    email: z.string().refine((s) => s.includes("@"), "Email invalide"),
    role: z.union(z.literal("admin"), z.literal("user")),
    nickname: z.string().optional(),
  });

  it("valide et retire les clés inconnues", () => {
    expect(User.parse({ id: 1, email: "a@b", role: "user", extra: true })).toEqual({ id: 1, email: "a@b", role: "user" });
  });
  it("garde une clé optionnelle présente", () => {
    expect(User.parse({ id: 1, email: "a@b", role: "admin", nickname: "ada" }).nickname).toBe("ada");
  });
  it("collecte toutes les erreurs avec leur chemin", () => {
    expect(User.safeParse({ id: "1", email: "x" })).toEqual({
      success: false,
      issues: [
        { path: ["id"], message: "Nombre attendu" },
        { path: ["email"], message: "Email invalide" },
        { path: ["role"], message: "Requis" },
      ],
    });
  });
  it("refuse null, les tableaux et les primitives", () => {
    for (const bad of [null, [], "x", 1]) {
      expect(User.safeParse(bad)).toEqual({ success: false, issues: [{ path: [], message: "Objet attendu" }] });
    }
  });
  it("chemins imbriqués", () => {
    const Team = z.object({ name: z.string(), members: z.array(z.object({ email: z.string() })) });
    expect(Team.safeParse({ name: "core", members: [{ email: "a" }, {}, { email: 3 }] })).toEqual({
      success: false,
      issues: [
        { path: ["members", 1, "email"], message: "Requis" },
        { path: ["members", 2, "email"], message: "Chaîne attendue" },
      ],
    });
  });
  it("une clé optionnelle raffinée reste optionnelle", () => {
    const S = z.object({ tag: z.string().optional().refine((t) => t !== "", "Vide interdit") });
    expect(S.parse({})).toEqual({});
    expect(S.safeParse({ tag: "" }).success).toBe(false);
  });
});

describe("union", () => {
  it("prend la première variante valide", () => {
    const S = z.union(z.string(), z.number());
    expect(S.parse("a")).toBe("a");
    expect(S.parse(1)).toBe(1);
    expect(S.safeParse(true)).toEqual({ success: false, issues: [{ path: [], message: "Aucune variante ne correspond" }] });
  });
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de vraie bibliothèque", () => expectNotUsed(src, /from "zod"|from "valibot"/, "zod / valibot"));
});
