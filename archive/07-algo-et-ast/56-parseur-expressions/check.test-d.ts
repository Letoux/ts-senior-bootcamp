import { expectTypeOf, test } from "vitest";
import { type Expr, parse } from "./exercise.js";

test("Expr est une union discriminée", () => {
  expectTypeOf<Expr["type"]>().toEqualTypeOf<"num" | "var" | "neg" | "bin" | "call">();
  const e = parse("1");
  if (e.type === "bin") {
    expectTypeOf(e.op).toEqualTypeOf<"+" | "-" | "*" | "/" | "%" | "^">();
    expectTypeOf(e.left).toEqualTypeOf<Expr>();
  }
  if (e.type === "call") expectTypeOf(e.args).toEqualTypeOf<Expr[]>();
});
