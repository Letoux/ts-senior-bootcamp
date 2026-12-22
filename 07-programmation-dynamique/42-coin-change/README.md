# 42 — Coin Change
★ Prioritaire · Moyen · ⏱ ~30 min

## Énoncé
Renvoie le plus petit nombre de pièces nécessaires pour faire exactement `amount`, ou `-1` si c'est impossible. Chaque pièce de `coins` est utilisable autant de fois que tu veux.

## Exemples
```ts
coinChange([1, 2, 5], 11);   // 3
coinChange([2], 3);   // -1
```

## Syntaxe TS utile
```ts
const best = new Array<number>(amount + 1).fill(Infinity);
Infinity + 1 === Infinity;   // pratique pour « impossible »
```

## Indices
<details><summary>Indice 1</summary>

Prendre toujours la plus grosse pièce ne marche pas : essaie `[1, 3, 4]` avec `6`.
</details>
<details><summary>Indice 2</summary>

meilleur(m) = 1 + le minimum des meilleur(m − pièce)
</details>

## Vérifier
```bash
pnpm check 42
```
