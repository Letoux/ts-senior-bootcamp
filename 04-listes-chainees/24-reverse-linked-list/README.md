# 24 — Reverse Linked List
★ Prioritaire · Facile · ⏱ ~15 min

## Énoncé
Inverse une liste chaînée et renvoie sa nouvelle tête.

## Exemples
```ts
reverseList([1, 2, 3, 4, 5]);   // [5, 4, 3, 2, 1]
reverseList([1, 2]);   // [2, 1]
```

Une liste chaînée est écrite comme un tableau. Ta fonction reçoit de vrais nœuds `ListNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
let node: ListNode | null = head;
while (node) { node = node.next; }   // TS sait que node n'est pas null dans la boucle
```

## Indices
<details><summary>Indice 1</summary>

Il te faut trois références : le précédent, le courant et le suivant.
</details>
<details><summary>Indice 2</summary>

Sauvegarde `next` avant de l'écraser.
</details>

## Vérifier
```bash
pnpm check 24
```
