# 14 — Container With Most Water
Moyen · ⏱ ~20 min

## Énoncé
`height[i]` est la hauteur d'un mur vertical placé à la position `i`. Choisis deux murs qui, avec le sol, retiennent le plus d'eau. Renvoie cette quantité : (distance entre les murs) × (hauteur du plus petit des deux).

## Contraintes
- Jusqu'à 100 000 murs.

## Exemples
```ts
maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]);   // 49
maxArea([1, 1]);   // 1
```

## Syntaxe TS utile
```ts
Math.min(a, b);
Math.max(a, b);
```

## Indices
<details><summary>Indice 1</summary>

Commence avec les deux murs les plus éloignés.
</details>
<details><summary>Indice 2</summary>

Quel mur faut-il déplacer pour avoir une chance de faire mieux ? Le plus petit.
</details>

## Vérifier
```bash
pnpm check 14
```
