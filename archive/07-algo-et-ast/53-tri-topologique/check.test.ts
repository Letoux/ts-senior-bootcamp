import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import { affected, buildLevels, buildOrder, CycleError, type Graph } from "./exercise.js";

const repo: Graph = {
  web: ["api", "ui", "react"],
  api: ["core", "db"],
  ui: ["core"],
  db: ["core", "pg"],
  core: [],
  cli: ["core"],
};

const isValidOrder = (graph: Graph, order: string[]) =>
  order.every((p, i) => (graph[p] ?? []).filter((d) => d in graph).every((d) => order.indexOf(d) < i));

describe("buildOrder", () => {
  it("respecte les dépendances et ignore les paquets externes", () => {
    const order = buildOrder(repo);
    expect(order).toHaveLength(6);
    expect(isValidOrder(repo, order)).toBe(true);
  });
  it("est déterministe (ordre alphabétique parmi les prêts)", () => {
    expect(buildOrder(repo)).toEqual(["core", "cli", "db", "api", "ui", "web"]);
    expect(buildOrder({ web: ["api", "ui"], api: ["core"], ui: ["core"], core: [] })).toEqual(["core", "api", "ui", "web"]);
  });
  it("graphe vide et paquets isolés", () => {
    expect(buildOrder({})).toEqual([]);
    expect(buildOrder({ b: [], a: [] })).toEqual(["a", "b"]);
  });
  it("détecte un cycle avec son chemin", () => {
    const g: Graph = { a: ["b"], b: ["c"], c: ["a"], d: [] };
    expect(() => buildOrder(g)).toThrow(CycleError);
    try {
      buildOrder(g);
    } catch (e) {
      if (!(e instanceof CycleError)) throw e;
      expect(e.cycle).toEqual(["a", "b", "c", "a"]);
      expect(e.message).toContain("a -> b -> c -> a");
    }
  });
  it("auto-dépendance", () => expect(() => buildOrder({ a: ["a"] })).toThrow("a -> a"));
});

describe("buildLevels", () => {
  it("regroupe par niveaux parallélisables", () => {
    expect(buildLevels(repo)).toEqual([["core"], ["cli", "db", "ui"], ["api"], ["web"]]);
  });
  it("lève CycleError", () => expect(() => buildLevels({ x: ["y"], y: ["x"] })).toThrow(CycleError));
});

describe("affected", () => {
  it("le paquet modifié et tous ses dépendants, dans l'ordre de build", () => {
    expect(affected(repo, ["ui"])).toEqual(["ui", "web"]);
    expect(affected(repo, ["core"])).toEqual(["core", "cli", "db", "api", "ui", "web"]);
    expect(affected(repo, ["db", "cli"])).toEqual(["cli", "db", "api", "web"]);
  });
  it("ignore un paquet inconnu", () => expect(affected(repo, ["pg"])).toEqual([]));
});

describe("performance", () => {
  it("10 000 paquets en chaîne", () => {
    const g: Graph = {};
    for (let i = 0; i < 10_000; i++) g[`p${i}`] = i === 0 ? [] : [`p${i - 1}`];
    const start = performance.now();
    expect(buildOrder(g)).toHaveLength(10_000);
    expect(performance.now() - start).toBeLessThan(2000);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
