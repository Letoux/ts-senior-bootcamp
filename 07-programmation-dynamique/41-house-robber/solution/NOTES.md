# Notes — 41 House Robber

- **Complexité** : O(n) en temps, O(1) en mémoire.
- **Piège** : prendre une maison sur deux est faux. `[2, 1, 1, 2]` donne `4`, en sautant deux maisons.
- **Piège** : `nums[1]` et `nums[2]` n'existent pas dans un petit tableau. Partir de `0` et `0` évite ces cas particuliers.
