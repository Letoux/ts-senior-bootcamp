# 09 — Longest Consecutive Sequence
★ Prioritaire · Moyen · ⏱ ~25 min

## Énoncé
Renvoie la longueur de la plus longue suite d'entiers consécutifs présents dans `nums`, quel que soit leur ordre. Pour `[100, 4, 200, 1, 3, 2]`, c'est `1, 2, 3, 4`, donc `4`.

## Contraintes
- En O(n) : pas de tri.

## Exemples
```ts
longestConsecutive([100, 4, 200, 1, 3, 2]);   // 4
longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]);   // 9
```

## Syntaxe TS utile
```ts
const set = new Set(nums);   // tableau → Set, sans doublons
Math.max(a, b);
```

## Indices
<details><summary>Indice 1</summary>

Avec un `Set`, tu sais en O(1) si `n + 1` existe.
</details>
<details><summary>Indice 2</summary>

Ne compte une suite qu'à partir de son **début** : un nombre `n` tel que `n - 1` n'existe pas.
</details>

## Vérifier
```bash
pnpm check 09
```
