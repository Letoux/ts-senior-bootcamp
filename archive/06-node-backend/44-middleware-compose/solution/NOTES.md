# Notes — 44 Chaîne de middlewares

## Pourquoi cette solution
- **Récursion `dispatch(i)`** : chaque `next` est une closure qui connaît son index. Le middleware `i` attend `dispatch(i + 1)`, d'où le modèle en oignon.
- **`next` asynchrone** : l'erreur « appelé plusieurs fois » devient une promesse rejetée, gérable comme les autres.
- **`await mw(ctx, next)`** : uniformise les middlewares synchrones et asynchrones, et transforme une exception synchrone en rejet.
- **errorBoundary** en tête de chaîne : un seul endroit traduit les erreurs en réponses HTTP (exo 35 pour la hiérarchie d'erreurs). On ne renvoie jamais la stack au client.
- **timing** avec `finally` : la mesure est écrite même si la suite échoue.

## Express vs Koa
- Express (historique) : `next()` ne renvoie rien d'attendable, les middlewares « après » ne sont pas naturels et les erreurs asynchrones devaient être passées à `next(err)` (Express 5 gère enfin les promesses rejetées).
- Koa, Hono, Fastify (hooks) : modèle asynchrone, `await next()`.

## Questions d'entretien
- *« Dans quel ordre placer les middlewares ? »* — Gestion d'erreurs et logs/traçage en premier (ils englobent tout), puis sécurité (CORS, authentification, rate limiting), puis parsing du corps, puis les routes.
