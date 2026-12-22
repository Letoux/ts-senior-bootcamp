# Notes — 30 Invert Binary Tree

- **Complexité** : O(n) en temps, O(h) en mémoire.
- **Alternative** : renvoyer un nouvel arbre, `new TreeNode(root.val, invertTree(root.right), invertTree(root.left))`. L'original reste intact, mais il faut O(n) de mémoire.
