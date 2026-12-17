# 45 — Une API REST sans framework (`node:http`)
★ Prioritaire · ⏱ ~120 min · Niveau : avancé

## Objectif
Construire une API CRUD propre **sans framework** : routeur maison, lecture du corps de requête en flux avec limite de taille, validation, codes HTTP corrects, gestion d'erreurs centralisée. Si tu sais faire ça, Express, Fastify ou Hono ne seront qu'une question d'API. En entretien, c'est la preuve que tu comprends ce que le framework fait pour toi.

## Le pont depuis Java
L'équivalent serait d'écrire un `HttpServlet` à la main sans Spring MVC : parser l'URL, router, lire l'`InputStream`, mapper les erreurs en statuts. En Node, `http.createServer((req, res) => …)` donne un `IncomingMessage` (un **stream** lisible) et un `ServerResponse`.

## Énoncé
`repo.ts` est fourni. Écris :

**`router.ts`** : `class Router`
- `add(method, pattern, handler)` avec des motifs `/tasks/:id` ; le handler reçoit `params` typé d'après le motif (indice : un *template literal type* récursif qui extrait les noms de paramètres, voir l'indice 4).
- `match(method, path)` → `{ kind: "found", handler, params }` | `{ kind: "not-found" }` | `{ kind: "method-not-allowed", allowed: string[] }`.

**`app.ts`** : `createApp({ repo })` renvoie un `(req, res) => void` pour `http.createServer`.

| Route | Succès | Erreurs |
|---|---|---|
| `GET /tasks?limit&offset&done` | `200 { items, total, limit, offset }` (`limit` 1–100, défaut 20 ; `offset` ≥ 0, défaut 0 ; `done` = `true`/`false`) | `400` paramètre invalide |
| `POST /tasks` `{ title, done? }` | `201` + en-tête `Location: /tasks/<id>` + la tâche | `415` si `Content-Type` n'est pas JSON, `400` JSON invalide ou validation (`title` : chaîne non vide après trim, ≤ 200 caractères ; `done` : booléen), `409` titre déjà pris (insensible à la casse), `413` corps > 10 Ko |
| `GET /tasks/:id` | `200` | `404` |
| `PATCH /tasks/:id` `{ title?, done? }` | `200` | `400`, `404`, `415`, `413` |
| `DELETE /tasks/:id` | `204` sans corps | `404` |
| route inconnue | | `404 { error: "Route introuvable" }` |
| méthode non supportée | | `405` + en-tête `Allow: GET, POST` |
| exception inattendue | | `500 { error: "Erreur interne" }` (jamais de détail technique) |

Toutes les réponses avec corps sont en JSON (`Content-Type: application/json; charset=utf-8`). Les erreurs ont la forme `{ error: string, details?: unknown }`.

## Contraintes
- Pas d'Express, Fastify, Hono… Zod est autorisé pour la validation. Pas de `any`.
- Lecture du corps **en flux** : arrête de lire et réponds 413 dès que la limite est dépassée (ne charge pas 1 Go en mémoire pour le rejeter ensuite).

## Lancer la moulinette
```bash
npm run check -- 45
```
Les tests démarrent ton serveur sur un port libre et l'appellent avec `fetch`.

## Indices
<details><summary>Indice 1 — lire le corps</summary>

```ts
async function readBody(req: IncomingMessage, limit: number): Promise<string> {
  let size = 0; const chunks: Buffer[] = [];
  for await (const chunk of req) { size += chunk.length; if (size > limit) throw new HttpError(413, "Corps trop volumineux"); chunks.push(chunk); }
  return Buffer.concat(chunks).toString("utf8");
}
```
</details>
<details><summary>Indice 2 — erreurs</summary>

Une classe `HttpError(status, message, details?)`. Les handlers lèvent des `HttpError` ; un unique `try/catch` autour du dispatch les transforme en réponses, et transforme tout le reste en 500 (en le loggant côté serveur).
</details>
<details><summary>Indice 3 — l'URL</summary>

`new URL(req.url ?? "/", "http://localhost")` donne `pathname` et `searchParams`.
</details>

<details><summary>Indice 4 — typer les paramètres d'après le motif</summary>

```ts
type ParamNames<P extends string> =
  P extends `${string}:${infer Param}/${infer Rest}` ? Param | ParamNames<Rest>
  : P extends `${string}:${infer Param}` ? Param
  : never;
type RouteParams<P extends string> = { [K in ParamNames<P>]: string };
```
</details>

## Questions d'entretien liées
- 400 vs 422, 401 vs 403, 404 vs 410, 409, 413, 415 : quand les utiliser ?
- Qu'est-ce que l'idempotence ? Quelles méthodes HTTP sont idempotentes ?
- Pourquoi limiter la taille du corps ? Qu'est-ce qu'une attaque par épuisement de ressources ?
