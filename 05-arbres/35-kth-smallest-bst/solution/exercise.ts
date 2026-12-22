// 35 — Kth Smallest Element in a BST : solution type.
import { TreeNode } from "../../../scripts/structures.js";

export function kthSmallest(root: TreeNode | null, k: number): number {
  const stack: TreeNode[] = [];
  let node = root;
  let remaining = k;
  while (node || stack.length > 0) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    const current = stack.pop()!;
    remaining--;
    if (remaining === 0) return current.val;
    node = current.right;
  }
  throw new RangeError("k dépasse la taille de l'arbre");
}
