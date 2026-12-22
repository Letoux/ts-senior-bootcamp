// 33 — Validate Binary Search Tree : solution type.
import { TreeNode } from "../../../scripts/structures.js";

export function isValidBST(root: TreeNode | null): boolean {
  const valid = (node: TreeNode | null, min: number, max: number): boolean => {
    if (node === null) return true;
    if (node.val <= min || node.val >= max) return false;
    return valid(node.left, min, node.val) && valid(node.right, node.val, max);
  };
  return valid(root, -Infinity, Infinity);
}
