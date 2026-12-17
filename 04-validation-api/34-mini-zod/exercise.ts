// 34 — Mini-Zod. Lance : npm run check -- 34
// Squelette volontairement minimal : l'architecture est à toi (voir les indices).

export type Path = (string | number)[];
export interface Issue {
  path: Path;
  message: string;
}

export class ParseError extends Error {
  constructor(readonly issues: Issue[]) {
    super("TODO");
  }
}

export type SafeParseResult<T> = { success: true; data: T } | { success: false; issues: Issue[] };

export abstract class Schema<T> {
  parse(input: unknown): T {
    throw new Error("TODO");
  }
  safeParse(input: unknown): SafeParseResult<T> {
    throw new Error("TODO");
  }
  optional(): Schema<T | undefined> {
    throw new Error("TODO");
  }
  refine(check: (value: T) => boolean, message: string): Schema<T> {
    throw new Error("TODO");
  }
}

export type Infer<S> = unknown;

export const z = {
  string(): Schema<string> {
    throw new Error("TODO");
  },
  number(): Schema<number> {
    throw new Error("TODO");
  },
  boolean(): Schema<boolean> {
    throw new Error("TODO");
  },
  literal(value: string | number | boolean): Schema<unknown> {
    throw new Error("TODO");
  },
  array(item: Schema<unknown>): Schema<unknown[]> {
    throw new Error("TODO");
  },
  object(shape: Record<string, Schema<unknown>>): Schema<object> {
    throw new Error("TODO");
  },
  union(...options: Schema<unknown>[]): Schema<unknown> {
    throw new Error("TODO");
  },
};
