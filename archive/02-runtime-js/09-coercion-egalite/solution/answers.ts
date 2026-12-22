// 09 — Réponses (solution type). Les explications sont dans NOTES.md.
import type { QuestionId } from "./questions.js";

export const TODO = Symbol("TODO");

export const answers: Record<QuestionId, unknown> = {
  q01: "[object Object]", // [] + {}
  q02: false, // 0.1 + 0.2 === 0.3
  q03: false, // NaN === NaN
  q04: "object", // typeof null
  q05: 10, // "5" * "2"
  q06: "52", // "5" + 2
  q07: "1,23", // [1, 2] + [3]
  q08: true, // null == undefined
  q09: false, // null == 0
  q10: true, // "" == 0
  q11: [1, 10, 2], // [10, 1, 2].sort()
  q12: 8, // parseInt("08abc")
  q13: 0, // Number("")
  q14: 9007199254740992, // Number.MAX_SAFE_INTEGER + 2   (écris le nombre exact affiché)
  q15: "number", // typeof NaN
  q16: true, // [] == false
  q17: Number.NEGATIVE_INFINITY, // Math.max()
  q18: false, // Object.is(0, -0)
};
