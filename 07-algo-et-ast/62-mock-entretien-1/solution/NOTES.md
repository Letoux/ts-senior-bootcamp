# Notes — 62 Entretien blanc : file de jobs

## Grille d'évaluation (ce que regarde un interviewer)
| Critère | Attendu pour un senior | Points |
|---|---|---|
| Clarification | Pose des questions avant de coder (ordre à priorité égale ? un job annulé libère-t-il sa place tout de suite ? que renvoie `result` après des échecs ?) | /3 |
| Modélisation | États explicites (`queued`, `retry-wait`, `running`, terminaux), une seule source de vérité | /4 |
| Correction | Concurrence respectée, priorités + FIFO, retries, annulation dans **les trois** états | /5 |
| Robustesse | Pas de double règlement de promesse, pas de fuite (jobs terminés retirés, timers nettoyés), exceptions synchrones de `fn` gérées | /3 |
| Typage | `add<T>` renvoie `JobHandle<T>`, pas de `any` | /2 |
| Lisibilité | Fonctions courtes (`enqueue`, `pump`, `start`, `finish`), noms clairs | /2 |
| Tests / communication | Explique ses choix, cite des cas limites, propose des tests | /1 |
| **Total** | | **/20** |

Repères : < 10 = à retravailler ; 10–14 = correct ; 15+ = niveau senior.

## Points clés de la solution
- `queueMicrotask(pump)` dans `add` : des ajouts synchrones successifs sont tous en file avant le démarrage, donc la priorité est respectée dès le premier job. Alternative à discuter : démarrer immédiatement (latence minimale).
- La file est triée à l'insertion (O(n log n)). Pour de gros volumes : un tas binaire (O(log n)).
- `Promise.resolve().then(() => job.run(...))` : une exception **synchrone** dans `fn` devient un rejet.
- Un job annulé en cours garde sa place jusqu'à ce que sa fonction se termine (elle doit réagir au signal) : on ne peut pas « tuer » une promesse.
- `stats.pending` inclut les jobs en attente de nouvelle tentative.

## Ce qu'on pourrait ajouter (à mentionner en fin d'entretien)
- Persistance (Redis avec BullMQ, base de données) pour survivre aux redémarrages.
- Timeouts par job, backoff exponentiel (exo 18), file des « lettres mortes ».
- Arrêt propre : attendre les jobs en cours avant de quitter le process.
