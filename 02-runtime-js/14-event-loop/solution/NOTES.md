# Notes — 14 Event loop

## Corrigé des prédictions
- **s1** `A D C B` : synchrone d'abord (A, D), puis la microtâche (C), puis le timer (B).
- **s2** `start f1 end f2` : le corps d'une fonction `async` est synchrone jusqu'au premier `await` ; la suite (f2) est une microtâche.
- **s3** `sync nextTick promise microtask` : Node vide la file `nextTick` avant les microtâches ; promesse et `queueMicrotask` partagent la même file (ordre d'ajout).
- **s4** `immediate timeout` : on est dans la phase *timers* ; la boucle passe ensuite par la phase *check* (`setImmediate`) avant de revenir aux timers. Attention : depuis le module principal, l'ordre de ces deux-là n'est **pas** déterministe.
- **s5** `a1 b1 a2 b2` : chaque `.then` n'est mis en file qu'après la résolution du précédent.
- **s6** `m1 t1 t1-micro t2 m1-timer` : microtâches d'abord (m1, qui programme un timer *après* t1 et t2) ; entre deux timers, Node vide les microtâches (t1-micro passe avant t2, depuis Node 11).

## Pourquoi cette solution
- `yieldToEventLoop` doit passer par une **macrotâche** (`setTimeout` ou `setImmediate`). `await Promise.resolve()` ne rend pas la main : les microtâches s'enchaînent sans laisser passer les I/O ni les timers. On peut affamer la boucle avec une récursion de microtâches.
- `setTimeout(0)` garantit de passer après les timers déjà programmés ; `setImmediate` serait aussi valable pour laisser passer les I/O (et plus rapide : pas de délai minimal d'1 ms).
- Pas de `yield` avant le premier paquet : inutile de retarder un travail court.

## Questions d'entretien
- *« Node est-il mono-thread ? »* — Ton JS oui ; libuv a un pool de threads (4 par défaut) pour le DNS, le système de fichiers, la crypto, la compression. Les sockets utilisent les mécanismes asynchrones de l'OS (epoll, kqueue).
- *« Comment détecter un blocage ? »* — `perf_hooks.monitorEventLoopDelay()`, métriques de lag de l'event loop, profils CPU.
