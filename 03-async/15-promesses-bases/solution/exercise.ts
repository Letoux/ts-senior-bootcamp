// 15 — Promesses : solution type.
import { getInvoice, getOrders, getUser, type Invoice, type NodeCallback, type User } from "./legacy-api.js";

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function promisify<A extends unknown[], R>(
  fn: (...args: [...A, NodeCallback<R>]) => void,
): (...args: A) => Promise<R> {
  return (...args: A) =>
    new Promise<R>((resolve, reject) => {
      fn(...args, (err, result) => {
        if (err) reject(err);
        // Convention Node : sans erreur, le résultat est présent. On ne peut pas le prouver à TS,
        // mais on peut le vérifier au runtime plutôt que de caster.
        else if (result === undefined) reject(new Error("Callback appelé sans erreur ni résultat"));
        else resolve(result);
      });
    });
}

export class TimeoutError extends Error {
  override readonly name = "TimeoutError";
  constructor(readonly ms: number) {
    super(`Délai dépassé (${ms} ms)`);
  }
}

export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new TimeoutError(ms)), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

const getUserP = promisify(getUser);
const getOrdersP = promisify(getOrders);
const getInvoiceP = promisify(getInvoice);

export async function getInvoicesForUser(userId: string): Promise<{ user: User; invoices: Invoice[] }> {
  const user = await getUserP(userId);
  const orders = await getOrdersP(user.id);
  const invoices = await Promise.all(orders.map((o) => getInvoiceP(o.id)));
  return { user, invoices };
}

export type { NodeCallback };
