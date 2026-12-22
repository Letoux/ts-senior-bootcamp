# Notes — 43 Cache LRU

## Pourquoi cette solution
- **`Map` ordonnée** : `delete` + `set` déplace une clé en fin d'ordre en O(1) ; `map.entries().next()` donne la plus ancienne en O(1). C'est l'équivalent du `LinkedHashMap(accessOrder = true)` Java.
- **Expiration paresseuse** : on ne purge une entrée expirée que quand on la lit. Simple et O(1). Inconvénient : des entrées expirées occupent de la mémoire jusqu'à leur éviction par capacité. Alternative : un balayage périodique (`setInterval` avec `unref()`), ou une file triée par expiration.
- **`has` sans effet sur l'ordre** : une vérification d'existence ne doit pas fausser la politique d'éviction.
- `expiresAt <= now` : à exactement `ttlMs`, l'entrée est expirée (borne testée).
- **Horloge injectée** : tests déterministes sans faux timers.
- `.next()` puis test de `.done` plutôt que `[...map.keys()][0]` (O(n) !).

## Sans `Map` ordonnée (ce que l'interviewer peut demander)
Table de hachage `clé → nœud` + liste doublement chaînée `tête (récent) ↔ … ↔ queue (ancien)`. `get` : déplacer le nœud en tête. `set` : insérer en tête, retirer la queue si plein. Toutes les opérations en O(1).

## Questions d'entretien
- *« Cache en mémoire avec 5 instances derrière un load balancer ? »* — Chaque instance a son cache : incohérences et taux de hit réduit. Solutions : cache partagé (Redis), TTL courts acceptés, invalidation par événements.
- *« Fuite mémoire ? »* — Un cache sans limite de taille en est une. Toujours borner (taille et/ou TTL).
