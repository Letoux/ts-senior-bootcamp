// 09 — Remplace chaque TODO par la valeur que tu prédis (string, number, boolean ou tableau).
// Réponds SANS exécuter le code. Lance ensuite : npm run check -- 09
import type { QuestionId } from "./questions.js";

export const TODO = Symbol("TODO");

export const answers: Record<QuestionId, unknown> = {
  q01: TODO, // [] + {}
  q02: TODO, // 0.1 + 0.2 === 0.3
  q03: TODO, // NaN === NaN
  q04: TODO, // typeof null
  q05: TODO, // "5" * "2"
  q06: TODO, // "5" + 2
  q07: TODO, // [1, 2] + [3]
  q08: TODO, // null == undefined
  q09: TODO, // null == 0
  q10: TODO, // "" == 0
  q11: TODO, // [10, 1, 2].sort()
  q12: TODO, // parseInt("08abc")
  q13: TODO, // Number("")
  q14: TODO, // Number.MAX_SAFE_INTEGER + 2   (écris le nombre exact affiché)
  q15: TODO, // typeof NaN
  q16: TODO, // [] == false
  q17: TODO, // Math.max()
  q18: TODO, // Object.is(0, -0)
};
