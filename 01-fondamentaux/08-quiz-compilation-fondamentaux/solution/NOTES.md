# Notes — 08 Quiz de compilation

La correction détaillée, extrait par extrait, est en commentaire dans `solution/quiz.ts` (une ligne `OK :` ou `ERREUR :` avant chaque ligne testée).

## Les 5 idées à retenir
1. **Typage structurel** : la compatibilité dépend de la forme, pas du nom (extraits 1, 3). Exception : le contrôle des propriétés en trop sur les **littéraux frais** (extrait 2).
2. **Le narrowing est central** : `typeof`, `in`, `instanceof`, comparaison au discriminant, `Array.isArray`… Sans narrowing, une union n'expose que ce qui est commun (extraits 4, 5).
3. **null/undefined sont des types à part** avec `strict` : il faut les gérer explicitement (extraits 8, 9, 10). C'est un gros progrès par rapport à Java.
4. **Littéraux et élargissement** : `const` garde le littéral, `let` l'élargit (extraits 11, 12), `as const` fige tout (extrait 7).
5. **Les garanties TS sont à la compilation uniquement** : `private` (extrait 19) et `readonly` disparaissent au runtime, et `any` éteint tout (extrait 15).

## Score
- 18–20 : solide.
- 14–17 : relis les extraits ratés, ce sont des questions d'entretien classiques.
- < 14 : refais le quiz dans 3 jours après les exercices 01 à 06.
