// 62 — Entretien blanc : file de jobs. Solution type.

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

type State = "queued" | "retry-wait" | "running" | "completed" | "failed" | "cancelled";

interface Job {
  id: string;
  seq: number;
  priority: number;
  attempt: number;
  state: State;
  controller: AbortController;
  timer?: ReturnType<typeof setTimeout>;
  run: (signal: AbortSignal, attempt: number) => Promise<unknown>;
  resolve: (v: unknown) => void;
  reject: (e: unknown) => void;
}

export function createJobQueue({
  concurrency,
  maxRetries = 0,
  retryDelayMs = 0,
}: {
  concurrency: number;
  maxRetries?: number;
  retryDelayMs?: number;
}): JobQueue {
  if (!Number.isInteger(concurrency) || concurrency < 1) throw new RangeError(`concurrency invalide : ${concurrency}`);

  const jobs = new Map<string, Job>();
  let queue: Job[] = []; // jobs prêts, triés par priorité décroissante puis ordre d'arrivée
  let seq = 0;
  let running = 0;
  const counts = { completed: 0, failed: 0, cancelled: 0 };
  let idleWaiters: (() => void)[] = [];

  const enqueue = (job: Job) => {
    job.state = "queued";
    queue.push(job);
    queue.sort((a, b) => b.priority - a.priority || a.seq - b.seq);
  };

  const isIdle = () => running === 0 && [...jobs.values()].every((j) => j.state !== "queued" && j.state !== "retry-wait");

  const checkIdle = () => {
    if (!isIdle()) return;
    const waiters = idleWaiters;
    idleWaiters = [];
    for (const w of waiters) w();
  };

  const finish = (job: Job, state: "completed" | "failed" | "cancelled") => {
    job.state = state;
    counts[state]++;
    jobs.delete(job.id); // on ne garde pas les jobs terminés : pas de fuite mémoire
  };

  const pump = () => {
    while (running < concurrency) {
      const job = queue.shift();
      if (!job) break;
      start(job);
    }
    checkIdle();
  };

  const start = (job: Job) => {
    job.state = "running";
    job.attempt++;
    running++;
    Promise.resolve()
      .then(() => job.run(job.controller.signal, job.attempt)) // une exception synchrone devient un rejet
      .then(
        (value) => ({ ok: true as const, value }),
        (error: unknown) => ({ ok: false as const, error }),
      )
      .then((outcome) => {
        running--; // AVANT de régler la promesse : l'appelant voit des stats cohérentes
        if (job.state === "running") {
          if (outcome.ok) {
            finish(job, "completed");
            job.resolve(outcome.value);
          } else if (job.attempt <= maxRetries) {
            job.state = "retry-wait";
            job.timer = setTimeout(() => {
              job.timer = undefined;
              enqueue(job);
              pump();
            }, retryDelayMs);
          } else {
            finish(job, "failed");
            job.reject(outcome.error);
          }
        }
        pump();
      });
  };

  return {
    add<T>(fn: (signal: AbortSignal, attempt: number) => Promise<T>, options: { priority?: number } = {}): JobHandle<T> {
      let resolve!: (v: T) => void;
      let reject!: (e: unknown) => void;
      const result = new Promise<T>((res, rej) => {
        resolve = res;
        reject = rej;
      });
      const job: Job = {
        id: `job-${++seq}`,
        seq,
        priority: options.priority ?? 0,
        attempt: 0,
        state: "queued",
        controller: new AbortController(),
        run: fn,
        resolve: (v) => resolve(v as T),
        reject,
      };
      jobs.set(job.id, job);
      enqueue(job);
      queueMicrotask(pump); // laisse l'appelant ajouter plusieurs jobs avant de démarrer (priorités respectées)

      return {
        id: job.id,
        result,
        cancel: () => {
          if (job.state === "completed" || job.state === "failed" || job.state === "cancelled") return false;
          if (job.state === "queued") queue = queue.filter((j) => j !== job);
          if (job.timer) clearTimeout(job.timer);
          if (job.state === "running") job.controller.abort(new CancelledError("Job annulé"));
          finish(job, "cancelled");
          job.reject(new CancelledError("Job annulé"));
          queueMicrotask(pump);
          return true;
        },
      };
    },

    stats() {
      const all = [...jobs.values()];
      return {
        pending: all.filter((j) => j.state === "queued" || j.state === "retry-wait").length,
        running,
        ...counts,
      };
    },

    onIdle() {
      return new Promise<void>((resolve) => {
        idleWaiters.push(resolve);
        queueMicrotask(checkIdle);
      });
    },
  };
}
