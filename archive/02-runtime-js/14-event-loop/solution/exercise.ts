// 14 — Event loop : solution type.

export function yieldToEventLoop(): Promise<void> {
  // setTimeout(0) passe par la phase « timers » : les timers déjà programmés passent avant nous.
  // (Promise.resolve() ou queueMicrotask NE rendraient PAS la main : ce sont des microtâches.)
  return new Promise((resolve) => setTimeout(resolve, 0));
}

export async function processInChunks<T, R>(items: readonly T[], fn: (item: T) => R, chunkSize = 1000): Promise<R[]> {
  if (!Number.isInteger(chunkSize) || chunkSize < 1) throw new RangeError(`chunkSize invalide : ${chunkSize}`);
  const results: R[] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    if (i > 0) await yieldToEventLoop();
    for (const item of items.slice(i, i + chunkSize)) results.push(fn(item));
  }
  return results;
}
