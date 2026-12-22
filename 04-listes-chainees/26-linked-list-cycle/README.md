# 26 — Linked List Cycle
Facile · ⏱ ~10 min

## Énoncé
Renvoie `true` si la liste chaînée contient un cycle, c'est-à-dire si en suivant `next` on repasse par un nœud déjà visité.

## Exemples
```ts
// 3 → 2 → 0 → -4, et -4 pointe à nouveau vers 2
hasCycle(head);   // true
// 1 → 2
hasCycle(head);   // false
```

Une liste chaînée est écrite comme un tableau. Ta fonction reçoit de vrais nœuds `ListNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
const seen = new Set<ListNode>();   // compare les nœuds par référence
fast?.next?.next;                   // s'arrête à undefined / null sans planter
```

## Indices
<details><summary>Indice 1</summary>

Version simple : un `Set` des nœuds visités.
</details>
<details><summary>Indice 2</summary>

Version O(1) en mémoire : un pointeur avance d'un pas, l'autre de deux. S'il y a un cycle, ils se rejoignent.
</details>

## Vérifier
```bash
pnpm check 26
```
