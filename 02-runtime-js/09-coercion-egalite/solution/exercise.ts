// 09 — Coercion et nombres : solution type.

const EUROS = /^(-)?(\d+)(?:\.(\d{1,2}))?$/;

export function toCents(euros: string): number {
  const m = EUROS.exec(euros.trim());
  if (!m) throw new RangeError(`Montant invalide : "${euros}"`);
  const [, sign, units = "0", decimals = ""] = m;
  // On travaille en chaînes puis en entiers : jamais de `parseFloat(x) * 100`
  // (parseFloat("1.15") * 100 === 114.99999999999999).
  const cents = Number(units) * 100 + Number(decimals.padEnd(2, "0"));
  if (!Number.isSafeInteger(cents)) throw new RangeError(`Montant trop grand : "${euros}"`);
  return sign ? -cents : cents;
}

export function formatCents(cents: number): string {
  if (!Number.isInteger(cents)) throw new RangeError(`Centimes non entiers : ${cents}`);
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return `${sign}${Math.trunc(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
}

export function sumEuros(...amounts: string[]): string {
  return formatCents(amounts.reduce((sum, a) => sum + toCents(a), 0));
}

export function nearlyEqual(a: number, b: number, relTol = 1e-9): boolean {
  if (a === b) return true; // couvre les infinis égaux et 0 / -0
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false; // NaN, infinis différents
  return Math.abs(a - b) <= relTol * Math.max(Math.abs(a), Math.abs(b));
}

export function strictParseInt(s: string): number {
  const t = s.trim();
  if (!/^[+-]?\d+$/.test(t)) throw new RangeError(`Entier invalide : "${s}"`);
  const n = Number(t);
  if (!Number.isSafeInteger(n)) throw new RangeError(`Entier hors limites : "${s}"`);
  return n;
}
