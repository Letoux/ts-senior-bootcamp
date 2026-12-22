# 10 — Subarray Sum Equals K
Moyen · ⏱ ~30 min

## Énoncé
Renvoie le **nombre** de sous-tableaux contigus et non vides de `nums` dont la somme vaut `k`. Les nombres peuvent être négatifs.

## Exemples
```ts
subarraySum([1, 1, 1], 2);   // 2
subarraySum([1, 2, 3], 3);   // 2
```

## Syntaxe TS utile
```ts
const map = new Map<number, number>([[0, 1]]);   // Map initialisée avec 0 → 1
```

## Indices
<details><summary>Indice 1</summary>

La somme de `i` à `j` est la différence entre deux sommes cumulées depuis le début.
</details>
<details><summary>Indice 2</summary>

À chaque position, compte combien de sommes cumulées précédentes valent `somme - k`.
</details>

## Vérifier
```bash
pnpm check 10
```
