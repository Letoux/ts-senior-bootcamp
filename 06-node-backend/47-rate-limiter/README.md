# 47 — Rate limiting : token bucket et fenêtre glissante
⏱ ~60 min · Niveau : intermédiaire

## Objectif
Limiter le débit d'appels (par client, par IP, par clé d'API) avec les deux algorithmes classiques, testés de façon déterministe grâce à une horloge injectée, puis les brancher comme middleware HTTP (réponse 429 avec `Retry-After`). Sujet fréquent d'entretien de conception (« conçois un rate limiter »).

## Le pont depuis Java
Équivalent du `RateLimiter` de Guava (token bucket) ou de Resilience4j/Bucket4j. Différence d'exercice : tu l'écris, et tu le testes sans `Thread.sleep`.

## Énoncé
Dans `exercise.ts` :
1. `TokenBucket({ capacity, refillPerSecond, now })` :
   - démarre plein ; se remplit **continûment** (`refillPerSecond` jetons par seconde, fractions comprises) sans dépasser `capacity` ;
   - `tryRemove(n = 1)` : retire `n` jetons s'ils sont disponibles et renvoie `true`, sinon `false` sans rien retirer ;
   - `available()` : jetons disponibles (nombre réel) ;
   - `msUntilAvailable(n = 1)` : délai avant de pouvoir retirer `n` jetons (0 si possible tout de suite ; `Infinity` si `n > capacity`).
2. `SlidingWindowLimiter({ limit, windowMs, now })` (« sliding log ») :
   - `hit(key)` → `{ allowed, remaining, retryAfterMs }` : au plus `limit` requêtes acceptées par clé sur toute fenêtre de `windowMs` ;
   - une requête **refusée** ne compte pas ;
   - `retryAfterMs` : délai avant qu'une place se libère (0 si accepté) ;
   - `size` : nombre de clés suivies ; les clés sans requête récente sont nettoyées au fil de l'eau (au moins lors de `prune()`).
3. `rateLimit({ limiter, keyOf })` : middleware (même forme que l'exo 44) qui, si la requête est refusée, met `status = 429`, `body = { error: "Trop de requêtes" }`, en-tête `retry-after` en **secondes arrondies au supérieur**, et n'appelle pas `next`. Dans tous les cas, en-tête `x-ratelimit-remaining`.

## Contraintes
- Pas de `setInterval`/`setTimeout` : tout est calculé à partir de `now()`. Pas de `any`.

## Lancer la moulinette
```bash
npm run check -- 47
```

## Indices
<details><summary>Indice 1 — remplissage paresseux</summary>

Garde `tokens` et `lastRefill`. À chaque appel : `tokens = min(capacity, tokens + (now - lastRefill) / 1000 * refillPerSecond)`, `lastRefill = now`.
</details>
<details><summary>Indice 2 — fenêtre glissante</summary>

Par clé, un tableau des horodatages acceptés. Retire ceux `<= now - windowMs`. S'il en reste `limit`, refuse ; `retryAfterMs = oldest + windowMs - now`.
</details>

## Questions d'entretien liées
- Token bucket vs fenêtre fixe vs fenêtre glissante : avantages et défauts ?
- Comment faire du rate limiting avec plusieurs instances ? (Redis : `INCR` + `EXPIRE`, scripts Lua, ou un service dédié / API gateway)
- Que renvoyer au client ? (429, `Retry-After`, en-têtes `RateLimit-*`)
