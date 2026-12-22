# 49 — Combination Sum
Moyen · ⏱ ~25 min

## Énoncé
Renvoie toutes les combinaisons de `candidates` dont la somme vaut `target`. Un même nombre peut servir plusieurs fois. Les candidats sont positifs et différents. `[2, 3]` et `[3, 2]` sont la même combinaison : n'en renvoie qu'une.

## Exemples
```ts
combinationSum([2, 3, 6, 7], 7);   // [[2, 2, 3], [7]]
combinationSum([2, 3, 5], 8);   // [[2, 2, 2, 2], [2, 3, 3], [3, 5]]
```

## Syntaxe TS utile
```ts
const explore = (start: number, remaining: number): void => { };
```

## Indices
<details><summary>Indice 1</summary>

Pour éviter les doublons, n'explore que les candidats à partir de l'indice courant.
</details>
<details><summary>Indice 2</summary>

Pour réutiliser un nombre, rappelle la fonction avec le même indice, et non `i + 1`.
</details>

## Vérifier
```bash
pnpm check 49
```
