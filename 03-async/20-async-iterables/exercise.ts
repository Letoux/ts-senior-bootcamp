// 20 — Itérables asynchrones. Lance : npm run check -- 20

export interface Page<T> {
  items: T[];
  nextCursor: string | null;
}

export async function* paginate<T>(fetchPage: (cursor?: string) => Promise<Page<T>>): AsyncGenerator<T> {
  throw new Error("TODO");
}

export async function* takeAsync<T>(source: AsyncIterable<T>, n: number): AsyncGenerator<T> {
  throw new Error("TODO");
}

export async function* batch<T>(source: AsyncIterable<T>, size: number): AsyncGenerator<T[]> {
  throw new Error("TODO");
}

export async function* mapAsync<T, R>(
  source: AsyncIterable<T>,
  fn: (item: T) => Promise<R>,
  concurrency = 1,
): AsyncGenerator<R> {
  throw new Error("TODO");
}

export async function collect<T>(source: AsyncIterable<T>): Promise<T[]> {
  throw new Error("TODO");
}
