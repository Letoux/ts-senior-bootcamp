// 01 — Typage structurel. Lance : npm run check -- 01

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

// TODO : un Point2D avec en plus `readonly z: number`
export type Point3D = unknown;

export function distance2D(a: Point2D, b: Point2D): number {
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
