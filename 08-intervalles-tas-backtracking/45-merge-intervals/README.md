# 45 — Merge Intervals
★ Prioritaire · Moyen · ⏱ ~20 min

## Énoncé
Fusionne les intervalles `[début, fin]` qui se chevauchent **ou se touchent**, et renvoie le résultat trié par début.

## Exemples
```ts
merge([[1, 3], [2, 6], [8, 10], [15, 18]]);   // [[1, 6], [8, 10], [15, 18]]
merge([[1, 4], [4, 5]]);   // [[1, 5]]
```

## Syntaxe TS utile
```ts
intervals.toSorted((a, b) => a[0] - b[0]);   // tri sans modifier l'original
out.at(-1);                                  // dernier élément ou undefined
```

## Indices
<details><summary>Indice 1</summary>

Trie par début : seul le dernier intervalle fusionné peut alors chevaucher le suivant.
</details>

## Vérifier
```bash
pnpm check 45
```
