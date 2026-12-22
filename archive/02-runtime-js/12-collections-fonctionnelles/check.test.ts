import { describe, expect, it } from "vitest";
import { expectNoCheats, expectNotUsed, source } from "../../../scripts/test-helpers.js";
import { customers, orders } from "./data.js";
import { inactiveCustomers, monthlyRevenue, orderTotal, revenueByCustomer, skuToCustomers, topProducts } from "./exercise.js";

const frozenOrders = structuredClone(orders);

describe("orderTotal", () => {
  it("additionne prix × quantité", () => {
    expect(orderTotal(orders[0]!)).toBe(4000);
    expect(orderTotal(orders[5]!)).toBe(2800);
  });
  it("commande sans ligne → 0", () => {
    expect(orderTotal({ id: "x", customerId: "c", createdAt: "", status: "paid", lines: [] })).toBe(0);
  });
});

describe("revenueByCustomer", () => {
  it("somme les commandes payées par client", () => {
    expect(revenueByCustomer(orders)).toEqual({ c1: 6800, c2: 4500, c3: 9500 });
  });
  it("entrée vide → {}", () => expect(revenueByCustomer([])).toEqual({}));
});

describe("topProducts", () => {
  it("trie par quantité décroissante puis SKU", () => {
    expect(topProducts(orders, 10)).toEqual([
      { sku: "PEN", quantity: 17 },
      { sku: "BOOK", quantity: 7 },
      { sku: "MUG", quantity: 3 },
      { sku: "LAMP", quantity: 1 },
    ]);
  });
  it("limite à n", () => expect(topProducts(orders, 2).map((p) => p.sku)).toEqual(["PEN", "BOOK"]));
  it("départage les égalités par SKU croissant", () => {
    const os = [
      { id: "a", customerId: "c", createdAt: "2026-01-01T00:00:00Z", status: "paid" as const, lines: [{ sku: "ZED", unitPriceCents: 1, quantity: 2 }, { sku: "ALF", unitPriceCents: 1, quantity: 2 }] },
    ];
    expect(topProducts(os, 2).map((p) => p.sku)).toEqual(["ALF", "ZED"]);
  });
});

describe("monthlyRevenue", () => {
  it("regroupe par mois (UTC, d'après la chaîne ISO)", () => {
    expect(monthlyRevenue(orders)).toEqual([
      { month: "2026-01", revenueCents: 8500, orderCount: 2 },
      { month: "2026-02", revenueCents: 3500, orderCount: 1 },
      { month: "2026-03", revenueCents: 8800, orderCount: 2 },
    ]);
  });
});

describe("inactiveCustomers", () => {
  it("liste les clients sans commande payée depuis la date (incluse)", () => {
    expect(inactiveCustomers(customers, orders, "2026-03-01T00:00:00Z")).toEqual(["Brian", "Dmitri"]);
    expect(inactiveCustomers(customers, orders, "2026-02-01T00:00:00Z")).toEqual(["Brian", "Dmitri"]);
    expect(inactiveCustomers(customers, orders, "2026-01-01T00:00:00Z")).toEqual(["Dmitri"]);
  });
  it("trie les noms avec localeCompare", () => {
    expect(inactiveCustomers([{ id: "x", name: "Émile" }, { id: "y", name: "Zoé" }, { id: "z", name: "Ada" }], [], "2026-01-01T00:00:00Z")).toEqual(["Ada", "Émile", "Zoé"]);
  });
});

describe("skuToCustomers", () => {
  it("associe chaque SKU aux clients uniques triés", () => {
    expect(skuToCustomers(orders)).toEqual({
      BOOK: ["c1", "c3"],
      PEN: ["c1", "c3"],
      LAMP: ["c2"],
      MUG: ["c1"],
    });
  });
});

describe("immutabilité et contraintes", () => {
  it("ne mute pas les données", () => {
    revenueByCustomer(orders);
    topProducts(orders, 3);
    monthlyRevenue(orders);
    skuToCustomers(orders);
    expect(orders).toEqual(frozenOrders);
  });
  const src = source(import.meta.dirname);
  it("pas de triche de typage", () => expectNoCheats(src));
  it("pas de boucle ni de mutation", () => {
    expectNotUsed(src, /\bfor\s*\(|\bwhile\s*\(/, "les boucles for / while");
    expectNotUsed(src, /\.forEach\(/, "forEach");
    expectNotUsed(src, /\blet\s/, "let");
    expectNotUsed(src, /\.push\(|\.splice\(|\.sort\(/, "push / splice / sort (préférer toSorted)");
  });
});
