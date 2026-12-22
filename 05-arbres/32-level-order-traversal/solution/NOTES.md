# Notes — 32 Binary Tree Level Order Traversal

- **Complexité** : O(n) en temps et en mémoire.
- **Piège** : une file avec `queue.shift()` marche, mais `shift` est en O(n). Un tableau par niveau évite le problème.
