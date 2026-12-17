# 44 — Chaîne de middlewares façon Koa
⏱ ~50 min · Niveau : intermédiaire

## Objectif
Écrire `compose(middlewares)`, le cœur de Koa (et l'idée derrière Express, Hono, les intercepteurs…). Un middleware fait quelque chose **avant**, appelle `await next()`, puis fait quelque chose **après** : c'est le « modèle en oignon ». Exercice classique de live coding back.

## Le pont depuis Java
C'est la `FilterChain` des Servlets (`chain.doFilter(req, res)`) ou les `HandlerInterceptor` de Spring, en asynchrone : `await next()` attend que **toute** la suite de la chaîne soit terminée.

## Énoncé
Dans `exercise.ts` :
1. `compose(middlewares)` renvoie `(ctx, final?) => Promise<void>` :
   - appelle le premier middleware avec `(ctx, next)` ; `next()` appelle le suivant, et ainsi de suite ; après le dernier, `next()` appelle `final` s'il existe ;
   - un middleware qui n'appelle pas `next()` **court-circuite** la suite ;
   - une erreur (synchrone ou asynchrone) remonte jusqu'aux middlewares précédents (qui peuvent la `try/catch` autour de `await next()`), puis rejette la promesse finale ;
   - appeler `next()` deux fois dans le même middleware → erreur `next() appelé plusieurs fois` ;
   - `compose([])` est valide.
2. `errorBoundary(onError)` : middleware qui attrape toute erreur de la suite, met `ctx.status = 500` (ou `err.status` si l'erreur porte un `status` numérique), `ctx.body = { error: message }`, appelle `onError(err)`, et ne relance pas.
3. `timing(now)` : mesure la durée de la suite et l'écrit dans `ctx.headers["x-response-time"]` (`"12ms"`), même si la suite échoue (puis relance).

## Contraintes
- Pas de `any`. Pas de bibliothèque.

## Exemples
```ts
const app = compose<HttpContext>([
  errorBoundary(console.error),
  timing(Date.now),
  async (ctx, next) => { if (!ctx.headers["authorization"]) { ctx.status = 401; return; } await next(); },
  async (ctx) => { ctx.status = 200; ctx.body = { hello: "world" }; },
]);
```

## Lancer la moulinette
```bash
npm run check -- 44
```

## Indices
<details><summary>Indice 1</summary>

```ts
const dispatch = async (i: number): Promise<void> => {
  const mw = middlewares[i];
  if (!mw) return final?.();
  let called = false;
  await mw(ctx, () => { if (called) throw ...; called = true; return dispatch(i + 1); });
};
```
Attention : le `throw` dans `next` doit produire une promesse rejetée, pas une exception synchrone qui casserait l'appelant.
</details>

## Questions d'entretien liées
- Différence entre middleware Express (`next()` sans attendre) et Koa (`await next()`) ?
- Comment gérer les erreurs de façon centralisée dans une API ?
