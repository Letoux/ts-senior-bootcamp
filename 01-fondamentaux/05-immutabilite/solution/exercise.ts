// 05 — Immutabilité : solution type.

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

export const PRIORITIES = ["low", "medium", "high"] as const;
export type Priority = (typeof PRIORITIES)[number];

export function deepFreeze<T>(obj: T): T {
  if (typeof obj !== "object" || obj === null || Object.isFrozen(obj)) return obj;
  Object.freeze(obj); // d'abord : protège contre les cycles
  for (const value of Object.values(obj)) deepFreeze(value);
  return obj;
}

function withColumns(state: Board, patch: Record<string, readonly Task[]>): Board {
  return { ...state, version: state.version + 1, columns: { ...state.columns, ...patch } };
}

/** Applique `fn` à une tâche ; renvoie `state` inchangé si rien ne bouge. */
function updateTask(state: Board, column: string, id: string, fn: (t: Task) => Task): Board {
  const tasks = state.columns[column];
  if (!tasks) return state;
  const index = tasks.findIndex((t) => t.id === id);
  const current = tasks[index];
  if (!current) return state;
  const next = fn(current);
  if (next === current) return state;
  return withColumns(state, { [column]: tasks.with(index, next) });
}

export function reducer(state: Board, action: Action): Board {
  switch (action.type) {
    case "add":
      return withColumns(state, { [action.column]: [...(state.columns[action.column] ?? []), action.task] });
    case "toggle":
      return updateTask(state, action.column, action.id, (t) => ({ ...t, done: !t.done }));
    case "rename":
      return updateTask(state, action.column, action.id, (t) =>
        t.title === action.title ? t : { ...t, title: action.title },
      );
    case "tag":
      return updateTask(state, action.column, action.id, (t) =>
        t.tags.includes(action.tag) ? t : { ...t, tags: [...t.tags, action.tag] },
      );
    case "move": {
      const source = state.columns[action.from];
      const task = source?.find((t) => t.id === action.id);
      if (!source || !task || action.from === action.to) return state;
      return withColumns(state, {
        [action.from]: source.filter((t) => t !== task),
        [action.to]: [...(state.columns[action.to] ?? []), task],
      });
    }
    default: {
      const never: never = action;
      return never;
    }
  }
}
