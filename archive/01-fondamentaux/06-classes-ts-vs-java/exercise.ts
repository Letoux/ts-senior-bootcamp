// 06 — Classes. Lance : npm run check -- 06

export interface Transaction {
  readonly type: "deposit" | "withdraw" | "fee";
  readonly amount: number;
  readonly at: Date;
}

export interface Account {
  readonly id: string;
  balance(): number;
  deposit(amount: number): void;
  withdraw(amount: number): void;
  history(): readonly Transaction[];
}

export class InsufficientFundsError extends Error {
  // TODO : name, requested, available
}

export abstract class BaseAccount implements Account {
  // TODO : #balance, parameter properties id + clock
  readonly id: string = "TODO";

  balance(): number {
    throw new Error("TODO");
  }
  deposit(amount: number): void {
    throw new Error("TODO");
  }
  withdraw(amount: number): void {
    throw new Error("TODO");
  }
  history(): readonly Transaction[] {
    throw new Error("TODO");
  }
  protected abstract fee(amount: number): number;
  protected abstract overdraftLimit(): number;
}

export class CheckingAccount extends BaseAccount {
  constructor(id: string, overdraft = 0, clock?: () => Date) {
    super();
    throw new Error("TODO");
  }
  protected fee(): number {
    throw new Error("TODO");
  }
  protected overdraftLimit(): number {
    throw new Error("TODO");
  }
}

export class SavingsAccount extends BaseAccount {
  constructor(id: string, clock?: () => Date) {
    super();
    throw new Error("TODO");
  }
  protected fee(amount: number): number {
    throw new Error("TODO");
  }
  protected overdraftLimit(): number {
    throw new Error("TODO");
  }
}

export function openAccount(
  kind: "checking" | "savings",
  id: string,
  options: { overdraft?: number; clock?: () => Date } = {},
): Account {
  throw new Error("TODO");
}

export class AuditedAccount implements Account {
  readonly log: string[] = [];
  constructor(private readonly inner: Account) {}
  get id(): string {
    throw new Error("TODO");
  }
  balance(): number {
    throw new Error("TODO");
  }
  deposit(amount: number): void {
    throw new Error("TODO");
  }
  withdraw(amount: number): void {
    throw new Error("TODO");
  }
  history(): readonly Transaction[] {
    throw new Error("TODO");
  }
}
