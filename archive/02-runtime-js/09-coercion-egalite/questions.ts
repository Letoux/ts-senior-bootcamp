// Les expressions du quiz (NE PAS MODIFIER). Elles sont évaluées en JavaScript pur par la moulinette.
export const QUESTIONS = {
  q01: "[] + {}",
  q02: "0.1 + 0.2 === 0.3",
  q03: "NaN === NaN",
  q04: "typeof null",
  q05: '"5" * "2"',
  q06: '"5" + 2',
  q07: "[1, 2] + [3]",
  q08: "null == undefined",
  q09: "null == 0",
  q10: '"" == 0',
  q11: "[10, 1, 2].sort()",
  q12: 'parseInt("08abc")',
  q13: 'Number("")',
  q14: "Number.MAX_SAFE_INTEGER + 2",
  q15: "typeof NaN",
  q16: "[] == false",
  q17: "Math.max()",
  q18: "Object.is(0, -0)",
} as const;

export type QuestionId = keyof typeof QUESTIONS;
