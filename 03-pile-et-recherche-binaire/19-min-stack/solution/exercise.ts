// 19 — Min Stack : solution type.
export class MinStack {
  private items: { val: number; min: number }[] = [];

  push(val: number): void {
    const previous = this.items.at(-1);
    this.items.push({ val, min: previous ? Math.min(val, previous.min) : val });
  }

  pop(): void {
    this.items.pop();
  }

  top(): number {
    return this.items.at(-1)!.val;
  }

  getMin(): number {
    return this.items.at(-1)!.min;
  }
}
