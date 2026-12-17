# 03 — null, undefined et les opérateurs de sûreté
★ Prioritaire · ⏱ ~40 min · Niveau : fondamental

## Objectif
Manipuler des données partiellement absentes sans `if` imbriqués et sans tomber dans les pièges de `||`.

## Le pont depuis Java
Java a `null` (et `Optional` pour s'en protéger). JS a **deux** valeurs d'absence : `undefined` (« pas défini », la valeur par défaut de tout) et `null` (« vide », mis explicitement). Avec `strict`, TS les traite comme des types à part : `string` n'accepte ni l'un ni l'autre.
- `a?.b?.c` ≈ `Optional.map(...).map(...)`
- `x ?? valeurParDéfaut` ≈ `Optional.orElse(...)` : ne remplace **que** `null`/`undefined`.
- `x || valeurParDéfaut` remplace toutes les valeurs « falsy » : `0`, `""`, `false`, `NaN`… C'est LE piège classique (un volume de 0 devient 50 !).

## Énoncé
Dans `exercise.ts` :
1. `getDisplayName(p)` : le `nickname` s'il est non vide (après `trim`), sinon le `name` s'il est non vide (après `trim`), sinon `"Anonyme"`. Le résultat est « trimé ».
2. `getCity(p)` : la ville en MAJUSCULES, ou `undefined` si l'adresse ou la ville est absente (`null` ou `undefined`).
3. `mergeSettings(p)` : complète `p.settings` avec `DEFAULT_SETTINGS`. Une valeur explicitement fournie (même `0` ou `false`) doit être conservée.
4. `describeAge(p)` : `"âge inconnu"` si l'âge est absent, sinon `"N an"` pour 0 et 1, `"N ans"` au-delà.
5. `firstDefined(...values)` : la première valeur qui n'est ni `null` ni `undefined` (attention : `0`, `""` et `false` sont des valeurs définies).

## Contraintes
- Pas de `any`, pas de `!` (non-null assertion), pas de `as`.

## Exemples
```ts
mergeSettings({ settings: { volume: 0 } });   // { notifications: true, volume: 0, theme: "light" }
firstDefined(undefined, null, 0, 5);          // 0
getCity({ address: null });                   // undefined
```

## Lancer la moulinette
```bash
npm run check -- 03
```

## Indices
<details><summary>Indice 1</summary>

`p.nickname?.trim()` vaut `undefined` si `nickname` est absent. Une chaîne vide est falsy : ici, `||` est donc… le bon opérateur !
</details>
<details><summary>Indice 2</summary>

Pour `mergeSettings`, le spread `{ ...DEFAULT_SETTINGS, ...p.settings }` est presque bon. Que se passe-t-il si `p.settings` vaut `{ volume: undefined }` ? Teste-le.
</details>
<details><summary>Indice 3</summary>

`firstDefined` : `values.find((v) => v != null)` — `!= null` (double égal) attrape `null` **et** `undefined`. C'est l'un des rares usages admis de `!=`. Le type de retour mérite réflexion : `NonNullable<T> | undefined`.
</details>

## Pour aller plus loin
- Active `exactOptionalPropertyTypes` dans un tsconfig de test : `{ volume: undefined }` devient alors interdit pour `volume?: number`.

## Questions d'entretien liées
- Différence entre `null` et `undefined` ? Lequel utiliser dans une API ?
- `??` vs `||` : donne un exemple où ils diffèrent.
