# 48 — Permutations
Moyen · ⏱ ~20 min

## Énoncé
Renvoie toutes les permutations de `nums`, dont les éléments sont tous différents. L'ordre des permutations est libre.

## Exemples
```ts
permute([1, 2]);   // [[1, 2], [2, 1]]
permute([1, 2, 3]);   // [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
```

## Syntaxe TS utile
```ts
const used = new Set<number>();
used.add(x); used.delete(x);
```

## Indices
<details><summary>Indice 1</summary>

Même schéma que Subsets, mais chaque étape peut choisir n'importe quel élément pas encore utilisé.
</details>

## Vérifier
```bash
pnpm check 48
```
