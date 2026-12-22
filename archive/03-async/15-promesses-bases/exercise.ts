// 15 — Promesses : les bases. Lance : npm run check -- 15
import type { Invoice, NodeCallback, User } from "./legacy-api.js";

export function sleep(ms: number): Promise<void> {
  throw new Error("TODO");
}

// TODO : rends cette signature générique (voir indice 1).
export function promisify(fn: (...args: unknown[]) => void): (...args: unknown[]) => Promise<unknown> {
  throw new Error("TODO");
}

export class TimeoutError extends Error {
  // TODO
}

export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  throw new Error("TODO");
}

export async function getInvoicesForUser(userId: string): Promise<{ user: User; invoices: Invoice[] }> {
  throw new Error("TODO");
}

// Pour éviter un avertissement « import inutilisé » tant que le TODO n'est pas fait.
export type { NodeCallback };
