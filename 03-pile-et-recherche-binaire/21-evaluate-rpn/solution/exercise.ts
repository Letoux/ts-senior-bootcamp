// 21 — Evaluate Reverse Polish Notation : solution type.
export function evalRPN(tokens: string[]): number {
  const operations = new Map<string, (a: number, b: number) => number>([
    ["+", (a, b) => a + b],
    ["-", (a, b) => a - b],
    ["*", (a, b) => a * b],
    ["/", (a, b) => Math.trunc(a / b)],
  ]);
  const stack: number[] = [];
  for (const token of tokens) {
    const operation = operations.get(token);
    if (operation) {
      const b = stack.pop()!;
      const a = stack.pop()!;
      stack.push(operation(a, b));
    } else {
      stack.push(Number(token));
    }
  }
  return stack.pop()!;
}
