# Parcours

**35 exercices, dont 25 prioritaires (★).** Planning sur 3 semaines à 3–4 h par jour. Garde l'ordre : la semaine 1 donne la fluidité TS dont tout le reste dépend.

Chaque jour : **15 min de lecture** (`ENTRETIEN.md` ou `JAVA-VERS-TS.md`) + les exercices + le `NOTES.md` de chaque exercice validé.

Légende : 🧮 algo · 🔌 API · 🌳 AST · 🏗️ system design

## Semaine 1 — Écrire du TS fluide (tous les entretiens)

| Jour | Exercices ★ | Sert à |
|---|---|---|
| J1 | 02 Unions discriminées · 03 null-safety | 🌳 🔌 |
| J2 | 04 Fonctions génériques · 08 Quiz fondamentaux | 🧮 🔌 🌳 |
| J3 | 09 Coercion et nombres · 10 Closures et `this` | 🧮 |
| J4 | 12 Collections fonctionnelles | 🧮 |
| J5 | 14 Event loop · 15 Promesses | 🔌 |
| J6 | 16 Combinateurs · 17 Concurrence limitée | 🔌 |
| J7 | Rattrapage + non ★ si le temps le permet : 01, 05, 06, 13 | |

## Semaine 2 — Interaction avec une API

| Jour | Exercices ★ | Sert à |
|---|---|---|
| J8 | 18 Retry avec backoff | 🔌 |
| J9 | 21 Race conditions | 🔌 🏗️ |
| J10 | 29 Type guards · 35 Result et erreurs | 🔌 |
| J11 | 34 Mini-Zod | 🔌 🌳 |
| J12 | 45 API REST sans framework (première moitié) | 🔌 |
| J13 | 45 (fin) · 43 Cache LRU | 🔌 🧮 🏗️ |
| J14 | **62 Entretien blanc : file de jobs** (chrono 45 min) | 🔌 |

Non ★ utiles pour cet entretien : 19 (annulation), 20 (pagination), 37 (DI, client d'API testable), 44 (middlewares), 46 (streams), 47 (rate limiting).

## Semaine 3 — Algo et AST

| Jour | Exercices ★ | Sert à |
|---|---|---|
| J15 | 52 deepEqual / deepClone | 🧮 🌳 |
| J16 | 53 Tri topologique · 54 Trie | 🧮 |
| J17 | 55 Intervalles | 🧮 |
| J18 | 56 Parseur d'expressions (tokenizer, parseur) | 🌳 |
| J19 | 56 (évaluateur, `show`) | 🌳 |
| J20 | **63 Entretien blanc : diff / patch JSON** (chrono 45 min) | 🌳 🧮 |
| J21 | Relecture d'`ENTRETIEN.md` + refaire de zéro un exercice ★ raté | |

Les entretiens blancs se font en conditions réelles : chrono, pas d'indice, pas d'IA, à voix haute. Note-toi avec la grille de `solution/NOTES.md`.

## Suivre sa progression
```bash
npm run progress
```
