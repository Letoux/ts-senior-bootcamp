# 12 — Collections en style fonctionnel
★ Prioritaire · ⏱ ~50 min · Niveau : fondamental

## Objectif
Transformer des données avec `map`, `filter`, `reduce`, `flatMap`, `Object.groupBy`, `toSorted`… sans boucle ni mutation. C'est le pain quotidien d'un back TS (et un grand classique de live coding).

## Le pont depuis Java
| Java Streams | TS |
|---|---|
| `stream().map(...).filter(...)` | `arr.map(...).filter(...)` (évaluation **immédiate**, un tableau par étape) |
| `flatMap` | `flatMap` |
| `Collectors.groupingBy` | `Object.groupBy` / `Map.groupBy` (ES2024) |
| `Collectors.toMap` | `Object.fromEntries(...)` ou `new Map(...)` |
| `reduce(identity, acc)` | `reduce(acc, initial)` (attention à l'ordre des arguments) |
| `sorted(comparator)` | `toSorted(comparator)` (`sort` **mute** le tableau !) |
| `Comparator.comparing(...).thenComparing(...)` | `(a, b) => a.x - b.x \|\| a.y.localeCompare(b.y)` |

## Énoncé
Avec les données de `data.ts`, implémente dans `exercise.ts` (seules les commandes `paid` comptent, sauf mention contraire) :
1. `orderTotal(order)` : total en centimes.
2. `revenueByCustomer(orders)` → `Record<customerId, centimes>` (clients sans commande payée absents).
3. `topProducts(orders, n)` → `{ sku, quantity }[]` triés par quantité décroissante puis SKU croissant ; `n` premiers.
4. `monthlyRevenue(orders)` → `{ month: "2026-01", revenueCents, orderCount }[]` trié par mois.
5. `inactiveCustomers(customers, orders, since)` → noms (triés) des clients sans commande payée à partir de `since` (inclus, ISO).
6. `skuToCustomers(orders)` → `Record<sku, customerIds[]>` (ids uniques, triés).

## Contraintes
- Interdit : `for`, `while`, `forEach`, `let`, `push`, `sort(` (utilise `toSorted`), `splice`.
- Ne pas muter les données d'entrée. Pas de `any`.

## Exemples
```ts
orderTotal(orders[0]);                // 4000
topProducts(orders, 2);               // [{ sku: "PEN", quantity: 17 }, { sku: "BOOK", quantity: 7 }]
```

## Lancer la moulinette
```bash
npm run check -- 12
```

## Indices
<details><summary>Indice 1</summary>

Commence par `const paid = (os: readonly Order[]) => os.filter((o) => o.status === "paid");`.
</details>
<details><summary>Indice 2</summary>

`Object.groupBy(items, keyFn)` renvoie `Partial<Record<K, T[]>>`. `Object.entries(...)` puis `map` pour transformer chaque groupe. Le mois : `createdAt.slice(0, 7)`.
</details>
<details><summary>Indice 3</summary>

Pour les uniques : `[...new Set(ids)]`. Pour trier des chaînes : `toSorted((a, b) => a.localeCompare(b))`.
</details>

## Questions d'entretien liées
- Différences entre `map`/`forEach`, `sort`/`toSorted` ?
- Complexité d'une chaîne `filter().map().reduce()` ? Quand préférer une boucle ?
