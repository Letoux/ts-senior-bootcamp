// 06 — Classes : solution type.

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
  override readonly name = "InsufficientFundsError";
  constructor(
    readonly requested: number,
    readonly available: number,
  ) {
    super(`Fonds insuffisants : ${requested} demandé, ${available} disponible`);
  }
}

function assertPositiveAmount(amount: number): void {
  if (!Number.isFinite(amount) || amount <= 0) throw new RangeError(`Montant invalide : ${amount}`);
}

export abstract class BaseAccount implements Account {
  #balance = 0;
  readonly #transactions: Transaction[] = [];

  // Parameter properties : déclarent ET initialisent les champs.
  constructor(
    readonly id: string,
    private readonly clock: () => Date = () => new Date(),
  ) {}

  balance(): number {
    return this.#balance;
  }

  deposit(amount: number): void {
    assertPositiveAmount(amount);
    this.#balance += amount;
    this.#record("deposit", amount);
  }

  withdraw(amount: number): void {
    assertPositiveAmount(amount);
    const fee = this.fee(amount);
    const total = amount + fee;
    const available = this.#balance + this.overdraftLimit();
    if (total > available) throw new InsufficientFundsError(total, available);
    this.#balance -= total;
    this.#record("withdraw", amount);
    if (fee > 0) this.#record("fee", fee);
  }

  history(): readonly Transaction[] {
    return [...this.#transactions];
  }

  #record(type: Transaction["type"], amount: number): void {
    this.#transactions.push({ type, amount, at: this.clock() });
  }

  protected abstract fee(amount: number): number;
  protected abstract overdraftLimit(): number;
}

export class CheckingAccount extends BaseAccount {
  constructor(
    id: string,
    private readonly overdraft = 0,
    clock?: () => Date,
  ) {
    super(id, clock);
  }
  protected fee(): number {
    return 0;
  }
  protected overdraftLimit(): number {
    return this.overdraft;
  }
}

export class SavingsAccount extends BaseAccount {
  constructor(id: string, clock?: () => Date) {
    super(id, clock);
  }
  protected fee(amount: number): number {
    return Math.max(1, amount * 0.01);
  }
  protected overdraftLimit(): number {
    return 0;
  }
}

export function openAccount(
  kind: "checking" | "savings",
  id: string,
  options: { overdraft?: number; clock?: () => Date } = {},
): Account {
  return kind === "checking"
    ? new CheckingAccount(id, options.overdraft ?? 0, options.clock)
    : new SavingsAccount(id, options.clock);
}

/** Décorateur par composition : ajoute un journal à n'importe quel Account. */
export class AuditedAccount implements Account {
  readonly log: string[] = [];
  constructor(private readonly inner: Account) {}

  get id(): string {
    return this.inner.id;
  }
  balance(): number {
    return this.inner.balance();
  }
  deposit(amount: number): void {
    this.#audit("deposit", amount, () => this.inner.deposit(amount));
  }
  withdraw(amount: number): void {
    this.#audit("withdraw", amount, () => this.inner.withdraw(amount));
  }
  history(): readonly Transaction[] {
    return this.inner.history();
  }

  #audit(op: string, amount: number, action: () => void): void {
    try {
      action();
      this.log.push(`${op} ${amount} ok`);
    } catch (e) {
      this.log.push(`${op} ${amount} KO ${e instanceof Error ? e.name : "Unknown"}`);
      throw e;
    }
  }
}
