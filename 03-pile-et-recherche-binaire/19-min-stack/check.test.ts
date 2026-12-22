import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { MinStack } from "./exercise.js";

describe("Min Stack", () => {
  it("suit l'exemple de l'énoncé", () => {
    const stack = new MinStack();
    stack.push(-2);
    stack.push(0);
    stack.push(-3);
    expect(stack.getMin()).toBe(-3);
    stack.pop();
    expect(stack.top()).toBe(0);
    expect(stack.getMin()).toBe(-2);
  });
  it("gère un minimum présent deux fois", () => {
    const stack = new MinStack();
    stack.push(1);
    stack.push(1);
    stack.pop();
    expect(stack.getMin()).toBe(1);
  });
  it("repart de zéro quand la pile a été vidée", () => {
    const stack = new MinStack();
    stack.push(1);
    stack.pop();
    stack.push(5);
    expect(stack.getMin()).toBe(5);
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
