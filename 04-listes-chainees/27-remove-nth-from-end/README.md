# 27 — Remove Nth Node From End of List
Moyen · ⏱ ~20 min

## Énoncé
Retire le `n`-ième nœud en partant de la fin (`n = 1` désigne le dernier) et renvoie la tête. `n` est toujours valide.

## Exemples
```ts
removeNthFromEnd([1, 2, 3, 4, 5], 2);   // [1, 2, 3, 5]
removeNthFromEnd([1], 1);   // []
```

Une liste chaînée est écrite comme un tableau. Ta fonction reçoit de vrais nœuds `ListNode`, définis dans `scripts/structures.ts`.

## Syntaxe TS utile
```ts
const dummy = new ListNode(0, head);   // faux nœud placé avant la tête
```

## Indices
<details><summary>Indice 1</summary>

Comment trouver le n-ième depuis la fin en un seul passage ? Avec deux pointeurs séparés de `n` nœuds.
</details>
<details><summary>Indice 2</summary>

Pour retirer un nœud, il faut s'arrêter sur celui d'**avant**.
</details>

## Vérifier
```bash
pnpm check 27
```
