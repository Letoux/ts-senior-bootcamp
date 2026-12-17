// Jeu de données de l'exercice (NE PAS MODIFIER).

export interface OrderLine {
  readonly sku: string;
  readonly unitPriceCents: number;
  readonly quantity: number;
}

export interface Order {
  readonly id: string;
  readonly customerId: string;
  readonly createdAt: string; // ISO 8601, UTC
  readonly status: "paid" | "cancelled" | "refunded";
  readonly lines: readonly OrderLine[];
}

export interface Customer {
  readonly id: string;
  readonly name: string;
}

export const customers: readonly Customer[] = [
  { id: "c1", name: "Ada" },
  { id: "c2", name: "Brian" },
  { id: "c3", name: "Chloé" },
  { id: "c4", name: "Dmitri" },
];

export const orders: readonly Order[] = [
  { id: "o1", customerId: "c1", createdAt: "2026-01-05T10:00:00Z", status: "paid", lines: [{ sku: "BOOK", unitPriceCents: 1500, quantity: 2 }, { sku: "PEN", unitPriceCents: 200, quantity: 5 }] },
  { id: "o2", customerId: "c2", createdAt: "2026-01-20T15:30:00Z", status: "paid", lines: [{ sku: "LAMP", unitPriceCents: 4500, quantity: 1 }] },
  { id: "o3", customerId: "c1", createdAt: "2026-02-02T09:00:00Z", status: "cancelled", lines: [{ sku: "DESK", unitPriceCents: 25000, quantity: 1 }] },
  { id: "o4", customerId: "c3", createdAt: "2026-02-14T18:45:00Z", status: "paid", lines: [{ sku: "PEN", unitPriceCents: 200, quantity: 10 }, { sku: "BOOK", unitPriceCents: 1500, quantity: 1 }] },
  { id: "o5", customerId: "c2", createdAt: "2026-02-28T23:59:59Z", status: "refunded", lines: [{ sku: "LAMP", unitPriceCents: 4500, quantity: 1 }] },
  { id: "o6", customerId: "c1", createdAt: "2026-03-01T00:00:00Z", status: "paid", lines: [{ sku: "MUG", unitPriceCents: 800, quantity: 3 }, { sku: "PEN", unitPriceCents: 200, quantity: 2 }] },
  { id: "o7", customerId: "c3", createdAt: "2026-03-15T12:00:00Z", status: "paid", lines: [{ sku: "BOOK", unitPriceCents: 1500, quantity: 4 }] },
];
