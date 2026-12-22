import { expectTypeOf, test } from "vitest";
import { err, flatMap, ok, type Result, transfer, type TransferError } from "./exercise.js";

test("Result est une union discriminée", () => {
  const r: Result<number, string> = ok(1);
  if (r.ok) expectTypeOf(r.value).toEqualTypeOf<number>();
  else expectTypeOf(r.error).toEqualTypeOf<string>();
  // @ts-expect-error value inaccessible sans vérifier ok
  void r.value;
});

test("ok/err compatibles avec tout Result, flatMap unit les erreurs", () => {
  const a: Result<number, string> = err("x");
  const b = flatMap(a, (n) => (n > 0 ? ok(n) : err(42 as const)));
  expectTypeOf(b).toEqualTypeOf<Result<number, string | 42>>();
});

test("TransferError", () => {
  expectTypeOf<TransferError["type"]>().toEqualTypeOf<"SameAccount" | "InvalidAmount" | "AccountNotFound" | "InsufficientFunds">();
  const r = transfer(new Map(), "a", "b", 1);
  if (!r.ok && r.error.type === "InsufficientFunds") expectTypeOf(r.error.balance).toEqualTypeOf<number>();
});
