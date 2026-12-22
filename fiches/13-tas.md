# Tas (heap)

**À reconnaître :** « les k plus grands / plus petits / plus proches », ou « à chaque étape, prends le minimum » alors que les données changent.

## L'idée
Un tas donne toujours le plus petit élément en O(1), et se met à jour en O(log n). C'est un arbre rangé dans un tableau où chaque parent est ≤ à ses enfants. Le reste n'est pas trié, et c'est ce qui le rend rapide.

TypeScript n'en fournit pas : il faut savoir l'écrire.

## Exemple concret
Un hôpital traite toujours le patient au numéro d'urgence le plus petit, et de nouveaux patients arrivent sans cesse.

```ts
class Heap<T> {
  private items: T[] = [];

  // compare(a, b) < 0 : a sort avant b
  constructor(private compare: (a: T, b: T) => number) {}

  get size(): number {
    return this.items.length;
  }

  push(item: T): void {
    const items = this.items;
    items.push(item); // à la fin...
    let i = items.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[parent], items[i]) <= 0) break;
      [items[parent], items[i]] = [items[i], items[parent]]; // ...puis il remonte
      i = parent;
    }
  }

  pop(): T | undefined {
    const items = this.items;
    const top = items[0];
    const last = items.pop();
    if (last === undefined || items.length === 0) return top;
    items[0] = last; // le dernier prend la racine...
    let i = 0;
    while (true) {
      let first = i;
      for (const child of [2 * i + 1, 2 * i + 2]) {
        if (child < items.length && this.compare(items[child], items[first]) < 0) first = child;
      }
      if (first === i) return top;
      [items[i], items[first]] = [items[first], items[i]]; // ...puis il descend
      i = first;
    }
  }
}

const patients = new Heap<{ name: string; urgency: number }>((a, b) => a.urgency - b.urgency);
patients.push({ name: "Ada", urgency: 3 });
patients.push({ name: "Bob", urgency: 1 });
patients.pop()?.name; // → "Bob"
patients.push({ name: "Chloé", urgency: 2 });
patients.pop()?.name; // → "Chloé"
patients.pop()?.name; // → "Ada"
```

Quand Bob arrive, il est ajouté en dernier, puis échangé avec Ada, car 1 < 3 : il devient la racine.

Avec un tableau trié, chaque arrivée coûterait O(n). Ici, O(log n).

## Code type
La classe `Heap` ci-dessus est le code type. Pour un tas **max**, inverse le comparateur : `(a, b) => b - a`.

Pour **les k plus grands**, garde un tas **min** de taille k : ajoute chaque élément, et retire le plus petit dès que la taille dépasse k. Ceux qui restent sont les k plus grands.

## Complexité
`push` et `pop` : O(log n). Les k plus grands parmi n : O(n log k).

## Pièges
- Les k plus **grands** demandent un tas **min**. C'est contre-intuitif : on veut pouvoir éjecter le plus petit.
- Si les données ne changent pas, trier suffit souvent. Propose le tri d'abord.

## S'entraîner
46 Kth Largest · 06 Top K Frequent (en variante)
