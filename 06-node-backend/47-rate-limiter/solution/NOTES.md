# Notes — 47 Rate limiting

## Les algorithmes
| Algorithme | Principe | Pour | Contre |
|---|---|---|---|
| Fenêtre fixe | compteur remis à zéro à chaque minute | trivial, O(1) mémoire | rafale double à la frontière (59 s + 61 s) |
| Fenêtre glissante (log) | horodatages des requêtes acceptées | exact | mémoire O(limite) par clé |
| Fenêtre glissante (compteur pondéré) | approximation à partir de deux fenêtres fixes | O(1), bonne précision | approximatif |
| Token bucket | jetons qui se remplissent à débit constant | autorise des rafales contrôlées, lisse le débit | un peu plus de calcul |

## Pourquoi cette solution
- **Calcul paresseux** à partir de l'horloge : pas de timer par clé (avec 1 million de clés, un timer chacune serait catastrophique), et des tests instantanés et déterministes.
- **Les refus ne comptent pas** : sinon un client qui insiste ne serait jamais débloqué.
- **Nettoyage** des clés inactives : sinon fuite mémoire (une clé par IP vue depuis le démarrage).
- `Retry-After` en secondes entières arrondies au supérieur (le format standard), plus `x-ratelimit-remaining` (le standard `RateLimit` des en-têtes HTTP est en cours de normalisation).

## En production
- Plusieurs instances : l'état doit être partagé (Redis : `INCR` + `PEXPIRE`, ou un script Lua atomique pour le token bucket), ou délégué à l'API gateway / au reverse proxy.
- Choisir la **clé** : IP (attention aux proxies et à `X-Forwarded-For` falsifiable), utilisateur authentifié, clé d'API, route.

## Questions d'entretien
- *« Conçois un rate limiter pour une API publique. »* — Clarifier : limites par client et par route, précision requise, nombre d'instances, comportement en cas de panne de Redis (*fail open* ou *fail closed*), en-têtes renvoyés, observabilité.
