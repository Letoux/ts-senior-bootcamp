# 13 — Itérateurs, générateurs et évaluation paresseuse
⏱ ~60 min · Niveau : intermédiaire

## Objectif
Maîtriser le protocole d'itération (`Symbol.iterator`), les générateurs (`function*`) et construire un pipeline **paresseux**, l'équivalent des Streams Java.

## Le pont depuis Java
- `Iterable<T>` / `Iterator<T>` existent en JS : un objet est itérable s'il a une méthode `[Symbol.iterator]()` qui renvoie un objet `{ next(): { value, done } }`.
- Un **générateur** (`function*` + `yield`) écrit un itérateur pour toi, en suspendant la fonction entre deux valeurs. Pas d'équivalent direct en Java (il faudrait un `Spliterator` ou un thread).
- `for...of`, le spread `[...x]`, `Array.from`, la déstructuration consomment n'importe quel itérable.
- Comme les Streams, un pipeline de générateurs ne calcule **que ce qui est demandé** : on peut travailler sur des séquences infinies.

## Énoncé
Dans `exercise.ts` :
1. `range(start, end, step = 1)` : générateur de `start` (inclus) à `end` (exclu). Step négatif autorisé ; step `0` → `RangeError`.
2. `naturals()` : générateur infini 0, 1, 2, …
3. `take(iterable, n)` : générateur des `n` premiers éléments. Ne doit **pas** lire d'élément au-delà du n-ième.
4. `zipIter(a, b)` : générateur de paires, s'arrête au plus court.
5. Classe `Lazy<T>` qui implémente `Iterable<T>` :
   - `Lazy.of(iterable)` ;
   - `map`, `filter`, `take`, `flatMap` : renvoient un **nouveau** `Lazy` sans rien calculer ;
   - `toArray()`, `first()` (renvoie `undefined` si vide), `reduce(fn, initial)` : déclenchent le calcul.
   - Un `Lazy` doit être **ré-itérable** si sa source l'est (deux `toArray()` successifs donnent le même résultat).

## Contraintes
- Pas de `any`. Ne transforme jamais une source en tableau avant que ce soit nécessaire.

## Exemples
```ts
[...range(0, 10, 3)];                                          // [0, 3, 6, 9]
Lazy.of(naturals()).map((n) => n * n).filter((n) => n % 2 === 1).take(3).toArray(); // [1, 9, 25]
```

## Lancer la moulinette
```bash
npm run check -- 13
```

## Indices
<details><summary>Indice 1 — take sans lire trop loin</summary>

Vérifie `n <= 0` **avant** de commencer à itérer, et sors de la boucle (`return`) dès que tu as émis le n-ième élément : un `for...of` interrompu appelle `iterator.return()`, ce qui ferme proprement la source.
</details>
<details><summary>Indice 2 — Lazy ré-itérable</summary>

Ne stocke pas un *itérateur* (consommable une seule fois) mais une fonction qui en fabrique un : `private constructor(private readonly source: () => Iterator<T>)` ou un `Iterable<T>`. `map` crée un nouveau `Lazy` dont la source est un générateur qui itère la source précédente.
</details>

## Pour aller plus loin
- Node 22+ supporte les *Iterator helpers* natifs : `naturals().map(...).filter(...).take(3).toArray()`. Compare avec ta classe.

## Questions d'entretien liées
- Qu'est-ce qu'un générateur ? Un cas d'usage concret côté back ?
- Différence entre un itérable et un itérateur ?
