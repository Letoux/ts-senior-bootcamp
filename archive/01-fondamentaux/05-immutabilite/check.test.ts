import { beforeEach, describe, expect, it } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { type Board, deepFreeze, PRIORITIES, reducer, type Task } from "./exercise.js";

const t = (id: string, extra: Partial<Task> = {}): Task => ({ id, title: id.toUpperCase(), done: false, tags: [], ...extra });

let s1: Board;
beforeEach(() => {
  s1 = deepFreeze({
    version: 1,
    columns: {
      todo: [t("t1"), t("t2", { tags: ["urgent"] })],
      done: [t("t3", { done: true })],
    },
  });
});

describe("deepFreeze", () => {
  it("gèle en profondeur objets et tableaux", () => {
    const o = deepFreeze({ a: { b: [1, { c: 2 }] } });
    expect(Object.isFrozen(o)).toBe(true);
    expect(Object.isFrozen(o.a)).toBe(true);
    expect(Object.isFrozen(o.a.b)).toBe(true);
    expect(Object.isFrozen(o.a.b[1])).toBe(true);
  });
  it("renvoie le même objet", () => {
    const o = { a: 1 };
    expect(deepFreeze(o)).toBe(o);
  });
  it("supporte les primitives et null", () => {
    expect(deepFreeze(3)).toBe(3);
    expect(deepFreeze(null)).toBe(null);
  });
  it("ne boucle pas sur une référence cyclique", () => {
    const a: { self?: unknown } = {};
    a.self = a;
    expect(() => deepFreeze(a)).not.toThrow();
    expect(Object.isFrozen(a)).toBe(true);
  });
});

describe("reducer", () => {
  it("add : ajoute en fin de colonne et incrémente la version", () => {
    const s2 = reducer(s1, { type: "add", column: "todo", task: t("t9") });
    expect(s2.columns.todo?.map((x) => x.id)).toEqual(["t1", "t2", "t9"]);
    expect(s2.version).toBe(2);
  });
  it("add : crée une colonne inexistante", () => {
    const s2 = reducer(s1, { type: "add", column: "doing", task: t("t9") });
    expect(s2.columns.doing?.map((x) => x.id)).toEqual(["t9"]);
  });
  it("toggle : inverse done sans muter et partage le reste", () => {
    const s2 = reducer(s1, { type: "toggle", column: "todo", id: "t1" });
    expect(s2.columns.todo?.[0]?.done).toBe(true);
    expect(s1.columns.todo?.[0]?.done).toBe(false);
    expect(s2.columns.done).toBe(s1.columns.done);
    expect(s2.columns.todo?.[1]).toBe(s1.columns.todo?.[1]);
  });
  it("rename : change le titre", () => {
    const s2 = reducer(s1, { type: "rename", column: "todo", id: "t2", title: "Nouveau" });
    expect(s2.columns.todo?.[1]?.title).toBe("Nouveau");
    expect(s2.version).toBe(2);
  });
  it("tag : ajoute un tag sans doublon", () => {
    const s2 = reducer(s1, { type: "tag", column: "todo", id: "t1", tag: "x" });
    expect(s2.columns.todo?.[0]?.tags).toEqual(["x"]);
    expect(reducer(s1, { type: "tag", column: "todo", id: "t2", tag: "urgent" })).toBe(s1);
  });
  it("move : déplace la tâche en fin de colonne cible", () => {
    const s2 = reducer(s1, { type: "move", from: "todo", to: "done", id: "t1" });
    expect(s2.columns.todo?.map((x) => x.id)).toEqual(["t2"]);
    expect(s2.columns.done?.map((x) => x.id)).toEqual(["t3", "t1"]);
    expect(s2.columns.done?.[1]).toBe(s1.columns.todo?.[0]);
  });
  it("move : vers une colonne inexistante la crée", () => {
    const s2 = reducer(s1, { type: "move", from: "done", to: "archive", id: "t3" });
    expect(s2.columns.archive?.map((x) => x.id)).toEqual(["t3"]);
    expect(s2.columns.done).toEqual([]);
  });
  it("renvoie le même state si rien ne change", () => {
    expect(reducer(s1, { type: "toggle", column: "todo", id: "nope" })).toBe(s1);
    expect(reducer(s1, { type: "toggle", column: "nope", id: "t1" })).toBe(s1);
    expect(reducer(s1, { type: "rename", column: "todo", id: "t1", title: "T1" })).toBe(s1);
    expect(reducer(s1, { type: "move", from: "todo", to: "done", id: "nope" })).toBe(s1);
    expect(reducer(s1, { type: "move", from: "todo", to: "todo", id: "t1" })).toBe(s1);
  });
});

describe("PRIORITIES", () => {
  it("contient low, medium, high", () => expect(PRIORITIES).toEqual(["low", "medium", "high"]));
});

describe("contraintes", () => {
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de copie profonde", () => expectNotUsed(src, /structuredClone|JSON\.parse/, "structuredClone / JSON.parse(JSON.stringify())"));
});
