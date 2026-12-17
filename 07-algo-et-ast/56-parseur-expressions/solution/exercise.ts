// 56 — Parseur d'expressions : solution type.

export type Token = { type: "number" | "ident" | "op" | "lparen" | "rparen" | "comma" | "eof"; value: string; pos: number };

export type BinOp = "+" | "-" | "*" | "/" | "%" | "^";
export type Expr =
  | { type: "num"; value: number }
  | { type: "var"; name: string }
  | { type: "neg"; arg: Expr }
  | { type: "bin"; op: BinOp; left: Expr; right: Expr }
  | { type: "call"; fn: string; args: Expr[] };

export interface Env {
  vars?: Record<string, number>;
  fns?: Record<string, (...args: number[]) => number>;
}

export class ParseError extends Error {
  override readonly name = "ParseError";
  constructor(
    message: string,
    readonly position: number,
  ) {
    super(message);
  }
}
export class EvaluationError extends Error {
  override readonly name = "EvaluationError";
}

// ---------- Tokenizer ----------
// Regex « collante » (y) : ne correspond qu'à partir de lastIndex.
const TOKEN_RE = /(\d+\.?\d*|\.\d+)|([A-Za-z_]\w*)|([-+*/%^])|(\()|(\))|(,)/y;

export function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let pos = 0;
  for (;;) {
    while (pos < src.length && /\s/.test(src.charAt(pos))) pos++;
    if (pos >= src.length) break;
    TOKEN_RE.lastIndex = pos;
    const m = TOKEN_RE.exec(src);
    if (!m) throw new ParseError(`Caractère inattendu "${src.charAt(pos)}" à la position ${pos}`, pos);
    const [text, num, ident, op] = m;
    const type: Token["type"] =
      num !== undefined ? "number" : ident !== undefined ? "ident" : op !== undefined ? "op" : text === "(" ? "lparen" : text === ")" ? "rparen" : "comma";
    tokens.push({ type, value: text, pos });
    pos = TOKEN_RE.lastIndex;
  }
  tokens.push({ type: "eof", value: "", pos: src.length });
  return tokens;
}

// ---------- Parseur à descente récursive ----------
class Parser {
  #i = 0;
  constructor(private readonly tokens: Token[]) {}

  peek(): Token {
    return this.tokens[this.#i] ?? { type: "eof", value: "", pos: 0 };
  }
  next(): Token {
    const t = this.peek();
    this.#i++;
    return t;
  }
  unexpected(t: Token): ParseError {
    return t.type === "eof"
      ? new ParseError("Fin d'expression inattendue", t.pos)
      : new ParseError(`Jeton inattendu "${t.value}" à la position ${t.pos}`, t.pos);
  }
  isOp(...ops: string[]): boolean {
    const t = this.peek();
    return t.type === "op" && ops.includes(t.value);
  }

  // expr := term (("+" | "-") term)*
  expr(): Expr {
    let left = this.term();
    while (this.isOp("+", "-")) {
      const op = this.next().value as BinOp;
      left = { type: "bin", op, left, right: this.term() };
    }
    return left;
  }
  // term := unary (("*" | "/" | "%") unary)*
  term(): Expr {
    let left = this.unary();
    while (this.isOp("*", "/", "%")) {
      const op = this.next().value as BinOp;
      left = { type: "bin", op, left, right: this.unary() };
    }
    return left;
  }
  // unary := "-" unary | power
  unary(): Expr {
    if (this.isOp("-")) {
      this.next();
      return { type: "neg", arg: this.unary() };
    }
    return this.power();
  }
  // power := primary ("^" unary)?     (associatif à droite)
  power(): Expr {
    const base = this.primary();
    if (this.isOp("^")) {
      this.next();
      return { type: "bin", op: "^", left: base, right: this.unary() };
    }
    return base;
  }
  // primary := NUMBER | IDENT | IDENT "(" args? ")" | "(" expr ")"
  primary(): Expr {
    const t = this.next();
    switch (t.type) {
      case "number":
        return { type: "num", value: Number(t.value) };
      case "ident":
        if (this.peek().type !== "lparen") return { type: "var", name: t.value };
        this.next();
        return { type: "call", fn: t.value, args: this.args() };
      case "lparen": {
        const e = this.expr();
        this.closeParen();
        return e;
      }
      default:
        throw this.unexpected(t);
    }
  }
  args(): Expr[] {
    const args: Expr[] = [];
    if (this.peek().type === "rparen") {
      this.next();
      return args;
    }
    args.push(this.expr());
    while (this.peek().type === "comma") {
      this.next();
      args.push(this.expr());
    }
    this.closeParen();
    return args;
  }
  closeParen(): void {
    const t = this.peek();
    if (t.type !== "rparen") throw new ParseError(`Parenthèse fermante attendue à la position ${t.pos}`, t.pos);
    this.next();
  }
}

export function parse(src: string): Expr {
  const p = new Parser(tokenize(src));
  const e = p.expr();
  const rest = p.peek();
  if (rest.type !== "eof") throw p.unexpected(rest);
  return e;
}

// ---------- Évaluation ----------
export function evaluate(expr: Expr, env: Env = {}): number {
  switch (expr.type) {
    case "num":
      return expr.value;
    case "var": {
      const v = env.vars?.[expr.name];
      if (v === undefined) throw new EvaluationError(`Variable inconnue : ${expr.name}`);
      return v;
    }
    case "neg":
      return -evaluate(expr.arg, env);
    case "call": {
      const fn = env.fns?.[expr.fn];
      if (!fn) throw new EvaluationError(`Fonction inconnue : ${expr.fn}`);
      return fn(...expr.args.map((a) => evaluate(a, env)));
    }
    case "bin": {
      const l = evaluate(expr.left, env);
      const r = evaluate(expr.right, env);
      switch (expr.op) {
        case "+":
          return l + r;
        case "-":
          return l - r;
        case "*":
          return l * r;
        case "/":
        case "%":
          if (r === 0) throw new EvaluationError("Division par zéro");
          return expr.op === "/" ? l / r : l % r;
        case "^":
          return l ** r;
      }
    }
  }
}

export function show(expr: Expr): string {
  switch (expr.type) {
    case "num":
      return String(expr.value);
    case "var":
      return expr.name;
    case "neg":
      return `(-${show(expr.arg)})`;
    case "call":
      return `${expr.fn}(${expr.args.map(show).join(", ")})`;
    case "bin":
      return `(${show(expr.left)} ${expr.op} ${show(expr.right)})`;
  }
}
