# Notes — 52 deepEqual et deepClone

## Pourquoi cette solution
- **Ordre des tests dans `eq`** : identité d'abord (rapide), NaN, puis élimination des primitives, puis prototype (élimine `[]` vs `{}`, `Map` vs objet, classe vs littéral), puis les cas spécialisés.
- **Cycles** : la `WeakMap` mémorise les paires en cours ; retomber dessus signifie « on compare déjà ces deux-là plus haut » : on suppose l'égalité (raisonnement par coïnduction). Pour le clone : on enregistre la copie **avant** de descendre.
- `Object.hasOwn(b, k)` : vérifie que `b` a vraiment la clé (et pas `undefined` par défaut).
- `Set` : les éléments sont comparés par SameValueZero (comme la structure elle-même) ; une comparaison profonde d'éléments de Set serait O(n²).

## Pourquoi pas `JSON.parse(JSON.stringify(x))`
Perd `undefined`, les fonctions, `Date` (devient une chaîne), `Map`/`Set` (deviennent `{}`), `NaN`/`Infinity` (deviennent `null`), les prototypes, et **plante** sur les cycles.

## `structuredClone` natif
Gère cycles, `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`… mais **pas** les fonctions (erreur) ni les prototypes de classes (on obtient un objet simple), ni les symboles.

## Questions d'entretien
- *« Complexité ? »* — O(n) en nombre de nœuds (chaque nœud visité une fois grâce à la mémoïsation).
