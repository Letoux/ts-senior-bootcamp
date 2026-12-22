import { expectTypeOf, test } from "vitest";
import { type Account, AuditedAccount, BaseAccount, CheckingAccount, SavingsAccount } from "./exercise.js";

test("les comptes sont des Account", () => {
  expectTypeOf<CheckingAccount>().toMatchTypeOf<Account>();
  expectTypeOf<SavingsAccount>().toMatchTypeOf<Account>();
  expectTypeOf<AuditedAccount>().toMatchTypeOf<Account>();
});

test("BaseAccount n'est pas instanciable et fee est protégé", () => {
  // @ts-expect-error classe abstraite
  new BaseAccount("x");
  const s = new SavingsAccount("S");
  // @ts-expect-error fee est protected
  s.fee(10);
  // @ts-expect-error id est readonly
  s.id = "autre";
});
