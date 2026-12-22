import { describe, expect, it } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { describeAge, firstDefined, getCity, getDisplayName, mergeSettings } from "./exercise.js";

describe("getDisplayName", () => {
  it("préfère le nickname", () => expect(getDisplayName({ name: "Ada", nickname: "ada42" })).toBe("ada42"));
  it("retombe sur le name si le nickname est vide ou blanc", () => {
    expect(getDisplayName({ name: "Ada", nickname: "" })).toBe("Ada");
    expect(getDisplayName({ name: " Ada ", nickname: "   " })).toBe("Ada");
  });
  it("gère name null", () => expect(getDisplayName({ name: null })).toBe("Anonyme"));
  it("renvoie Anonyme sur un profil vide", () => expect(getDisplayName({})).toBe("Anonyme"));
});

describe("getCity", () => {
  it("met la ville en majuscules", () => expect(getCity({ address: { city: "Lyon" } })).toBe("LYON"));
  it("renvoie undefined si l'adresse est null ou absente", () => {
    expect(getCity({ address: null })).toBeUndefined();
    expect(getCity({})).toBeUndefined();
  });
  it("renvoie undefined (et pas null) si la ville est null", () => {
    expect(getCity({ address: { city: null } })).toBeUndefined();
  });
});

describe("mergeSettings", () => {
  it("renvoie les défauts sans settings", () => {
    expect(mergeSettings({})).toEqual({ notifications: true, volume: 50, theme: "light" });
  });
  it("conserve volume 0 et notifications false", () => {
    expect(mergeSettings({ settings: { volume: 0, notifications: false } })).toEqual({
      notifications: false,
      volume: 0,
      theme: "light",
    });
  });
  it("remplace une valeur explicitement undefined par le défaut", () => {
    expect(mergeSettings({ settings: { volume: undefined, theme: "dark" } })).toEqual({
      notifications: true,
      volume: 50,
      theme: "dark",
    });
  });
  it("ne renvoie pas l'objet des défauts lui-même", () => {
    const a = mergeSettings({});
    a.volume = 99;
    expect(mergeSettings({}).volume).toBe(50);
  });
});

describe("describeAge", () => {
  it.each([
    [undefined, "âge inconnu"],
    [null, "âge inconnu"],
    [0, "0 an"],
    [1, "1 an"],
    [2, "2 ans"],
    [42, "42 ans"],
  ] as const)("age %s → %s", (age, expected) => expect(describeAge({ age })).toBe(expected));
});

describe("firstDefined", () => {
  it("saute null et undefined mais garde 0", () => expect(firstDefined(undefined, null, 0, 5)).toBe(0));
  it("garde la chaîne vide et false", () => {
    expect(firstDefined(null, "", "x")).toBe("");
    expect(firstDefined(undefined, false, true)).toBe(false);
  });
  it("renvoie undefined si rien n'est défini", () => expect(firstDefined(null, undefined)).toBeUndefined());
  it("renvoie undefined sans argument", () => expect(firstDefined()).toBeUndefined());
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de non-null assertion `!`", () => expectNotUsed(src, /\w[)\]]?!(\.|\[|;|,|\))/, "l'opérateur `!` de non-null assertion"));
});
