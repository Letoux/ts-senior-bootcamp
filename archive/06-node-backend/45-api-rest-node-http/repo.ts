// Dépôt en mémoire FOURNI (NE PAS MODIFIER).

export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: string; // ISO
}

export class InMemoryTaskRepository {
  readonly #tasks = new Map<string, Task>();
  #seq = 0;
  constructor(private readonly now: () => Date = () => new Date()) {}

  async list(filter: { done?: boolean }, limit: number, offset: number): Promise<{ items: Task[]; total: number }> {
    const all = [...this.#tasks.values()].filter((t) => filter.done === undefined || t.done === filter.done);
    return { items: all.slice(offset, offset + limit), total: all.length };
  }
  async findById(id: string): Promise<Task | undefined> {
    return this.#tasks.get(id);
  }
  async findByTitle(title: string): Promise<Task | undefined> {
    return [...this.#tasks.values()].find((t) => t.title.toLowerCase() === title.toLowerCase());
  }
  async create(data: { title: string; done: boolean }): Promise<Task> {
    const task: Task = { id: String(++this.#seq), ...data, createdAt: this.now().toISOString() };
    this.#tasks.set(task.id, task);
    return task;
  }
  async update(id: string, patch: Partial<Pick<Task, "title" | "done">>): Promise<Task | undefined> {
    const t = this.#tasks.get(id);
    if (!t) return undefined;
    const updated = { ...t, ...patch };
    this.#tasks.set(id, updated);
    return updated;
  }
  async delete(id: string): Promise<boolean> {
    return this.#tasks.delete(id);
  }
}
