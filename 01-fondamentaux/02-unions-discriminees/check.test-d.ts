import { expectTypeOf, test } from "vitest";
import type { Shape } from "./exercise.js";

test("Shape est une union discriminée par kind", () => {
  expectTypeOf<Shape["kind"]>().toEqualTypeOf<"circle" | "rect" | "triangle">();
  expectTypeOf<Extract<Shape, { kind: "circle" }>>().toEqualTypeOf<{ kind: "circle"; radius: number }>();
  expectTypeOf<Extract<Shape, { kind: "rect" }>>().toEqualTypeOf<{ kind: "rect"; width: number; height: number }>();
  expectTypeOf<Extract<Shape, { kind: "triangle" }>>().toEqualTypeOf<{ kind: "triangle"; a: number; b: number; c: number }>();
});

test("une variante mal formée est refusée", () => {
  // @ts-expect-error un cercle n'a pas de width
  const bad: Shape = { kind: "circle", width: 2 };
  // @ts-expect-error kind inconnu
  const bad2: Shape = { kind: "hexagon", side: 2 };
  void bad;
  void bad2;
});
