// 09 — Coercion et nombres. Lance : npm run check -- 09

/** "12" → 1200, "12.3" → 1230, "-0.05" → -5. RangeError si invalide ou plus de 2 décimales. */
export function toCents(euros: string): number {
  throw new Error("TODO");
}

/** 1230 → "12.30", -5 → "-0.05", 0 → "0.00". RangeError si non entier. */
export function formatCents(cents: number): string {
  throw new Error("TODO");
}

/** Additionne des montants en euros (strings) sans erreur d'arrondi. */
export function sumEuros(...amounts: string[]): string {
  throw new Error("TODO");
}

/** Comparaison de flottants avec tolérance relative (par défaut 1e-9). */
export function nearlyEqual(a: number, b: number, relTol = 1e-9): boolean {
  throw new Error("TODO");
}

/** Comme parseInt(s, 10) mais strict : " 42 " → 42, "+7" → 7 ; "08abc", "1e3", "", "4.0", hors entiers sûrs → RangeError. */
export function strictParseInt(s: string): number {
  throw new Error("TODO");
}
