// 29 — Maximum Depth of Binary Tree : solution type.
import { TreeNode } from "../../../scripts/structures.js";

export function maxDepth(root: TreeNode | null): number {
  if (root === null) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}
