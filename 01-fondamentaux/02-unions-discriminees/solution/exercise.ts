// 02 — Unions discriminées : solution type.

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number }
  | { kind: "triangle"; a: number; b: number; c: number };

export function assertNever(x: never): never {
  throw new Error(`Variante inattendue : ${JSON.stringify(x)}`);
}

export function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rect":
      return shape.width * shape.height;
    case "triangle": {
      const { a, b, c } = shape;
      const s = (a + b + c) / 2;
      return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }
    default:
      return assertNever(shape);
  }
}

export function perimeter(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return 2 * Math.PI * shape.radius;
    case "rect":
      return 2 * (shape.width + shape.height);
    case "triangle":
      return shape.a + shape.b + shape.c;
    default:
      return assertNever(shape);
  }
}

export function describe(shape: Shape): string {
  switch (shape.kind) {
    case "circle":
      return `Cercle de rayon ${shape.radius}`;
    case "rect":
      return shape.width === shape.height
        ? `Carré ${shape.width}x${shape.height}`
        : `Rectangle ${shape.width}x${shape.height}`;
    case "triangle":
      return `Triangle ${shape.a}-${shape.b}-${shape.c}`;
    default:
      return assertNever(shape);
  }
}

const positive = (n: number): boolean => Number.isFinite(n) && n > 0;

export function isValid(shape: Shape): boolean {
  switch (shape.kind) {
    case "circle":
      return positive(shape.radius);
    case "rect":
      return positive(shape.width) && positive(shape.height);
    case "triangle": {
      const { a, b, c } = shape;
      return [a, b, c].every(positive) && a + b > c && a + c > b && b + c > a;
    }
    default:
      return assertNever(shape);
  }
}
