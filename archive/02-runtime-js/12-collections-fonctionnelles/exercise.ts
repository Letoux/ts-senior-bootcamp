// 12 — Collections fonctionnelles. Lance : npm run check -- 12
// Interdits : for, while, forEach, let, push, sort(, splice.
import type { Customer, Order } from "./data.js";

export function orderTotal(order: Order): number {
  if (order.status === "paid") {
    return order.lines.reduce((total, line) => total + (line.unitPriceCents * line.quantity), 0)
  }
  return 0
}

export function revenueByCustomer(orders: readonly Order[]): Record<string, number> {
  
}

export function topProducts(orders: readonly Order[], n: number): { sku: string; quantity: number }[] {
  throw new Error("TODO");
}

export function monthlyRevenue(orders: readonly Order[]): { month: string; revenueCents: number; orderCount: number }[] {
  throw new Error("TODO");
}

export function inactiveCustomers(customers: readonly Customer[], orders: readonly Order[], since: string): string[] {
  throw new Error("TODO");
}

export function skuToCustomers(orders: readonly Order[]): Record<string, string[]> {
  throw new Error("TODO");
}
