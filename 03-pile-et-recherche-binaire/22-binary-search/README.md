# 22 — Binary Search
★ Prioritaire · Facile · ⏱ ~10 min

## Énoncé
`nums` est trié par ordre croissant et sans doublon. Renvoie l'indice de `target`, ou `-1` s'il est absent.

## Contraintes
- En O(log n).

## Exemples
```ts
search([-1, 0, 3, 5, 9, 12], 9);   // 4
search([-1, 0, 3, 5, 9, 12], 2);   // -1
```

## Syntaxe TS utile
```ts
const mid = Math.floor((left + right) / 2);   // pas de division entière en TS
```

## Indices
<details><summary>Indice 1</summary>

À chaque étape, compare avec le milieu et élimine la moitié du tableau.
</details>

## Vérifier
```bash
pnpm check 22
```
