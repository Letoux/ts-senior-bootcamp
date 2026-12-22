// Structures fournies par LeetCode, plus des conversions depuis / vers des tableaux.

export class ListNode {
  constructor(
    public val = 0,
    public next: ListNode | null = null,
  ) {}
}

export class TreeNode {
  constructor(
    public val = 0,
    public left: TreeNode | null = null,
    public right: TreeNode | null = null,
  ) {}
}

/** [1, 2, 3] → 1 → 2 → 3 */
export function listFrom(values: number[]): ListNode | null {
  return values.reduceRight<ListNode | null>((next, val) => new ListNode(val, next), null);
}

export function listToArray(head: ListNode | null): number[] {
  const out: number[] = [];
  const seen = new Set<ListNode>();
  for (let node = head; node; node = node.next) {
    if (seen.has(node)) throw new Error("La liste contient un cycle : un `next` pointe en arrière");
    seen.add(node);
    out.push(node.val);
  }
  return out;
}

/** Format LeetCode, niveau par niveau : [3, 9, 20, null, null, 15, 7] */
export function treeFrom(values: (number | null)[]): TreeNode | null {
  const [first, ...rest] = values;
  if (first === undefined || first === null) return null;
  const root = new TreeNode(first);
  const queue = [root];
  for (let i = 0, q = 0; i < rest.length; i += 2, q++) {
    const node = queue[q];
    if (!node) break;
    const left = rest[i];
    const right = rest[i + 1];
    if (left !== undefined && left !== null) queue.push((node.left = new TreeNode(left)));
    if (right !== undefined && right !== null) queue.push((node.right = new TreeNode(right)));
  }
  return root;
}

export function treeToArray(root: TreeNode | null): (number | null)[] {
  const out: (number | null)[] = [];
  const queue: (TreeNode | null)[] = [root];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    out.push(node ? node.val : null);
    if (node) queue.push(node.left, node.right);
  }
  while (out.length > 0 && out[out.length - 1] === null) out.pop();
  return out;
}
