# Notes — 16 Longest Substring Without Repeating Characters

- **Complexité** : O(n) en temps, O(k) en mémoire, avec k le nombre de caractères distincts.
- **Piège** : `left` ne doit jamais reculer. C'est le rôle de `previous >= left`, testé par `"abba"`.
