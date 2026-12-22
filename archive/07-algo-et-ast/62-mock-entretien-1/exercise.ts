// 62 — Entretien blanc : file de jobs. ⏱ 45 min. Lance : npm run check -- 62

export class CancelledError extends Error {
  override readonly name = "CancelledError";
}

export interface JobHandle<T> {
  readonly id: string;
  readonly result: Promise<T>;
  cancel(): boolean;
}

export interface JobQueue {
  add<T>(fn: (signal: AbortSignal, attempt: number) => Promise<T>, options?: { priority?: number }): JobHandle<T>;
  stats(): { pending: number; running: number; completed: number; failed: number; cancelled: number };
  onIdle(): Promise<void>;
}

export function createJobQueue(options: { concurrency: number; maxRetries?: number; retryDelayMs?: number }): JobQueue {
  throw new Error("TODO");
}
