// 18 — Retry avec backoff : solution type.

export interface RetryOptions {
  retries?: number;
  baseMs?: number;
  factor?: number;
  maxMs?: number;
  jitter?: "none" | "full";
  random?: () => number;
  shouldRetry?: (error: unknown, attempt: number) => boolean;
  onRetry?: (error: unknown, attempt: number, delayMs: number) => void;
  signal?: AbortSignal;
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    if (!signal) {
      setTimeout(resolve, ms);
      return;
    }
    const s = signal;
    const onAbort = () => {
      clearTimeout(timer);
      reject(s.reason);
    };
    const timer = setTimeout(() => {
      s.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    s.addEventListener("abort", onAbort, { once: true });
  });
}

export async function retry<T>(fn: (attempt: number) => Promise<T>, options: RetryOptions = {}): Promise<T> {
  const {
    retries = 3,
    baseMs = 100,
    factor = 2,
    maxMs = 10_000,
    jitter = "none",
    random = Math.random,
    shouldRetry = () => true,
    onRetry,
    signal,
  } = options;

  for (let attempt = 1; ; attempt++) {
    signal?.throwIfAborted();
    try {
      return await fn(attempt);
    } catch (error) {
      if (attempt > retries || !shouldRetry(error, attempt)) throw error;
      const exp = Math.min(maxMs, baseMs * factor ** (attempt - 1));
      const delay = jitter === "full" ? random() * exp : exp;
      onRetry?.(error, attempt, delay);
      await sleep(delay, signal);
    }
  }
}
