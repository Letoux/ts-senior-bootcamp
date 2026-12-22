# 39 — Climbing Stairs
★ Prioritaire · Facile · ⏱ ~10 min

## Énoncé
Tu montes un escalier de `n` marches (`n` ≥ 1), une ou deux marches à la fois. Renvoie le nombre de façons différentes d'arriver en haut.

## Exemples
```ts
climbStairs(2);   // 2
climbStairs(3);   // 3
```

## Syntaxe TS utile
```ts
[a, b] = [b, a + b];   // deux mises à jour simultanées
```

## Indices
<details><summary>Indice 1</summary>

Pour arriver sur la marche `n`, d'où peux-tu venir ?
</details>
<details><summary>Indice 2</summary>

façons(n) = façons(n − 1) + façons(n − 2)
</details>

## Vérifier
```bash
pnpm check 39
```
