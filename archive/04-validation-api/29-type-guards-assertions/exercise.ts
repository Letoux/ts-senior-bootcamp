// 29 — Type guards et assertions. Lance : npm run check -- 29

export interface ApiUser {
  id: number;
  email: string;
  roles: ("admin" | "user")[];
  manager?: { id: number };
}

export function isString(x: unknown): boolean {
  throw new Error("TODO");
}
export function isNumber(x: unknown): boolean {
  throw new Error("TODO");
}
export function isRecord(x: unknown): boolean {
  throw new Error("TODO");
}
export function hasKey(obj: object, key: PropertyKey): boolean {
  throw new Error("TODO");
}
export function isNonEmptyArray<T>(arr: readonly T[]): boolean {
  throw new Error("TODO");
}
export function assert(condition: unknown, message: string): void {
  throw new Error("TODO");
}
export function assertIsDefined<T>(value: T, name: string): void {
  throw new Error("TODO");
}
export function isApiUser(x: unknown): boolean {
  throw new Error("TODO");
}
export function parseUsers(payload: unknown): { users: ApiUser[]; rejected: number } {
  throw new Error("TODO");
}
export function firstAdmin(users: readonly ApiUser[]): ApiUser | undefined {
  throw new Error("TODO");
}
