// 01 — Typage structurel. Lance : npm run check -- 01

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

// TODO : un Point2D avec en plus `readonly z: number`
// export type Point3D = unknown;

export interface Point3D extends Point2D { readonly z: number}

export function distance2D(a: Exclude<Point3D, "z">, b: Exclude<Point3D, "z">): number {
  throw new Error("TODO");
}

export function to2D(p: Point3D): Point2D {
  throw new Error("TODO");
}

export interface UserRow {
  id: number;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface PublicUser {
  id: number;
  email: string;
}

export function toPublicUser(row: UserRow): PublicUser {
  throw new Error("TODO");
}

export function isPoint2D(value: unknown): value is Point2D {
  throw new Error("TODO");
}

const first: Point3D = [3, 4, 5]

distance2D()