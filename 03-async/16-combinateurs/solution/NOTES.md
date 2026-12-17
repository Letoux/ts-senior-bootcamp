# Notes — 16 Combinateurs

## Pourquoi cette solution
- **Ordre** : on mémorise l'index `i` de chaque entrée ; le compteur `remaining` sait quand tout est terminé. C'est la seule façon d'avoir un résultat dans l'ordre d'entrée.
- **« Le premier gagne »** gratuitement : une promesse ne peut être réglée qu'une fois, les appels suivants à `resolve` / `reject` sont ignorés. `race` n'a besoin d'aucun drapeau.
- `Promise.resolve(v)` normalise : valeur simple, promesse native ou *thenable* d'une autre bibliothèque.
- Le cas vide est traité explicitement : sinon `all([])` ne se résoudrait jamais (aucun callback ne décrémenterait le compteur). `race([])` reste en attente pour toujours, comme la version native.
- **Typage** : `T extends readonly unknown[] | []` force l'inférence d'un tuple ; le type mappé `{ -readonly [K in keyof T]: Awaited<T[K]> }` conserve la « tuple-itude ». Les `as AwaitedTuple<T>` sont inévitables : TS ne peut pas prouver qu'un tableau rempli dynamiquement a la forme du tuple.

## Pièges
- `Promise.all` rejette tôt, mais **n'annule rien** : les autres opérations tournent toujours (et leurs erreurs éventuelles sont ignorées).
- `race` avec un timeout : penser à nettoyer le timer (exo 15).
- `any` est utile pour « le premier miroir qui répond », `race` pour « une réponse ou un timeout ».

## Questions d'entretien
- *« Comment exécuter 1000 requêtes mais 10 à la fois ? »* — `Promise.all` ne limite rien : il faut un limiteur de concurrence (exo 17).
