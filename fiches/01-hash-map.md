# Hash map et Set

**À reconnaître :** « déjà vu ? », « combien de fois ? », « regrouper par », « retrouver l'élément qui correspond ». Ou ta solution naïve cherche dans un tableau à l'intérieur d'une boucle.

## L'idée
Chercher dans un tableau oblige à le parcourir : O(n). Une `Map` répond en O(1). Tu fais donc un passage en **notant** ce que tu vois, et tu consultes tes notes au lieu de tout reparcourir.

## Exemple concret
Une boutique a la liste des articles vendus. Quel est le premier article à atteindre 2 ventes ?

```ts
function firstSoldTwice(sales: string[]): string | null {
  const counts = new Map<string, number>(); // article → ventes
  for (const item of sales) {
    const count = (counts.get(item) ?? 0) + 1;
    if (count === 2) return item;
    counts.set(item, count);
  }
  return null;
}

firstSoldTwice(["stylo", "livre", "lampe", "livre", "stylo"]); // → "livre"
```

| Article lu | Ventes | `counts` après |
|---|---|---|
| stylo | 1 | stylo: 1 |
| livre | 1 | stylo: 1, livre: 1 |
| lampe | 1 | stylo: 1, livre: 1, lampe: 1 |
| livre | **2** | on renvoie `"livre"` |

La version naïve recompte tout le tableau pour chaque article : O(n²). Ici, un seul passage : O(n).

## Code type
```ts
// 1. Compter
function countBy(items: string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const x of items) counts.set(x, (counts.get(x) ?? 0) + 1);
  return counts;
}

// 2. Regrouper : tout se joue dans le choix de la clé
function groupBy(items: string[], keyOf: (x: string) => string): Map<string, string[]> {
  const groups = new Map<string, string[]>();
  for (const x of items) {
    const key = keyOf(x);
    const group = groups.get(key);
    if (group) group.push(x);
    else groups.set(key, [x]);
  }
  return groups;
}

// 3. Indexer, puis retrouver en O(1)
function indexById(users: { id: number; name: string }[]): Map<number, { id: number; name: string }> {
  return new Map(users.map((u) => [u.id, u]));
}
```

## Complexité
O(n) en temps, O(n) en mémoire. Tu échanges de la mémoire contre du temps : dis-le en entretien.

## Pièges
- `if (map.get(k))` est faux quand la valeur est `0`. Utilise `map.has(k)` ou `!== undefined`.
- Un tableau ou un objet en clé est comparé par référence. Convertis-le en chaîne.

## S'entraîner
01 Two Sum · 03 Valid Anagram · 05 Group Anagrams · 06 Top K Frequent · 09 Longest Consecutive
