import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../../scripts/test-helpers.js";
import {
  AuditedAccount,
  CheckingAccount,
  InsufficientFundsError,
  openAccount,
  SavingsAccount,
} from "./exercise.js";

const fixedClock = () => new Date("2026-01-01T00:00:00Z");

describe("CheckingAccount", () => {
  it("dépôt et retrait simples", () => {
    const a = new CheckingAccount("C1");
    a.deposit(100);
    a.withdraw(30);
    expect(a.balance()).toBe(70);
  });
  it("autorise le découvert jusqu'à la limite incluse", () => {
    const a = new CheckingAccount("C1", 50);
    a.withdraw(50);
    expect(a.balance()).toBe(-50);
    expect(() => a.withdraw(1)).toThrow(InsufficientFundsError);
  });
  it("refuse un découvert sans limite", () => {
    expect(() => new CheckingAccount("C1").withdraw(1)).toThrow(InsufficientFundsError);
  });
});

describe("SavingsAccount", () => {
  it("prélève 1 % de frais (minimum 1)", () => {
    const a = new SavingsAccount("S1");
    a.deposit(1000);
    a.withdraw(200);
    expect(a.balance()).toBe(798);
    a.withdraw(10);
    expect(a.balance()).toBe(787);
  });
  it("refuse si montant + frais dépasse le solde, sans rien modifier", () => {
    const a = new SavingsAccount("S1");
    a.deposit(100);
    expect(() => a.withdraw(100)).toThrow(InsufficientFundsError);
    expect(a.balance()).toBe(100);
    expect(a.history()).toHaveLength(1);
  });
});

describe("InsufficientFundsError", () => {
  it("a un name, requested et available", () => {
    const a = new SavingsAccount("S1");
    a.deposit(50);
    try {
      a.withdraw(60);
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(InsufficientFundsError);
      expect(e).toBeInstanceOf(Error);
      if (!(e instanceof InsufficientFundsError)) throw e;
      expect(e.name).toBe("InsufficientFundsError");
      expect(e.requested).toBe(61);
      expect(e.available).toBe(50);
    }
  });
});

describe("validation et historique", () => {
  it.each([0, -5, Number.NaN, Number.POSITIVE_INFINITY])("refuse le montant %s", (amount) => {
    const a = new CheckingAccount("C1", 1000);
    expect(() => a.deposit(amount)).toThrow(RangeError);
    expect(() => a.withdraw(amount)).toThrow(RangeError);
  });
  it("enregistre deposit, withdraw et fee avec l'horloge injectée", () => {
    const a = new SavingsAccount("S1", fixedClock);
    a.deposit(500);
    a.withdraw(100);
    expect(a.history()).toEqual([
      { type: "deposit", amount: 500, at: fixedClock() },
      { type: "withdraw", amount: 100, at: fixedClock() },
      { type: "fee", amount: 1, at: fixedClock() },
    ]);
  });
  it("pas de transaction fee si les frais sont nuls", () => {
    const a = new CheckingAccount("C1", 0, fixedClock);
    a.deposit(10);
    a.withdraw(5);
    expect(a.history().map((t) => t.type)).toEqual(["deposit", "withdraw"]);
  });
  it("history renvoie une copie", () => {
    const a = new CheckingAccount("C1");
    a.deposit(10);
    Reflect.set(a.history(), "length", 0); // on tente de vider la copie reçue
    expect(a.history()).toHaveLength(1);
  });
});

describe("encapsulation runtime", () => {
  it("le solde n'est visible ni dans les clés ni en JSON", () => {
    const a = new CheckingAccount("C1");
    a.deposit(4242);
    expect(JSON.stringify(a)).not.toContain("4242");
    expect(Object.values(a)).not.toContain(4242);
  });
  it("le source utilise #balance", () => {
    expect(source(import.meta.dirname)).toMatch(/#balance/);
  });
});

describe("openAccount", () => {
  it("crée le bon type de compte", () => {
    expect(openAccount("checking", "C1", { overdraft: 10 })).toBeInstanceOf(CheckingAccount);
    expect(openAccount("savings", "S1")).toBeInstanceOf(SavingsAccount);
    const c = openAccount("checking", "C2", { overdraft: 10 });
    c.withdraw(10);
    expect(c.balance()).toBe(-10);
  });
});

describe("AuditedAccount (composition)", () => {
  it("journalise les succès et les échecs, et relance l'erreur", () => {
    const inner = new SavingsAccount("S1");
    const a = new AuditedAccount(inner);
    a.deposit(100);
    expect(() => a.withdraw(500)).toThrow(InsufficientFundsError);
    expect(() => a.deposit(-1)).toThrow(RangeError);
    expect(a.log).toEqual(["deposit 100 ok", "withdraw 500 KO InsufficientFundsError", "deposit -1 KO RangeError"]);
    expect(a.id).toBe("S1");
    expect(a.balance()).toBe(100);
    expect(a.history()).toEqual(inner.history());
  });
  it("n'hérite pas d'un compte", () => {
    expect(new AuditedAccount(new CheckingAccount("C"))).not.toBeInstanceOf(CheckingAccount);
  });
});

describe("contraintes", () => {
  it("pas de triche de typage", () => expectNoCheats(source(import.meta.dirname)));
});
