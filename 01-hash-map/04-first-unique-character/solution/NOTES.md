# Notes — 04 First Unique Character

- **Complexité** : O(n), deux passages.
- **Piège** : `s.indexOf(c) === s.lastIndexOf(c)` marche, mais chaque appel parcourt la chaîne : O(n²) dans le pire cas.
