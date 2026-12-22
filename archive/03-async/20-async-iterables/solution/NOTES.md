# Notes — 20 Itérables asynchrones

## Pourquoi cette solution
- **Pull et contre-pression** : un générateur asynchrone ne calcule la valeur suivante que quand le consommateur la demande. `paginate` ne fait donc l'appel réseau suivant que lorsque la page courante est épuisée.
- **Fermeture propre** : sortir d'un `for await` (`return`, `break`, exception) appelle `return()` sur la source, ce qui remonte toute la chaîne (`takeAsync` → `paginate`). Aucune page en trop n'est chargée.
- **mapAsync ordonné** : une file FIFO de promesses déjà lancées. Le `yield await queue.shift()` attend la plus ancienne ; les autres continuent en parallèle. Le `p.catch(() => undefined)` évite un `unhandledRejection` pour une promesse rejetée avant qu'on ne l'attende (on la ré-attend ensuite, donc l'erreur est bien propagée).
- Les `as Promise<R>` sur `shift()` : la longueur vient d'être vérifiée, TS ne peut pas le savoir.

## Pièges
- `for await` sur un tableau de promesses les attend une par une, mais elles ont toutes **déjà démarré**.
- Un `async function*` qui fait `yield` dans un `try/finally` : le `finally` s'exécute à la fermeture anticipée, bon endroit pour libérer un curseur de base de données.
- Les streams Node (`Readable`) sont aussi des itérables asynchrones : `for await (const chunk of fs.createReadStream(...))` (exo 46).

## Questions d'entretien
- *« Comment exporter 10 millions de lignes en CSV ? »* — Curseur côté base (ou pagination par clé, pas par `OFFSET`) → itérable asynchrone → transformation → stream d'écriture, sans jamais tout avoir en mémoire.
