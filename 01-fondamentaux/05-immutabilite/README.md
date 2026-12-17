# 05 — Immutabilité et mises à jour d'état
⏱ ~45 min · Niveau : fondamental

## Objectif
Mettre à jour un état imbriqué **sans le muter**, avec partage structurel, et savoir quelles garanties `readonly` / `as const` / `Object.freeze` apportent (ou pas).

## Le pont depuis Java
`final` en Java empêche de réassigner la variable, pas de modifier l'objet ; `const` en JS, c'est pareil. Les `record` et `List.copyOf` donnent de l'immutabilité ; en TS on a :
- `readonly` / `ReadonlyArray` / `Readonly<T>` : **compilation seulement**, superficiel.
- `as const` : rend un littéral profondément `readonly` et garde les types littéraux.
- `Object.freeze` : **runtime**, superficiel aussi.

Le style « réducteur » (`(state, action) => newState`) est partout : Redux, `useReducer` en React, event sourcing côté back.

## Énoncé
Dans `exercise.ts` :
1. `deepFreeze(obj)` : gèle récursivement objets et tableaux, renvoie le même objet. Doit gérer les références cycliques sans boucler.
2. `reducer(state, action)` pour un tableau de tâches (`Board`) avec les actions :
   - `add` : ajoute une tâche à la fin d'une colonne (crée la colonne si besoin)
   - `toggle` : inverse `done`
   - `rename` : change le titre
   - `tag` : ajoute un tag (sans doublon)
   - `move` : déplace une tâche d'une colonne à la fin d'une autre
3. Chaque changement effectif incrémente `version`. Si l'action ne change rien (id introuvable, tag déjà présent, colonne inconnue…), renvoie **exactement le même objet** `state` (même référence).
4. **Partage structurel** : les colonnes et tâches non touchées gardent leur référence.
5. Définis `PRIORITIES` avec `as const` et dérive-en le type `Priority`.

## Contraintes
- Le `state` reçu est gelé en profondeur par la moulinette : toute mutation lève une `TypeError`.
- Pas de `structuredClone` ni de copie profonde complète (ce serait correct mais coûteux et casserait le partage structurel).
- Pas de `any`.

## Exemples
```ts
const s2 = reducer(s1, { type: "toggle", column: "todo", id: "t1" });
s2 !== s1;                                 // true
s2.columns.done === s1.columns.done;       // true : colonne non touchée partagée
reducer(s1, { type: "toggle", column: "todo", id: "inconnu" }) === s1;   // true
```

## Lancer la moulinette
```bash
npm run check -- 05
```

## Indices
<details><summary>Indice 1</summary>

Écris un petit utilitaire `updateTask(state, column, id, fn)` qui renvoie `state` si rien ne change, et l'utiliser pour `toggle`, `rename`, `tag`.
</details>
<details><summary>Indice 2</summary>

Spread à chaque niveau modifié : `{ ...state, version: state.version + 1, columns: { ...state.columns, [col]: newTasks } }`.
</details>
<details><summary>Indice 3 — deepFreeze et cycles</summary>

`Object.isFrozen(value)` te dit si tu es déjà passé par là. Gèle l'objet **avant** de descendre dans ses enfants.
</details>

## Questions d'entretien liées
- `const` rend-il un objet immuable ?
- `readonly` existe-t-il au runtime ?
- Qu'est-ce que le partage structurel et pourquoi est-ce important (React, mémoïsation, comparaison par référence) ?
