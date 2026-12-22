// 35 — Result et erreurs : solution type.

export type Result<T, E> = { readonly ok: true; readonly value: T } | { readonly ok: false; readonly error: E };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

export function map<T, E, U>(r: Result<T, E>, fn: (v: T) => U): Result<U, E> {
  return r.ok ? ok(fn(r.value)) : r;
}
export function mapErr<T, E, F>(r: Result<T, E>, fn: (e: E) => F): Result<T, F> {
  return r.ok ? r : err(fn(r.error));
}
export function flatMap<T, E, U, F>(r: Result<T, E>, fn: (v: T) => Result<U, F>): Result<U, E | F> {
  return r.ok ? fn(r.value) : r;
}
export function match<T, E, R>(r: Result<T, E>, handlers: { ok: (v: T) => R; err: (e: E) => R }): R {
  return r.ok ? handlers.ok(r.value) : handlers.err(r.error);
}
export function unwrapOr<T, E>(r: Result<T, E>, fallback: T): T {
  return r.ok ? r.value : fallback;
}
export function combine<T, E>(results: readonly Result<T, E>[]): Result<T[], E> {
  const values: T[] = [];
  for (const r of results) {
    if (!r.ok) return r;
    values.push(r.value);
  }
  return ok(values);
}
export function tryCatch<T, E>(fn: () => T, onError: (e: unknown) => E): Result<T, E> {
  try {
    return ok(fn());
  } catch (e) {
    return err(onError(e));
  }
}
export async function fromPromise<T, E>(p: Promise<T>, onError: (e: unknown) => E): Promise<Result<T, E>> {
  try {
    return ok(await p);
  } catch (e) {
    return err(onError(e));
  }
}
export function toError(e: unknown): Error {
  if (e instanceof Error) return e;
  if (typeof e === "string") return new Error(e);
  return new Error("Erreur non standard", { cause: e });
}

export abstract class AppError extends Error {
  abstract readonly code: string;
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = new.target.name; // nom de la classe réellement instanciée
  }
}
export class NotFoundError extends AppError {
  readonly code = "NOT_FOUND";
}
export class ValidationError extends AppError {
  readonly code = "VALIDATION";
  constructor(
    message: string,
    readonly fields: Record<string, string>,
    options?: { cause?: unknown },
  ) {
    super(message, options);
  }
}
export class ConflictError extends AppError {
  readonly code = "CONFLICT";
}
export function httpStatusOf(e: unknown): number {
  if (e instanceof NotFoundError) return 404;
  if (e instanceof ValidationError) return 400;
  if (e instanceof ConflictError) return 409;
  return 500;
}

export type TransferError =
  | { type: "SameAccount" }
  | { type: "InvalidAmount"; amount: number }
  | { type: "AccountNotFound"; id: string }
  | { type: "InsufficientFunds"; balance: number; requested: number };

export function transfer(
  accounts: ReadonlyMap<string, number>,
  from: string,
  to: string,
  amount: number,
): Result<{ from: number; to: number }, TransferError> {
  if (from === to) return err({ type: "SameAccount" });
  if (!Number.isSafeInteger(amount) || amount <= 0) return err({ type: "InvalidAmount", amount });
  const fromBalance = accounts.get(from);
  if (fromBalance === undefined) return err({ type: "AccountNotFound", id: from });
  const toBalance = accounts.get(to);
  if (toBalance === undefined) return err({ type: "AccountNotFound", id: to });
  if (fromBalance < amount) return err({ type: "InsufficientFunds", balance: fromBalance, requested: amount });
  return ok({ from: fromBalance - amount, to: toBalance + amount });
}

export function describeTransferError(e: TransferError): string {
  switch (e.type) {
    case "SameAccount":
      return "Impossible de virer vers le même compte";
    case "InvalidAmount":
      return `Montant invalide : ${e.amount}`;
    case "AccountNotFound":
      return `Compte introuvable : ${e.id}`;
    case "InsufficientFunds":
      return `Solde insuffisant : ${e.balance} disponible, ${e.requested} demandé`;
    default: {
      const exhaustive: never = e;
      return exhaustive;
    }
  }
}
