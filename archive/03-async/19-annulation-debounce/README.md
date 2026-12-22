# 19 — Annulation (AbortSignal), debounce et throttle
⏱ ~60 min · Niveau : intermédiaire

## Objectif
Annuler proprement une opération asynchrone avec `AbortController`/`AbortSignal`, et contrôler la fréquence d'appel d'une fonction avec `debounce` et `throttle` (classiques de live coding).

## Le pont depuis Java
Une `Promise` ne s'annule pas (pas de `future.cancel(true)`). Le standard est un **jeton d'annulation coopératif** : `AbortSignal`, accepté par `fetch`, les streams Node, `setTimeout` de `node:timers/promises`, les clients de base de données… Proche du `CancellationToken` de C# ou de l'interruption de thread en Java : la tâche doit **vérifier** le signal.

## Énoncé
Dans `exercise.ts` :
1. `TimeoutError` (`name = "TimeoutError"`) et `runWithTimeout(task, ms, parentSignal?)` :
   - appelle `task(signal)` avec un signal qui s'annule si le délai expire **ou** si `parentSignal` est annulé ;
   - à expiration : le signal passé à la tâche est annulé avec une `TimeoutError`, et la promesse renvoyée est rejetée avec cette même erreur, **même si la tâche ignore le signal** ;
   - si le parent est annulé : rejet avec `parentSignal.reason` ; si le parent est déjà annulé, la tâche n'est pas appelée ;
   - tout est nettoyé (timer, listener sur le parent) quand c'est fini.
2. `debounce(fn, wait, { leading = false, trailing = true })` : n'appelle `fn` qu'après `wait` ms sans nouvel appel (avec les derniers arguments). Avec `leading`, appelle aussi au premier appel d'une rafale. Méthodes : `cancel()`, `flush()` (exécute immédiatement l'appel en attente), `pending()`.
3. `throttle(fn, wait)` : appelle `fn` immédiatement, puis au plus une fois par fenêtre de `wait` ms ; un appel survenu pendant la fenêtre est exécuté à la fin de la fenêtre, avec les **derniers** arguments.

## Contraintes
- Pas de `any`. Pas de bibliothèque (lodash…).

## Exemples
```ts
const search = debounce((q: string) => api.search(q), 300);
search("t"); search("ty"); search("typ");   // un seul appel, 300 ms après "typ", avec "typ"

await runWithTimeout((signal) => fetch(url, { signal }), 2000);
```

## Lancer la moulinette
```bash
npm run check -- 19
```

## Indices
<details><summary>Indice 1 — runWithTimeout</summary>

Crée ton propre `AbortController`. Lance la tâche, et en parallèle une promesse qui se rejette quand le contrôleur est annulé (`controller.signal.addEventListener("abort", ...)`). Fais la course entre les deux, puis nettoie dans un `finally`.
</details>
<details><summary>Indice 2 — debounce</summary>

État : `timer`, `lastArgs`. À chaque appel : `clearTimeout(timer)` puis nouveau `setTimeout`. Pour `leading` : appelle immédiatement si aucun timer n'était en cours.
</details>

## Questions d'entretien liées
- Différence entre debounce et throttle ? Un cas d'usage de chacun ?
- Comment annuler un `fetch` ? Et une requête SQL en cours ?
