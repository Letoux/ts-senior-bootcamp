// 20 — Itérables asynchrones : solution type.

export interface Page<T> {
  items: T[];
  nextCursor: string | null;
}

export async function* paginate<T>(fetchPage: (cursor?: string) => Promise<Page<T>>): AsyncGenerator<T> {
  let cursor: string | undefined;
  do {
    const page = await fetchPage(cursor);
    yield* page.items; // la page suivante n'est demandée que quand celle-ci est consommée
    cursor = page.nextCursor ?? undefined;
  } while (cursor !== undefined);
}

export async function* takeAsync<T>(source: AsyncIterable<T>, n: number): AsyncGenerator<T> {
  if (n <= 0) return;
  let count = 0;
  for await (const x of source) {
    yield x;
    if (++count >= n) return; // ferme la source (appelle son return())
  }
}

export async function* batch<T>(source: AsyncIterable<T>, size: number): AsyncGenerator<T[]> {
  if (!Number.isInteger(size) || size < 1) throw new RangeError(`size invalide : ${size}`);
  let current: T[] = [];
  for await (const x of source) {
    current.push(x);
    if (current.length === size) {
      yield current;
      current = [];
    }
  }
  if (current.length > 0) yield current;
}

export async function* mapAsync<T, R>(
  source: AsyncIterable<T>,
  fn: (item: T) => Promise<R>,
  concurrency = 1,
): AsyncGenerator<R> {
  if (!Number.isInteger(concurrency) || concurrency < 1) throw new RangeError(`concurrency invalide : ${concurrency}`);
  const inFlight: Promise<R>[] = [];
  for await (const item of source) {
    const p = fn(item);
    p.catch(() => undefined); // évite un « unhandled rejection » si on ne l'attend pas encore
    inFlight.push(p);
    if (inFlight.length >= concurrency) yield await (inFlight.shift() as Promise<R>);
  }
  while (inFlight.length > 0) yield await (inFlight.shift() as Promise<R>);
}

export async function collect<T>(source: AsyncIterable<T>): Promise<T[]> {
  const out: T[] = [];
  for await (const x of source) out.push(x);
  return out;
}
