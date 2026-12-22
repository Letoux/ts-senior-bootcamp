# Notes — 47 Subsets

- **Complexité** : O(n · 2ⁿ) : il y a 2ⁿ sous-ensembles à copier.
- **Piège numéro un** : `out.push(path)` sans copie. Toutes les entrées pointent alors vers le même tableau, vide à la fin.
- **Version courte** : `nums.reduce<number[][]>((all, n) => [...all, ...all.map((s) => [...s, n])], [[]])`.
