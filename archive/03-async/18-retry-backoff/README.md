# 18 — Retry avec backoff exponentiel
★ Prioritaire · ⏱ ~50 min · Niveau : intermédiaire

## Objectif
Écrire un `retry` de qualité production : backoff exponentiel plafonné, jitter, filtre des erreurs réessayables, annulation. Tout dev back finit par en avoir besoin (appels réseau, verrous optimistes, files de messages).

## Le pont depuis Java
Équivalent de `@Retryable` (Spring Retry) ou de Resilience4j `Retry`. Ici, tu l'écris toi-même, et tu le testes **sans attendre réellement** grâce aux faux timers de Vitest.

## Énoncé
Dans `exercise.ts`, `retry(fn, options)` :
- appelle `fn(attempt)` (attempt commence à 1) ; si la promesse est résolue, renvoie sa valeur ;
- en cas d'échec, si `shouldRetry(error, attempt)` (défaut : toujours vrai) et s'il reste des essais (`retries` = nombre de **nouvelles tentatives** après la première ; défaut 3), attend puis réessaie ;
- délai avant la tentative n+1 : `min(maxMs, baseMs × factor^(n−1))` (défauts : `baseMs` 100, `factor` 2, `maxMs` 10 000) ;
- `jitter: "full"` → délai = `random() × délai calculé` ; `"none"` (défaut) → délai exact. `random` est injectable (défaut `Math.random`) ;
- `onRetry(error, attempt, delayMs)` appelé avant chaque attente ;
- après le dernier échec, rejette avec **la dernière erreur** (pas une erreur enveloppée) ;
- `signal` (`AbortSignal`) : si déjà annulé → rejet immédiat sans appeler `fn` ; si annulé pendant une attente → rejet immédiat avec `signal.reason` et le timer est nettoyé.

## Contraintes
- Pas de `any`. Pas de bibliothèque.

## Exemples
```ts
const data = await retry((attempt) => fetchJson(url), {
  retries: 5,
  baseMs: 200,
  jitter: "full",
  shouldRetry: (e) => e instanceof HttpError && e.status >= 500,
});
```
Délais sans jitter, base 100, facteur 2 : 100, 200, 400, 800…

## Lancer la moulinette
```bash
npm run check -- 18
```

## Indices
<details><summary>Indice 1 — la boucle</summary>

`for (let attempt = 1; ; attempt++) { try { return await fn(attempt); } catch (e) { if (attempt > retries || !shouldRetry(e, attempt)) throw e; ... await sleep(delay, signal); } }`
</details>
<details><summary>Indice 2 — sleep annulable</summary>

```ts
new Promise<void>((resolve, reject) => {
  const t = setTimeout(() => { signal?.removeEventListener("abort", onAbort); resolve(); }, ms);
  const onAbort = () => { clearTimeout(t); reject(signal!.reason); };
  signal?.addEventListener("abort", onAbort, { once: true });
});
```
(remplace le `!` par une variable locale non nulle)
</details>

## Questions d'entretien liées
- Pourquoi ajouter du jitter ? (*thundering herd*)
- Quelles erreurs ne faut-il **pas** réessayer ? (400, 401, 404, erreurs de validation, opérations non idempotentes…)
- Qu'est-ce qu'une opération idempotente ? Pourquoi est-ce crucial pour un retry ?
