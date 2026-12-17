# 08 — Quiz de compilation : les fondamentaux
★ Prioritaire · ⏱ ~30 min · Niveau : fondamental

## Objectif
Développer le réflexe « est-ce que ça compile ? » sur les règles de base de TS. En entretien, on te montre souvent un bout de code et on te demande ce que le compilateur en pense.

## Le pont depuis Java
Beaucoup de règles te surprendront dans les deux sens : TS accepte des choses que Java refuserait (typage structurel, `any`) et en refuse que Java accepterait (`null` dans une `String`, accès indexé sur un tableau possiblement vide).

## Énoncé
Le fichier `quiz.ts` contient 20 extraits indépendants. Chacun a **une ligne testée** marquée `// ← ligne testée`.

Pour chaque extrait, **sans lancer le compilateur d'abord** :
1. Décide si la ligne testée compile (avec le `tsconfig.json` strict du repo).
2. Si elle **ne compile pas**, ajoute `// @ts-expect-error` sur la ligne juste au-dessus.
3. Écris ta justification en commentaire (une phrase), comme en entretien.

La moulinette compile le fichier :
- une erreur sans `@ts-expect-error` au-dessus → tu as dit « compile » à tort ;
- un `@ts-expect-error` au-dessus d'une ligne qui compile → erreur « Unused '@ts-expect-error' directive » → tu as dit « ne compile pas » à tort.

Le résumé affiche le numéro de l'extrait concerné.

## Contraintes
- Ne modifie pas le code des extraits, ajoute seulement des commentaires.
- Joue le jeu : réponds à tout avant le premier lancement, puis compte tes erreurs.

## Lancer la moulinette
```bash
npm run check -- 08
```

## Indices
<details><summary>Indice 1</summary>

Le `tsconfig.json` du repo active `strict` (donc `strictNullChecks`) et `noUncheckedIndexedAccess`. Relis-le.
</details>
<details><summary>Indice 2</summary>

Environ la moitié des lignes ne compilent pas.
</details>

## Pour aller plus loin
- Pour chaque extrait « ERREUR », écris la correction minimale qui le fait compiler sans `any` ni `as`.

## Questions d'entretien liées
- Différence entre `any` et `unknown` ?
- Différence entre `x?: number` et `x: number | undefined` ?
- Pourquoi `{ name: "a", age: 1 }` est refusé pour un type `{ name: string }` alors que la même valeur via une variable est acceptée ?
