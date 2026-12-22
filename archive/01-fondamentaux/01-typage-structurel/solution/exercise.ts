// 01 — Typage structurel : solution type.

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export interface Point3D extends Point2D {
  readonly z: number;
}

// Un Point3D EST structurellement un Point2D : aucune surcharge nécessaire.
export function distance2D(a: Point2D, b: Point2D): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

// `return p` compilerait (Point3D est assignable à Point2D) mais garderait `z`.
export function to2D(p: Point3D): Point2D {
  return { x: p.x, y: p.y };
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

// Liste blanche explicite : un champ ajouté plus tard à UserRow ne fuitera jamais.
export function toPublicUser(row: UserRow): PublicUser {
  return { id: row.id, email: row.email };
}

export function isPoint2D(value: unknown): value is Point2D {
  return (
    typeof value === "object" &&
    value !== null &&
    "x" in value &&
    "y" in value &&
    typeof value.x === "number" &&
    typeof value.y === "number" &&
    Number.isFinite(value.x) &&
    Number.isFinite(value.y)
  );
}
