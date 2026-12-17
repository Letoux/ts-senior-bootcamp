# 62 — Entretien blanc n°1 : file de jobs en mémoire
★ Prioritaire · ⏱ 45 min chronométrées · Niveau : avancé

> **Conditions d'entretien** : chrono de 45 minutes, pas d'indices, pas d'assistant IA, documentation MDN / Node autorisée. Parle à voix haute (ou écris tes réflexions en commentaire) comme si un interviewer t'écoutait. À la fin du temps, lance la moulinette, puis compare avec la grille d'évaluation de `solution/NOTES.md`.

## Le sujet (tel qu'un recruteur le donnerait)

« Nous traitons des tâches en arrière-plan (génération de PDF, appels à des API partenaires). Écris une petite file de jobs **en mémoire** :

- On ajoute un job avec une fonction asynchrone et une **priorité** (plus grand = plus urgent ; à priorité égale, premier arrivé premier servi).
- Au plus **`concurrency`** jobs s'exécutent en même temps.
- Un job qui échoue est **relancé** jusqu'à `maxRetries` fois, après `retryDelayMs` ms (par défaut 0). Pendant cette attente, il ne compte pas dans la concurrence.
- On peut **annuler** un job : s'il attend, il ne s'exécutera jamais ; s'il tourne, on prévient la fonction via un `AbortSignal` et on ne le relance pas. Dans les deux cas, sa promesse est rejetée avec une `CancelledError`.
- On veut des **statistiques** et pouvoir **attendre que la file soit vide**. »

## API attendue (`exercise.ts`)
```ts
const queue = createJobQueue({ concurrency: 2, maxRetries: 3, retryDelayMs: 100 });
const job = queue.add((signal) => generatePdf(order, signal), { priority: 10 });
job.id;            // string unique
await job.result;  // valeur renvoyée par la fonction, ou rejet (dernière erreur, ou CancelledError)
job.cancel();      // true si le job a pu être annulé (en attente ou en cours), false s'il était déjà terminé
queue.stats();     // { pending, running, completed, failed, cancelled }
await queue.onIdle(); // résolue quand plus rien n'est en attente ni en cours (immédiatement si déjà vide)
```
`pending` compte les jobs en attente **et** ceux qui attendent une nouvelle tentative. La fonction d'un job reçoit l'`AbortSignal` et le numéro de tentative (`(signal, attempt) => Promise<T>`, `attempt` commence à 1).

## Lancer la moulinette
```bash
npm run check -- 62
```
