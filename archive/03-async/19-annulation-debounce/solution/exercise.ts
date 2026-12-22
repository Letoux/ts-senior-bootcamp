// 19 — Annulation, debounce, throttle : solution type.

export class TimeoutError extends Error {
  override readonly name = "TimeoutError";
  constructor(readonly ms: number) {
    super(`Délai de ${ms} ms dépassé`);
  }
}

export async function runWithTimeout<T>(
  task: (signal: AbortSignal) => Promise<T>,
  ms: number,
  parentSignal?: AbortSignal,
): Promise<T> {
  parentSignal?.throwIfAborted();
  const controller = new AbortController();
  const onParentAbort = () => controller.abort(parentSignal?.reason);
  parentSignal?.addEventListener("abort", onParentAbort, { once: true });
  const timer = setTimeout(() => controller.abort(new TimeoutError(ms)), ms);

  // Promesse qui rejette dès que notre signal est annulé, même si la tâche ignore le signal.
  let onAbort: (() => void) | undefined;
  const aborted = new Promise<never>((_, reject) => {
    onAbort = () => reject(controller.signal.reason);
    controller.signal.addEventListener("abort", onAbort, { once: true });
  });

  try {
    return await Promise.race([task(controller.signal), aborted]);
  } finally {
    clearTimeout(timer);
    parentSignal?.removeEventListener("abort", onParentAbort);
    if (onAbort) controller.signal.removeEventListener("abort", onAbort);
  }
}

export interface Debounced<A extends unknown[]> {
  (...args: A): void;
  cancel(): void;
  flush(): void;
  pending(): boolean;
}

export function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  wait: number,
  options: { leading?: boolean; trailing?: boolean } = {},
): Debounced<A> {
  const { leading = false, trailing = true } = options;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pendingArgs: A | undefined; // arguments d'un appel « trailing » en attente

  const fire = () => {
    const args = pendingArgs;
    pendingArgs = undefined;
    if (args) fn(...args);
  };

  const debounced = (...args: A): void => {
    const isNewBurst = timer === undefined;
    clearTimeout(timer);
    if (leading && isNewBurst) fn(...args);
    else if (trailing) pendingArgs = args;
    timer = setTimeout(() => {
      timer = undefined;
      if (trailing) fire();
    }, wait);
  };

  return Object.assign(debounced, {
    cancel: () => {
      clearTimeout(timer);
      timer = undefined;
      pendingArgs = undefined;
    },
    flush: () => {
      clearTimeout(timer);
      timer = undefined;
      fire();
    },
    pending: () => pendingArgs !== undefined,
  });
}

export function throttle<A extends unknown[]>(fn: (...args: A) => void, wait: number): (...args: A) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let trailingArgs: A | undefined;

  const endWindow = () => {
    if (trailingArgs) {
      const args = trailingArgs;
      trailingArgs = undefined;
      fn(...args);
      timer = setTimeout(endWindow, wait); // l'appel différé ouvre une nouvelle fenêtre
    } else {
      timer = undefined;
    }
  };

  return (...args: A) => {
    if (timer === undefined) {
      fn(...args);
      timer = setTimeout(endWindow, wait);
    } else {
      trailingArgs = args;
    }
  };
}
