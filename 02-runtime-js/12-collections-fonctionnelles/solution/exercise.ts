// 12 — Collections fonctionnelles : solution type.
import type { Customer, Order } from "./data.js";

const paid = (orders: readonly Order[]): Order[] => orders.filter((o) => o.status === "paid");
const sum = (ns: readonly number[]): number => ns.reduce((a, b) => a + b, 0);
const byString = (a: string, b: string): number => a.localeCompare(b);

export function orderTotal(order: Order): number {
  return sum(order.lines.map((l) => l.unitPriceCents * l.quantity));
}

export function revenueByCustomer(orders: readonly Order[]): Record<string, number> {
  const groups = Object.groupBy(paid(orders), (o) => o.customerId);
  return Object.fromEntries(Object.entries(groups).map(([id, os = []]) => [id, sum(os.map(orderTotal))]));
}

export function topProducts(orders: readonly Order[], n: number): { sku: string; quantity: number }[] {
  const lines = paid(orders).flatMap((o) => o.lines);
  const bySku = Object.groupBy(lines, (l) => l.sku);
  return Object.entries(bySku)
    .map(([sku, ls = []]) => ({ sku, quantity: sum(ls.map((l) => l.quantity)) }))
    .toSorted((a, b) => b.quantity - a.quantity || byString(a.sku, b.sku))
    .slice(0, n);
}

export function monthlyRevenue(orders: readonly Order[]): { month: string; revenueCents: number; orderCount: number }[] {
  const byMonth = Object.groupBy(paid(orders), (o) => o.createdAt.slice(0, 7));
  return Object.entries(byMonth)
    .map(([month, os = []]) => ({ month, revenueCents: sum(os.map(orderTotal)), orderCount: os.length }))
    .toSorted((a, b) => byString(a.month, b.month));
}

export function inactiveCustomers(customers: readonly Customer[], orders: readonly Order[], since: string): string[] {
  const sinceMs = Date.parse(since);
  const active = new Set(paid(orders).filter((o) => Date.parse(o.createdAt) >= sinceMs).map((o) => o.customerId));
  return customers
    .filter((c) => !active.has(c.id))
    .map((c) => c.name)
    .toSorted(byString);
}

export function skuToCustomers(orders: readonly Order[]): Record<string, string[]> {
  const pairs = paid(orders).flatMap((o) => o.lines.map((l) => ({ sku: l.sku, customerId: o.customerId })));
  const bySku = Object.groupBy(pairs, (p) => p.sku);
  return Object.fromEntries(
    Object.entries(bySku).map(([sku, ps = []]) => [sku, [...new Set(ps.map((p) => p.customerId))].toSorted(byString)]),
  );
}
