# 08 — Product of Array Except Self
Moyen · ⏱ ~25 min

## Énoncé
Renvoie un tableau où la case `i` contient le produit de tous les éléments de `nums` **sauf** `nums[i]`. La division est interdite.

## Contraintes
- En O(n).

## Exemples
```ts
productExceptSelf([1, 2, 3, 4]);   // [24, 12, 8, 6]
productExceptSelf([2, 3]);   // [3, 2]
```

## Syntaxe TS utile
```ts
const out = new Array<number>(n).fill(1);   // [1, 1, 1, ...]
for (let i = n - 1; i >= 0; i--) { }        // parcours à l'envers
```

## Indices
<details><summary>Indice 1</summary>

Le produit sans `nums[i]`, c'est (tout ce qui est à gauche) × (tout ce qui est à droite).
</details>
<details><summary>Indice 2</summary>

Fais un passage de gauche à droite, puis un de droite à gauche.
</details>

## Vérifier
```bash
pnpm check 08
```
