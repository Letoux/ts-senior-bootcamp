// 34 — Lowest Common Ancestor of a BST : solution type.
import { TreeNode } from "../../../scripts/structures.js";

export function lowestCommonAncestor(root: TreeNode | null, p: number, q: number): number | null {
  let node = root;
  while (node) {
    if (p < node.val && q < node.val) node = node.left;
    else if (p > node.val && q > node.val) node = node.right;
    else return node.val;
  }
  return null;
}
