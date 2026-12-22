// 30 — Invert Binary Tree : solution type.
import { TreeNode } from "../../../scripts/structures.js";

export function invertTree(root: TreeNode | null): TreeNode | null {
  if (root === null) return null;
  const left = invertTree(root.left);
  root.left = invertTree(root.right);
  root.right = left;
  return root;
}
