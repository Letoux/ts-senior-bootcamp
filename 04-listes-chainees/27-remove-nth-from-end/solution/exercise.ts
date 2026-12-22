// 27 — Remove Nth Node From End of List : solution type.
import { ListNode } from "../../../scripts/structures.js";

export function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);
  let lead: ListNode | null = head;
  for (let i = 0; i < n; i++) lead = lead?.next ?? null;
  let before = dummy;
  while (lead && before.next) {
    lead = lead.next;
    before = before.next;
  }
  before.next = before.next?.next ?? null;
  return dummy.next;
}
