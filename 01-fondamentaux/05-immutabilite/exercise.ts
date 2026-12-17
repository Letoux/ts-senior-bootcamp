// 05 — Immutabilité. Lance : npm run check -- 05

export interface Task {
  readonly id: string;
  readonly title: string;
  readonly done: boolean;
  readonly tags: readonly string[];
}

export interface Board {
  readonly columns: Readonly<Record<string, readonly Task[]>>;
  readonly version: number;
}

export type Action =
  | { type: "add"; column: string; task: Task }
  | { type: "toggle"; column: string; id: string }
  | { type: "rename"; column: string; id: string; title: string }
  | { type: "tag"; column: string; id: string; tag: string }
  | { type: "move"; from: string; to: string; id: string };

// TODO : un tuple `as const` contenant "low", "medium", "high"
export const PRIORITIES = [] as const;
// TODO : dérive le type depuis PRIORITIES
export type Priority = unknown;

export function deepFreeze<T>(obj: T): T {
  throw new Error("TODO");
}

export function reducer(state: Board, action: Action): Board {
  throw new Error("TODO");
}
