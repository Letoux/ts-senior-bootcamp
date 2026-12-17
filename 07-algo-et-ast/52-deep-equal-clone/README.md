# 52 — deepEqual et deepClone
★ Prioritaire · ⏱ ~60 min · Niveau : intermédiaire

## Objectif
Deux grands classiques de live coding qui testent ta connaissance des types JS : comparer et copier en profondeur des structures contenant objets, tableaux, `Date`, `Map`, `Set`, `NaN`… et des **références cycliques**.

## Le pont depuis Java
`Objects.deepEquals` / `equals()` redéfini, et `clone()` / constructeurs de copie. En JS, `===` compare des références, et il n'existe pas d'`equals` à redéfinir. `structuredClone` existe (natif), mais on te demandera de l'écrire.

## Énoncé
Dans `exercise.ts` :
1. `deepEqual(a, b)` :
   - primitives : `Object.is` sauf que `0` et `-0` sont égaux ; `NaN` est égal à `NaN` ;
   - tableaux : même longueur, éléments égaux deux à deux ;
   - `Date` : même instant ; `RegExp` : même source et mêmes flags ;
   - `Map` : mêmes clés (comparées par référence / SameValueZero, comme la Map elle-même) avec des valeurs profondément égales ; `Set` : mêmes éléments (par SameValueZero) ;
   - objets : mêmes clés propres énumérables (ordre indifférent), valeurs égales, **et même prototype** (un `{}` n'est pas égal à une instance de classe) ;
   - références cycliques : ne boucle pas (deux structures cycliques de même forme sont égales).
2. `deepClone(value)` : copie profonde des objets simples, tableaux, `Date`, `Map`, `Set`, `RegExp` ; conserve les **cycles** et les **références partagées** (si `a.x === a.y`, alors `clone.x === clone.y`) ; conserve le prototype des objets ; les fonctions sont copiées par référence.

## Contraintes
- Interdit : `structuredClone`, `JSON.stringify`/`JSON.parse`, bibliothèques (lodash…). Pas de `any`.

## Lancer la moulinette
```bash
npm run check -- 52
```

## Indices
<details><summary>Indice 1 — cycles dans deepEqual</summary>

Garde une `WeakMap<object, object>` des paires (a, b) déjà en cours de comparaison : si on retombe sur `a` déjà associé à `b`, on considère la paire égale (hypothèse de coïnduction).
</details>
<details><summary>Indice 2 — cycles dans deepClone</summary>

Une `WeakMap<object, object>` original → copie, remplie **avant** de copier les enfants.
</details>

## Questions d'entretien liées
- Pourquoi `JSON.parse(JSON.stringify(x))` n'est-il pas une bonne copie profonde ?
- Que fait `structuredClone` ? Qu'est-ce qu'il ne sait pas copier ?
