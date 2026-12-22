// 24 — Reverse Linked List : solution type.
import { ListNode } from "../../../scripts/structures.js";

export function reverseList(head: ListNode | null): ListNode | null {
  let previous: ListNode | null = null;
  let node = head;
  while (node) {
    const next: ListNode | null = node.next;
    node.next = previous;
    previous = node;
    node = next;
  }
  return previous;
}
