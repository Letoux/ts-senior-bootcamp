# Listes chaînées

**À reconnaître :** l'énoncé donne un `ListNode` avec `val` et `next`.

## L'idée
Pas d'indice : tu n'as que des flèches. Tout consiste à **rediriger des `next`** sans perdre la suite. Trois outils suffisent presque toujours : le faux nœud de départ, les pointeurs lent / rapide, et la sauvegarde de `next`.

## Exemple concret
Une playlist est une liste chaînée : `1 → 7 → 3 → 7`. Retire toutes les chansons numéro 7.

```ts
class ListNode {
  constructor(
    public val: number,
    public next: ListNode | null = null,
  ) {}
}

function removeSong(head: ListNode | null, song: number): ListNode | null {
  const dummy = new ListNode(0, head); // faux nœud avant la tête
  let node = dummy;
  while (node.next) {
    if (node.next.val === song) node.next = node.next.next; // saute le nœud
    else node = node.next;
  }
  return dummy.next;
}

const playlist = new ListNode(1, new ListNode(7, new ListNode(3, new ListNode(7))));
JSON.stringify(removeSong(playlist, 7)); // → '{"val":1,"next":{"val":3,"next":null}}'
```

```
dummy → 1 → 7 → 3 → 7      on est sur 1, le suivant est 7
dummy → 1 ─────→ 3 → 7     1 pointe maintenant vers 3
dummy → 1 ─────→ 3         3 pointe maintenant vers null
```

Sans `dummy`, il faudrait un cas à part quand la **première** chanson est à retirer.

## Code type
```ts
// Lent / rapide : quand fast arrive au bout, slow est au milieu
function middle(head: ListNode | null): ListNode | null {
  let slow = head;
  let fast = head;
  while (slow && fast?.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}
```
Pour modifier les flèches en avançant, sauvegarde toujours la suite **d'abord** : `const next = node.next;`.

## Complexité
O(n) en temps, O(1) en mémoire.

## Pièges
- Écraser `node.next` avant de l'avoir sauvegardé : la fin de la liste est perdue.
- Après un retrait, n'avance pas : le nouveau suivant est peut-être lui aussi à retirer.
- Dessine les flèches. Vraiment, même en entretien.

## S'entraîner
24 Reverse Linked List · 25 Merge Two Sorted Lists · 26 Linked List Cycle · 27 Remove Nth Node · 28 LRU Cache
