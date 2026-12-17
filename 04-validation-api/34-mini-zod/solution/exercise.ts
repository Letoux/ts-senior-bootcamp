// 34 — Mini-Zod : solution type.

export type Path = (string | number)[];
export interface Issue {
  path: Path;
  message: string;
}

export class ParseError extends Error {
  override readonly name = "ParseError";
  constructor(readonly issues: Issue[]) {
    super(issues.map((i) => `${i.path.join(".") || "(racine)"} : ${i.message}`).join("\n"));
  }
}

export type SafeParseResult<T> = { success: true; data: T } | { success: false; issues: Issue[] };
type ParseResult<T> = { ok: true; value: T } | { ok: false; issues: Issue[] };

const ok = <T>(value: T): ParseResult<T> => ({ ok: true, value });
const fail = (path: Path, message: string): ParseResult<never> => ({ ok: false, issues: [{ path, message }] });

export abstract class Schema<T> {
  /** Cœur de chaque schéma : valide `input` situé à `path`. */
  abstract _parse(input: unknown, path: Path): ParseResult<T>;

  parse(input: unknown): T {
    const r = this._parse(input, []);
    if (!r.ok) throw new ParseError(r.issues);
    return r.value;
  }

  safeParse(input: unknown): SafeParseResult<T> {
    const r = this._parse(input, []);
    return r.ok ? { success: true, data: r.value } : { success: false, issues: r.issues };
  }

  optional(): Schema<T | undefined> {
    return new OptionalSchema(this);
  }

  refine(check: (value: T) => boolean, message: string): Schema<T> {
    return new RefinedSchema(this, check, message);
  }
}

class OptionalSchema<T> extends Schema<T | undefined> {
  constructor(private readonly inner: Schema<T>) {
    super();
  }
  _parse(input: unknown, path: Path): ParseResult<T | undefined> {
    return input === undefined ? ok(undefined) : this.inner._parse(input, path);
  }
}

class RefinedSchema<T> extends Schema<T> {
  constructor(
    private readonly inner: Schema<T>,
    private readonly check: (value: T) => boolean,
    private readonly message: string,
  ) {
    super();
  }
  _parse(input: unknown, path: Path): ParseResult<T> {
    const r = this.inner._parse(input, path);
    if (!r.ok) return r; // on ne raffine que ce qui est déjà valide
    return this.check(r.value) ? r : fail(path, this.message);
  }
}

/** Schéma « primitif » défini par un type guard. */
class GuardSchema<T> extends Schema<T> {
  constructor(
    private readonly guard: (x: unknown) => x is T,
    private readonly message: string,
  ) {
    super();
  }
  _parse(input: unknown, path: Path): ParseResult<T> {
    return this.guard(input) ? ok(input) : fail(path, this.message);
  }
}

class ArraySchema<T> extends Schema<T[]> {
  constructor(private readonly item: Schema<T>) {
    super();
  }
  _parse(input: unknown, path: Path): ParseResult<T[]> {
    if (!Array.isArray(input)) return fail(path, "Tableau attendu");
    const out: T[] = [];
    const issues: Issue[] = [];
    input.forEach((el: unknown, i) => {
      const r = this.item._parse(el, [...path, i]);
      if (r.ok) out.push(r.value);
      else issues.push(...r.issues);
    });
    return issues.length ? { ok: false, issues } : ok(out);
  }
}

type Shape = Record<string, Schema<unknown>>;
type Simplify<T> = { [K in keyof T]: T[K] } & {};
type OptionalKeys<S extends Shape> = { [K in keyof S]: undefined extends Infer<S[K]> ? K : never }[keyof S];
export type ObjectOutput<S extends Shape> = Simplify<
  { [K in Exclude<keyof S, OptionalKeys<S>>]: Infer<S[K]> } & { [K in OptionalKeys<S>]?: Infer<S[K]> }
>;

class ObjectSchema<S extends Shape> extends Schema<ObjectOutput<S>> {
  constructor(private readonly shape: S) {
    super();
  }
  _parse(input: unknown, path: Path): ParseResult<ObjectOutput<S>> {
    if (typeof input !== "object" || input === null || Array.isArray(input)) return fail(path, "Objet attendu");
    const record = input as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    const issues: Issue[] = [];
    for (const [key, schema] of Object.entries(this.shape)) {
      const present = key in record;
      const r = schema._parse(present ? record[key] : undefined, [...path, key]);
      if (r.ok) {
        if (present) out[key] = r.value; // une clé absente le reste
      } else if (!present) {
        issues.push({ path: [...path, key], message: "Requis" });
      } else {
        issues.push(...r.issues);
      }
    }
    // `out` a été construit clé par clé à partir de `shape` : il a la forme ObjectOutput<S>.
    return issues.length ? { ok: false, issues } : ok(out as ObjectOutput<S>);
  }
}

class UnionSchema<T> extends Schema<T> {
  constructor(private readonly options: readonly Schema<T>[]) {
    super();
  }
  _parse(input: unknown, path: Path): ParseResult<T> {
    for (const option of this.options) {
      const r = option._parse(input, path);
      if (r.ok) return r;
    }
    return fail(path, "Aucune variante ne correspond");
  }
}

class LiteralSchema<const V extends string | number | boolean> extends Schema<V> {
  constructor(private readonly expected: V) {
    super();
  }
  _parse(input: unknown, path: Path): ParseResult<V> {
    return input === this.expected ? ok(this.expected) : fail(path, `Valeur attendue : ${JSON.stringify(this.expected)}`);
  }
}

export type Infer<S> = S extends Schema<infer T> ? T : never;

export const z = {
  string: (): Schema<string> => new GuardSchema((x): x is string => typeof x === "string", "Chaîne attendue"),
  number: (): Schema<number> =>
    new GuardSchema((x): x is number => typeof x === "number" && Number.isFinite(x), "Nombre attendu"),
  boolean: (): Schema<boolean> => new GuardSchema((x): x is boolean => typeof x === "boolean", "Booléen attendu"),
  literal: <const V extends string | number | boolean>(value: V): Schema<V> => new LiteralSchema(value),
  array: <T>(item: Schema<T>): Schema<T[]> => new ArraySchema(item),
  object: <S extends Shape>(shape: S): Schema<ObjectOutput<S>> => new ObjectSchema(shape),
  union: <const O extends readonly Schema<unknown>[]>(...options: O): Schema<Infer<O[number]>> =>
    new UnionSchema(options as readonly Schema<Infer<O[number]>>[]),
};
