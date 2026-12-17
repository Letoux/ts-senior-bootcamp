# 14 — La boucle d'événements (event loop)
★ Prioritaire · ⏱ ~50 min · Niveau : intermédiaire

## Objectif
Savoir prédire l'ordre d'exécution du code asynchrone, et ne pas bloquer un serveur Node avec un calcul long. Question d'entretien quasi systématique pour un poste back Node.

## Le pont depuis Java
Java = plusieurs threads, chacun exécutant du code bloquant. Node = **un seul thread** pour ton code JS, qui exécute des tâches les unes après les autres :
1. Le code synchrone en cours s'exécute **jusqu'au bout** (rien ne l'interrompt).
2. Puis la file `process.nextTick`, puis les **microtâches** (callbacks de promesses, `await`, `queueMicrotask`), **toutes**, y compris celles ajoutées entre-temps.
3. Puis une **macrotâche** de la phase suivante de la boucle (timers → I/O → `setImmediate` → …), puis de nouveau nextTick + microtâches, etc.

Si ton code synchrone dure 2 s, **aucune** requête HTTP n'est traitée pendant 2 s.

## Énoncé
**Partie 1 — Prédictions.** Lis `snippets.ts` et remplis `answers.ts` avec l'ordre exact du log pour chacun des 6 extraits, **sans exécuter le code**. Les extraits sont lancés depuis un callback de `setTimeout`.

**Partie 2 — Implémentation** dans `exercise.ts` :
1. `yieldToEventLoop()` : promesse qui se résout **après** les timers déjà programmés (une microtâche ne suffit pas).
2. `processInChunks(items, fn, chunkSize)` : traite les éléments par paquets et rend la main entre deux paquets (pas avant le premier). Résultats dans l'ordre. `RangeError` si `chunkSize` n'est pas un entier ≥ 1.

## Lancer la moulinette
```bash
npm run check -- 14
```

## Indices
<details><summary>Indice 1 — l'ordre des files</summary>

Synchrone → `nextTick` → microtâches (promesses, `queueMicrotask`, dans l'ordre d'ajout) → timers → `setImmediate`. Depuis un callback de timer, `setImmediate` passe avant un nouveau `setTimeout(0)` car la phase « check » vient avant le prochain tour des timers.
</details>
<details><summary>Indice 2 — await</summary>

Tout ce qui est **avant** le premier `await` d'une fonction `async` s'exécute de façon synchrone. Ce qui suit est une microtâche.
</details>
<details><summary>Indice 3 — chaînes de promesses</summary>

Un `.then()` n'est mis en file qu'une fois la promesse précédente résolue. Deux chaînes avancent donc d'un cran chacune, à tour de rôle.
</details>

## Pour aller plus loin
- Lance `node --cpu-prof` sur un serveur qui fait un calcul lourd par requête, et regarde la latence des autres requêtes. Solutions : découpage (cet exo), `worker_threads`, ou sortir le calcul du process.

## Questions d'entretien liées
- Explique l'event loop de Node. Différence microtâche / macrotâche ?
- `setImmediate` vs `setTimeout(fn, 0)` vs `process.nextTick` ?
- Node est mono-thread : comment gère-t-il 10 000 connexions ? Et un calcul CPU lourd ?
