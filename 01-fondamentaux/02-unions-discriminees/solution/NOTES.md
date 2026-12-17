# Notes — 02 Unions discriminées

## Pourquoi cette solution
- Le type `Shape` est une **donnée pure** : pas de méthode, pas de classe. Les fonctions qui l'exploitent sont à côté. C'est le style dominant en TS moderne (et ça se sérialise en JSON sans effort, ce qui compte pour les API).
- Le `switch (shape.kind)` déclenche le **narrowing** : dans `case "rect"`, TS sait que `shape.width` existe.
- `default: return assertNever(shape)` fait deux choses :
  1. **À la compilation** : si quelqu'un ajoute une variante sans la traiter, `shape` n'est plus `never` dans le `default` → erreur. C'est l'équivalent du `switch` exhaustif sur une `sealed interface` en Java 21.
  2. **À l'exécution** : si une donnée mal typée arrive quand même (JSON externe non validé), on obtient une erreur claire au lieu d'un `undefined` silencieux.

## Pièges
- Oublier les accolades dans `case "triangle": { const ... }` : une déclaration `const` dans un `case` sans bloc est partagée par tout le `switch`.
- `Number.isFinite` vs `isFinite` : le global convertit (`isFinite("3")` → `true`), `Number.isFinite` non. Préfère toujours la version `Number.`.
- `NaN > 0` est `false`, mais `Infinity > 0` est `true` : d'où `Number.isFinite`.

## Alternatives
- Table de handlers typée (module 04) : `const areaBy: { [K in Shape["kind"]]: (s: Extract<Shape, { kind: K }>) => number }`. Exhaustif par construction, mais l'appel demande une petite assertion de type.
- Bibliothèque `ts-pattern` (`match(shape).with(...).exhaustive()`), courante en entreprise.

## Questions d'entretien
- *« Pourquoi pas une classe abstraite ? »* — Les deux sont valables. Les unions discriminées rendent l'ajout d'**opérations** facile (une nouvelle fonction), les classes rendent l'ajout de **variantes** facile (une nouvelle sous-classe). C'est le « expression problem ». Pour des données qui transitent (API, état, événements), l'union gagne.
- *« Qu'est-ce que `never` ? »* — Le type sans valeur (le type « vide »). Une fonction qui renvoie `never` ne rend jamais la main (exception ou boucle infinie). C'est aussi ce qui reste d'une union quand on a éliminé tous ses membres.
