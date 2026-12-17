// 29 — Type guards et assertions : solution type.

export interface ApiUser {
  id: number;
  email: string;
  roles: ("admin" | "user")[];
  manager?: { id: number };
}

export function isString(x: unknown): x is string {
  return typeof x === "string";
}
export function isNumber(x: unknown): x is number {
  return typeof x === "number" && Number.isFinite(x);
}
export function isRecord(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}
export function hasKey<K extends PropertyKey>(obj: object, key: K): obj is Record<K, unknown> {
  return key in obj;
}
export function isNonEmptyArray<T>(arr: readonly T[]): arr is [T, ...T[]] {
  return arr.length > 0;
}
export function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
export function assertIsDefined<T>(value: T, name: string): asserts value is NonNullable<T> {
  if (value === null || value === undefined) throw new Error(`${name} doit être défini`);
}

const isRole = (r: unknown): r is "admin" | "user" => r === "admin" || r === "user";

export function isApiUser(x: unknown): x is ApiUser {
  return (
    isRecord(x) &&
    isNumber(x.id) &&
    isString(x.email) &&
    Array.isArray(x.roles) &&
    x.roles.every(isRole) &&
    (x.manager === undefined || (isRecord(x.manager) && isNumber(x.manager.id)))
  );
}

export function parseUsers(payload: unknown): { users: ApiUser[]; rejected: number } {
  if (!isRecord(payload) || !Array.isArray(payload.users)) throw new Error("Format invalide");
  const raw: unknown[] = payload.users;
  const users = raw.filter(isApiUser);
  return { users, rejected: raw.length - users.length };
}

export function firstAdmin(users: readonly ApiUser[]): ApiUser | undefined {
  return users.find((u) => u.roles.includes("admin"));
}
