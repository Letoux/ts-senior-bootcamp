import { describe, expect, it } from "vitest";
import { expectNoCheats, source } from "../../scripts/test-helpers.js";
import { ListNode, listFrom } from "../../scripts/structures.js";
import { hasCycle } from "./exercise.js";

describe("Linked List Cycle", () => {
  it("détecte un cycle au milieu de la liste", () => {
    const last = new ListNode(-4);
    const second = new ListNode(2, new ListNode(0, last));
    last.next = second;
    expect(hasCycle(new ListNode(3, second))).toBe(true);
  });
  it("détecte un nœud qui pointe sur lui-même", () => {
    const node = new ListNode(1);
    node.next = node;
    expect(hasCycle(node)).toBe(true);
  });
  it("renvoie false sans cycle, même avec des valeurs répétées", () => {
    expect(hasCycle(listFrom([1, 1, 1]))).toBe(false);
    expect(hasCycle(listFrom([1]))).toBe(false);
    expect(hasCycle(null)).toBe(false);
  });
  it("n'utilise ni any ni @ts-ignore", () => expectNoCheats(source(import.meta.dirname)));
});
