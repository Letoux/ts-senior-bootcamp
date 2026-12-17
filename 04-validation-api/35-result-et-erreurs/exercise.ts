// 35 — Result et erreurs. Lance : npm run check -- 35

export type Result<T, E> = unknown; // TODO

export const ok = <T>(value: T): Result<T, never> => {
  throw new Error("TODO");
};
export const err = <E>(error: E): Result<never, E> => {
  throw new Error("TODO");
};
export function map<T, E, U>(r: Result<T, E>, fn: (v: T) => U): Result<U, E> {
  throw new Error("TODO");
}
export function mapErr<T, E, F>(r: Result<T, E>, fn: (e: E) => F): Result<T, F> {
  throw new Error("TODO");
}
export function flatMap<T, E, U, F>(r: Result<T, E>, fn: (v: T) => Result<U, F>): Result<U, E | F> {
  throw new Error("TODO");
}
export function match<T, E, R>(r: Result<T, E>, handlers: { ok: (v: T) => R; err: (e: E) => R }): R {
  throw new Error("TODO");
}
export function unwrapOr<T, E>(r: Result<T, E>, fallback: T): T {
  throw new Error("TODO");
}
export function combine<T, E>(results: readonly Result<T, E>[]): Result<T[], E> {
  throw new Error("TODO");
}
export function tryCatch<T, E>(fn: () => T, onError: (e: unknown) => E): Result<T, E> {
  throw new Error("TODO");
}
export async function fromPromise<T, E>(p: Promise<T>, onError: (e: unknown) => E): Promise<Result<T, E>> {
  throw new Error("TODO");
}
export function toError(e: unknown): Error {
  throw new Error("TODO");
}

export abstract class AppError extends Error {
  abstract readonly code: string;
}
export class NotFoundError extends AppError {
  readonly code = "TODO";
}
export class ValidationError extends AppError {
  readonly code = "TODO";
}
export class ConflictError extends AppError {
  readonly code = "TODO";
}
export function httpStatusOf(e: unknown): number {
  throw new Error("TODO");
}

export type TransferError = unknown; // TODO : union discriminée

export function transfer(
  accounts: ReadonlyMap<string, number>,
  from: string,
  to: string,
  amount: number,
): Result<{ from: number; to: number }, TransferError> {
  throw new Error("TODO");
}

export function describeTransferError(e: TransferError): string {
  throw new Error("TODO");
}
