# 37 — Rotting Oranges
Moyen · ⏱ ~30 min

## Énoncé
Dans `grid`, `0` est une case vide, `1` une orange fraîche et `2` une orange pourrie. Chaque minute, une orange pourrie contamine ses voisines fraîches (haut, bas, gauche, droite). Renvoie le nombre de minutes avant qu'il n'y ait plus d'orange fraîche, ou `-1` si c'est impossible.

## Exemples
```ts
orangesRotting([[2, 1, 1], [1, 1, 0], [0, 1, 1]]);   // 4
orangesRotting([[2, 1, 1], [0, 1, 1], [1, 0, 1]]);   // -1
```

## Syntaxe TS utile
```ts
let front: [number, number][] = [];   // tableau de coordonnées
for (const [r, c] of front) { }
```

## Indices
<details><summary>Indice 1</summary>

Toutes les oranges pourries avancent en même temps : pars de toutes à la fois.
</details>
<details><summary>Indice 2</summary>

Un « niveau » du parcours en largeur correspond à une minute.
</details>

## Vérifier
```bash
pnpm check 37
```
