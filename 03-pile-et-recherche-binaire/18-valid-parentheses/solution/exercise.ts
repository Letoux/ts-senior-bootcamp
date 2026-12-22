// 18 — Valid Parentheses : solution type.
export function isValid(s: string): boolean {
  const pairs = new Map([
    [")", "("],
    ["]", "["],
    ["}", "{"],
  ]);
  const stack: string[] = [];
  for (const c of s) {
    const open = pairs.get(c);
    if (open === undefined) stack.push(c);
    else if (stack.pop() !== open) return false;
  }
  return stack.length === 0;
}
