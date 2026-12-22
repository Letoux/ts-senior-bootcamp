# 12 — Move Zeroes
Facile · ⏱ ~10 min

## Énoncé
Déplace tous les `0` à la fin de `nums` en gardant l'ordre des autres éléments. Modifie le tableau **sur place** : la fonction ne renvoie rien.

## Exemples
```ts
moveZeroes([0, 1, 0, 3, 12]);   // [1, 3, 12, 0, 0]
moveZeroes([0]);   // [0]
```

## Syntaxe TS utile
```ts
[nums[i], nums[j]] = [nums[j], nums[i]];   // échanger deux cases
```

## Indices
<details><summary>Indice 1</summary>

Un pointeur lit, un autre marque la prochaine case à écrire.
</details>

## Vérifier
```bash
pnpm check 12
```
