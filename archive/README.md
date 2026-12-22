> **Contenu archivé.** Ces exercices restent utilisables : ajoute `archive/` devant le numéro, par exemple `pnpm check archive/12`.
> Les commandes `npm run check -- 12` citées dans ces pages visent désormais les problèmes LeetCode.

# TS Senior Bootcamp

Préparation TypeScript pour un dev Java, centrée sur les **4 entretiens** du processus :

| Entretien | Ce que le bootcamp travaille |
|---|---|
| **Algo / LeetCode** (en TS) | Fluidité TS, pièges du langage, structures de données, grands classiques |
| **Interaction avec une API** | Asynchrone, concurrence, retry, annulation, pagination, validation des réponses, erreurs, HTTP |
| **Bas niveau / AST** | Récursion, arbres, unions discriminées, tokenizer, parseur, évaluateur, diff d'arbres |
| **System design** | Pas de code ici : quelques briques à savoir expliquer (cache LRU, rate limiting, files de jobs) |

**35 exercices auto-corrigés, dont 25 prioritaires (★).** Les numéros ne se suivent pas : on a gardé la numérotation d'origine.

Attention : le README d'un exercice est la consigne. Ne lis pas `check.test.ts` avant d'avoir essayé : ce sont les tests de correction, ils donnent les réponses.

## Installation

Prérequis : **Node.js ≥ 22.12** (LTS). Éditeur conseillé : VS Code (« Use Workspace Version » pour TypeScript).

```bash
npm ci
git init && git add -A && git commit -m "départ"   # conseillé : git diff / git checkout pour recommencer
```

## Les commandes

| Commande | Effet |
|---|---|
| `npm run check -- 12` | Lance la moulinette de l'exercice 12 (compilation, tests, types, lint) |
| `npm run check -- 12 --solution` | Lance la même moulinette sur la solution type (sans toucher à tes fichiers) |
| `npm run progress` | Tableau de progression de tous les exercices (quelques minutes) |
| `npm run verify-solutions` | Contrôle qualité : chaque squelette échoue, chaque solution passe (`-- --only 12,13` pour cibler) |

## Organisation

```
01-fondamentaux/     TS pour un Javiste : typage structurel, unions, null-safety, generics, immutabilité, classes
02-runtime-js/       Coercion et nombres, closures et this, collections, itérateurs, event loop
03-async/            Promesses, combinateurs, concurrence, retry, annulation, pagination, races   → entretien API
04-validation-api/   Type guards, mini-Zod, Result et erreurs                                    → entretien API
05-conception/       Injection de dépendances, cache LRU                                         → API, algo, system design
06-node-backend/     Middlewares, API REST sans framework, streams, rate limiting                 → entretien API
07-algo-et-ast/      deepEqual, tri topologique, trie, intervalles, parseur, entretiens blancs    → algo et AST
```

Chaque exercice contient :

| Fichier | Rôle |
|---|---|
| `README.md` | La consigne : objectif, pont depuis Java, énoncé, contraintes, indices, questions d'entretien |
| `exercise.ts` (ou noms parlants) | Le squelette à compléter (`throw new Error("TODO")`, types à `unknown`) |
| `check.test.ts` / `check.test-d.ts` | La moulinette (tests runtime / tests de types) |
| `solution/` | La solution type et `NOTES.md` (le *pourquoi*, les pièges, les questions d'entretien) |

Formats particuliers : **quiz de compilation** (08), **prédictions** à comparer à l'exécution réelle (09, 14), **entretiens blancs** chronométrés (62, 63).

## Règles du jeu

1. Lis la consigne en entier, y compris « Le pont depuis Java ».
2. Code **sans assistant IA** : c'est précisément ce que les entretiens testent.
3. Lance la moulinette souvent : les noms des tests sont écrits comme des retours de correcteur.
4. Bloqué ? Ouvre les indices un par un. Toujours bloqué après 2 indices et 20 minutes ? Regarde la solution, puis **refais l'exercice de zéro le lendemain**.
5. Une fois l'exercice validé, lis `solution/NOTES.md`.

Voir `PARCOURS.md` (planning), `JAVA-VERS-TS.md` (antisèche) et `ENTRETIEN.md` (questions de théorie classées par entretien).

## Versions

TypeScript 6.0 (dernière version compatible avec `typescript-eslint` ; TypeScript 7 existe mais l'outillage de lint ne le supporte pas encore), Vitest 5, ESLint 10, Zod 4. Versions épinglées dans `package.json`.
