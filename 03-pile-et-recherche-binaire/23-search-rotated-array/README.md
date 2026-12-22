# 23 — Search in Rotated Sorted Array
Moyen · ⏱ ~30 min

## Énoncé
Un tableau trié sans doublon a été « tourné » : `[0, 1, 2, 4, 5]` a pu devenir `[4, 5, 0, 1, 2]`. Renvoie l'indice de `target` dans `nums`, ou `-1`.

## Contraintes
- En O(log n).

## Exemples
```ts
searchRotated([4, 5, 6, 7, 0, 1, 2], 0);   // 4
searchRotated([4, 5, 6, 7, 0, 1, 2], 3);   // -1
```

## Syntaxe TS utile
```ts
const mid = Math.floor((left + right) / 2);
```

## Indices
<details><summary>Indice 1</summary>

Coupe au milieu : au moins une des deux moitiés est triée normalement. Laquelle ?
</details>
<details><summary>Indice 2</summary>

Dans la moitié triée, deux comparaisons suffisent pour savoir si `target` s'y trouve.
</details>

## Vérifier
```bash
pnpm check 23
```
