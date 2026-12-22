// Infrastructure fournie (NE PAS MODIFIER).

export class OutOfStockError extends Error {
  override readonly name = "OutOfStockError";
}

/** Faux dépôt asynchrone (simule une base de données avec latence). */
export class InMemoryStockRepo {
  private readonly stock = new Map<string, number>();
  reads = 0;
  constructor(initial: Record<string, number>, private readonly latencyMs = 2) {
    for (const [sku, qty] of Object.entries(initial)) this.stock.set(sku, qty);
  }
  async get(sku: string): Promise<number> {
    this.reads++;
    await new Promise((r) => setTimeout(r, this.latencyMs));
    return this.stock.get(sku) ?? 0;
  }
  async set(sku: string, qty: number): Promise<void> {
    await new Promise((r) => setTimeout(r, this.latencyMs));
    this.stock.set(sku, qty);
  }
}

/** Version BUGGÉE : lis-la et comprends pourquoi elle survend. */
export class BuggyInventoryService {
  constructor(private readonly repo: InMemoryStockRepo) {}
  async reserve(sku: string, qty: number): Promise<number> {
    const current = await this.repo.get(sku); // ← un autre reserve() peut lire la même valeur ici…
    if (current < qty) throw new OutOfStockError(`Stock insuffisant pour ${sku}`);
    await this.repo.set(sku, current - qty); // ← …et écrire par-dessus.
    return current - qty;
  }
}
