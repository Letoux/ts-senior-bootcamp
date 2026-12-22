# 25 — Merge Two Sorted Lists
★ Prioritaire · Facile · ⏱ ~15 min

## Énoncé
Fusionne deux listes chaînées triées en une seule liste triée, et renvoie sa tête.

## Exemples
```ts
mergeTwoLists([1, 2, 4], [1, 3, 4]);   // [1, 1, 2, 3, 4, 4]
mergeTwoLists([], []);   // []
```

Une liste chaînée est écrite comme un tableau. Ta fonction reçoit de vrais nœuds `ListNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
const dummy = new ListNode();   // faux nœud de départ
let tail = dummy;
a ?? b;                         // a, ou b si a est null
```

## Indices
<details><summary>Indice 1</summary>

Un faux nœud de départ évite de traiter la tête à part.
</details>
<details><summary>Indice 2</summary>

Quand une liste est finie, accroche tout le reste de l'autre.
</details>

## Vérifier
```bash
pnpm check 25
```
