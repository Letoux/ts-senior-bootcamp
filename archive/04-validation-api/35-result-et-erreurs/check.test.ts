import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import {
  AppError,
  combine,
  ConflictError,
  describeTransferError,
  err,
  flatMap,
  fromPromise,
  httpStatusOf,
  map,
  mapErr,
  match,
  NotFoundError,
  ok,
  toError,
  transfer,
  tryCatch,
  unwrapOr,
  ValidationError,
} from "./exercise.js";

describe("Result", () => {
  it("ok / err / map / mapErr", () => {
    expect(ok(1)).toEqual({ ok: true, value: 1 });
    expect(err("x")).toEqual({ ok: false, error: "x" });
    expect(map(ok(2), (n) => n * 3)).toEqual(ok(6));
    expect(map(err("e"), (n: number) => n * 3)).toEqual(err("e"));
    expect(mapErr(err("e"), (e) => e.toUpperCase())).toEqual(err("E"));
    expect(mapErr(ok(1), (e: string) => e.length)).toEqual(ok(1));
  });
  it("flatMap enchaîne et court-circuite", () => {
    const half = (n: number) => (n % 2 === 0 ? ok(n / 2) : err(`impair : ${n}`));
    expect(flatMap(ok(8), half)).toEqual(ok(4));
    expect(flatMap(ok(3), half)).toEqual(err("impair : 3"));
    expect(flatMap(err("avant"), half)).toEqual(err("avant"));
  });
  it("match / unwrapOr", () => {
    expect(match(ok(1), { ok: (v) => `v${v}`, err: (e: string) => e })).toBe("v1");
    expect(match(err("x"), { ok: (v: number) => `v${v}`, err: (e) => `e${e}` })).toBe("ex");
    expect(unwrapOr(err("x"), 5)).toBe(5);
    expect(unwrapOr(ok(0), 5)).toBe(0);
  });
  it("combine", () => {
    expect(combine([ok(1), ok(2)])).toEqual(ok([1, 2]));
    expect(combine([ok(1), err("a"), err("b")])).toEqual(err("a"));
    expect(combine([])).toEqual(ok([]));
  });
  it("tryCatch / fromPromise", async () => {
    expect(tryCatch(() => JSON.parse("{"), () => "JSON invalide")).toEqual(err("JSON invalide"));
    expect(tryCatch(() => JSON.parse("1"), () => "x")).toEqual(ok(1));
    expect(await fromPromise(Promise.reject(new Error("réseau")), (e) => toError(e).message)).toEqual(err("réseau"));
    expect(await fromPromise(Promise.resolve(3), () => "x")).toEqual(ok(3));
  });
});

describe("toError", () => {
  it("garde une Error telle quelle", () => {
    const e = new TypeError("t");
    expect(toError(e)).toBe(e);
  });
  it("convertit une chaîne", () => expect(toError("oups").message).toBe("oups"));
  it("enveloppe le reste avec cause", () => {
    const weird = { code: 42 };
    const e = toError(weird);
    expect(e.message).toBe("Erreur non standard");
    expect(e.cause).toBe(weird);
    expect(toError(undefined)).toBeInstanceOf(Error);
  });
});

describe("hiérarchie d'erreurs", () => {
  it("name, code, cause, instanceof", () => {
    const root = new Error("SQL timeout");
    const e = new NotFoundError("Commande 12 introuvable", { cause: root });
    expect(e).toBeInstanceOf(AppError);
    expect(e).toBeInstanceOf(Error);
    expect(e.name).toBe("NotFoundError");
    expect(e.code).toBe("NOT_FOUND");
    expect(e.cause).toBe(root);
    const v = new ValidationError("Entrée invalide", { email: "requis" });
    expect(v.name).toBe("ValidationError");
    expect(v.code).toBe("VALIDATION");
    expect(v.fields).toEqual({ email: "requis" });
    expect(new ConflictError("déjà pris").code).toBe("CONFLICT");
  });
  it("httpStatusOf", () => {
    expect(httpStatusOf(new NotFoundError("x"))).toBe(404);
    expect(httpStatusOf(new ValidationError("x", {}))).toBe(400);
    expect(httpStatusOf(new ConflictError("x"))).toBe(409);
    expect(httpStatusOf(new Error("x"))).toBe(500);
    expect(httpStatusOf("texte")).toBe(500);
  });
});

describe("transfer", () => {
  const accounts: ReadonlyMap<string, number> = new Map([
    ["A", 100],
    ["B", 50],
  ]);
  it("vire et renvoie les nouveaux soldes sans muter", () => {
    expect(transfer(accounts, "A", "B", 30)).toEqual(ok({ from: 70, to: 80 }));
    expect(accounts.get("A")).toBe(100);
  });
  it("vire tout le solde (frontière)", () => expect(transfer(accounts, "B", "A", 50)).toEqual(ok({ from: 0, to: 150 })));
  it("erreurs dans l'ordre prévu", () => {
    expect(transfer(accounts, "A", "A", -1)).toEqual(err({ type: "SameAccount" }));
    expect(transfer(accounts, "Z", "B", 0)).toEqual(err({ type: "InvalidAmount", amount: 0 }));
    expect(transfer(accounts, "A", "B", 1.5)).toEqual(err({ type: "InvalidAmount", amount: 1.5 }));
    expect(transfer(accounts, "Z", "Y", 10)).toEqual(err({ type: "AccountNotFound", id: "Z" }));
    expect(transfer(accounts, "A", "Y", 10)).toEqual(err({ type: "AccountNotFound", id: "Y" }));
    expect(transfer(accounts, "B", "A", 51)).toEqual(err({ type: "InsufficientFunds", balance: 50, requested: 51 }));
  });
  it("describeTransferError", () => {
    expect(describeTransferError({ type: "SameAccount" })).toBe("Impossible de virer vers le même compte");
    expect(describeTransferError({ type: "InvalidAmount", amount: -3 })).toBe("Montant invalide : -3");
    expect(describeTransferError({ type: "AccountNotFound", id: "Z" })).toBe("Compte introuvable : Z");
    expect(describeTransferError({ type: "InsufficientFunds", balance: 5, requested: 9 })).toBe(
      "Solde insuffisant : 5 disponible, 9 demandé",
    );
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
