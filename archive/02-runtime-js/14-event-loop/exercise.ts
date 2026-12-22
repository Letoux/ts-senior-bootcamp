// 14 — Event loop. Lance : npm run check -- 14

/** Rend la main à la boucle d'événements : la promesse se résout après les timers déjà programmés. */
export function yieldToEventLoop(): Promise<void> {
  throw new Error("TODO");
}

/**
 * Applique `fn` à chaque élément, par paquets de `chunkSize`, en rendant la main à la boucle
 * d'événements entre deux paquets pour ne pas bloquer le serveur.
 */
export async function processInChunks<T, R>(items: readonly T[], fn: (item: T) => R, chunkSize = 1000): Promise<R[]> {
  throw new Error("TODO");
}
