# Notes — 04 Fonctions génériques

## Pourquoi cette solution
- **Entrées `readonly T[]`, sorties `T[]`** : on promet de ne pas muter l'entrée (et on accepte ainsi les deux sortes de tableaux), on rend un tableau neuf que l'appelant possède.
- **groupBy → `Map`** plutôt que `Record<K, T[]>` : une `Map` accepte n'importe quelle clé (objets, nombres sans conversion en string) et `get` renvoie honnêtement `T[] | undefined`.
- **partition et ses surcharges** : la première capte le cas « type guard » et calcule `Exclude<T, S>` pour l'autre moitié. La signature d'implémentation est invisible pour l'appelant. Ordre important : TS essaie les surcharges de haut en bas.
- **zip avec un itérateur** : évite `b[i]!` ou `b[i] as B`, et conserve les `undefined` légitimes du tableau.
- **uniqBy avec `Set`** : O(n) ; `Set` utilise SameValueZero (`NaN` égal à `NaN`, contrairement à `===`).
- **maxBy** : un drapeau `found` plutôt que de comparer à `-Infinity` seul (sinon un tableau `[-Infinity]` renverrait `undefined`).

## Pièges
- `Object.groupBy` renvoie un objet à prototype `null` : `result.toString` n'existe pas.
- Les generics ne survivent pas au runtime : `function f<T>() { return new T(); }` est impossible ; on passe une factory ou un constructeur en paramètre.

## Questions d'entretien
- *« Différence entre `<T extends X>` en TS et en Java ? »* — Même idée (borne supérieure), mais vérifiée structurellement.
- *« Pourquoi accepter `readonly T[]` ? »* — Principe de robustesse : exiger le moins possible en entrée. Un `T[]` est assignable à `readonly T[]`, pas l'inverse.
