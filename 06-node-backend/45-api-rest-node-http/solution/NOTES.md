# Notes — 45 API REST sans framework

## Ce que fait un framework pour toi (et que tu viens d'écrire)
1. **Routage** : découper le chemin, comparer aux motifs, extraire et décoder les paramètres, distinguer 404 et 405.
2. **Lecture du corps** : `IncomingMessage` est un stream ; on lit les morceaux (`for await`) en comptant les octets, et on s'arrête au-delà de la limite (413). Sans limite, un client peut envoyer 2 Go et faire tomber le process.
3. **Négociation de contenu** : vérifier `Content-Type` (415), parser le JSON (400 si invalide).
4. **Validation** à la frontière (Zod), avec des détails exploitables par le client.
5. **Traduction des erreurs** en un point unique : `HttpError` pour les erreurs attendues, 500 générique (et log serveur) pour le reste. Jamais de stack ni de message SQL au client.
6. **Sérialisation** des réponses et en-têtes (`Content-Type`, `Location`, `Allow`).

## Choix de statuts
- `201 Created` + `Location` après création ; `204 No Content` après suppression (pas de corps).
- `400` pour une requête mal formée ou invalide (certaines API utilisent `422` pour la validation sémantique).
- `409 Conflict` : état incompatible (doublon, version obsolète).
- `413`, `415` : protections et contrat de format.
- `405` doit lister les méthodes permises dans `Allow`.

## Pièges
- Répondre 413 sans avoir lu tout le corps : le client peut encore être en train d'envoyer ; on ferme la connexion (`Connection: close`).
- `decodeURIComponent` peut lever (`%E0%A4%A`) : à attraper.
- Oublier un `return` après `res.end()` dans du code Node « classique » → `ERR_HTTP_HEADERS_SENT`. Ici, l'architecture « handler renvoie une réponse » évite ce problème.

## Questions d'entretien
- *« Express, Fastify, Hono, NestJS ? »* — Express : historique, écosystème énorme, lent et peu typé. Fastify : performant, schémas JSON, plugins. Hono : léger, multi-runtime (Node, Bun, edge), très bien typé. NestJS : structure à la Spring (modules, DI, décorateurs).
