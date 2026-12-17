import { expectTypeOf, test } from "vitest";
import { distance2D, type Point2D, type Point3D } from "./exercise.js";

test("Point3D = Point2D + z (readonly)", () => {
  expectTypeOf<Point3D>().toMatchTypeOf<Point2D>();
  expectTypeOf<Point3D["z"]>().toEqualTypeOf<number>();
  expectTypeOf<keyof Point3D>().toEqualTypeOf<"x" | "y" | "z">();
});

test("Point3D est readonly", () => {
  const p: Point3D = { x: 1, y: 2, z: 3 };
  // @ts-expect-error z est readonly
  p.z = 4;
});

test("distance2D accepte des Point3D sans surcharge", () => {
  const p: Point3D = { x: 1, y: 2, z: 3 };
  expectTypeOf(distance2D).toBeCallableWith(p, p);
});
