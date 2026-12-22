# 46 — Kth Largest Element in an Array
★ Prioritaire · Moyen · ⏱ ~35 min

## Énoncé
Renvoie le `k`-ième plus grand élément de `nums`, doublons compris : dans `[3, 3, 1]`, le 2ᵉ plus grand est `3`. `k` est toujours valide.

Trier puis prendre le bon indice passe les tests. Mais l'interviewer demandera mieux : essaie ensuite avec un **tas** (heap) de taille `k`. TypeScript n'en fournit pas, il faut savoir l'écrire.

## Exemples
```ts
findKthLargest([3, 2, 1, 5, 6, 4], 2);   // 5
findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4);   // 4
```

## Syntaxe TS utile
```ts
const parent = (i - 1) >> 1;   // indice du parent dans un tas
const gauche = 2 * i + 1;      // indices des enfants
const droite = 2 * i + 2;
```

## Indices
<details><summary>Indice 1</summary>

Garde seulement les `k` plus grands éléments vus : le plus petit d'entre eux est la réponse.
</details>
<details><summary>Indice 2</summary>

Un tas min donne ce plus petit élément en O(1), et le remplace en O(log k).
</details>
<details><summary>Indice 3</summary>

Ajout : place l'élément à la fin et fais-le remonter. Retrait : mets le dernier à la racine et fais-le descendre.
</details>

## Vérifier
```bash
pnpm check 46
```
