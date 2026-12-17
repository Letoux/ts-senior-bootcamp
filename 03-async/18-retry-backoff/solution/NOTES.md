# Notes — 18 Retry avec backoff

## Pourquoi cette solution
- Une boucle `for (;;)` avec `return await` dans un `try` : le `await` est indispensable pour que le rejet passe dans le `catch`.
- **Backoff exponentiel plafonné** : laisse au service le temps de récupérer sans attendre indéfiniment.
- **Full jitter** (`random() × délai`) : si 1 000 clients échouent en même temps, sans jitter ils réessaient tous en même temps (*thundering herd*) et refont tomber le service. Le jitter étale la charge (article de référence : « Exponential Backoff And Jitter », AWS Architecture Blog).
- **Dépendances injectées** (`random`, timers via faux timers) : tests déterministes et instantanés.
- `signal.throwIfAborted()` avant chaque tentative + `sleep` annulable qui nettoie son timer et son listener : pas de fuite.
- On relance **la dernière erreur telle quelle** : l'appelant peut faire `instanceof` dessus.

## Pièges
- Réessayer des opérations **non idempotentes** (un paiement !) : il faut une clé d'idempotence côté serveur.
- Réessayer les erreurs client (400, 401, 404, validation) : inutile, ça échouera pareil.
- Empiler les retries : client HTTP qui retry × service qui retry × base qui retry = amplification massive. On retry à **un seul** niveau, idéalement le plus haut.
- Combiner avec un *circuit breaker* pour arrêter d'insister sur un service tombé.

## Questions d'entretien
- *« Comment tester du code avec des délais ? »* — Faux timers (`vi.useFakeTimers()`, `advanceTimersByTimeAsync`), ou injection d'une fonction `sleep`.
