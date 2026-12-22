# Notes — 19 Annulation, debounce, throttle

## Pourquoi cette solution
- **runWithTimeout** : on crée un contrôleur local qui fusionne deux causes d'annulation (délai, parent). La tâche reçoit le signal (annulation coopérative : `fetch`, clients DB…), et une promesse « sentinelle » garantit qu'on n'attend pas indéfiniment une tâche qui l'ignore. Le `finally` nettoie timer et listeners : sur un serveur qui traite des millions de requêtes, un listener oublié sur un signal parent long = fuite mémoire.
- Sur Node récent, `AbortSignal.any([parent, AbortSignal.timeout(ms)])` fait une partie du travail nativement (mais `AbortSignal.timeout` n'est pas contrôlable par les faux timers).
- **debounce** : un seul timer, réarmé à chaque appel. `leading` déclenche au début d'une rafale (détectée par l'absence de timer). `flush` est utile à l'arrêt d'un process pour ne pas perdre la dernière écriture.
- **throttle** : la fenêtre est « prolongée » si un appel différé est exécuté, pour garantir l'espacement d'au moins `wait` entre deux appels.

## Pièges
- Annuler ne « tue » rien : la tâche doit écouter le signal. Une boucle CPU qui ne vérifie pas `signal.aborted` continue.
- `signal.reason` vaut une `DOMException` « AbortError » par défaut si on appelle `abort()` sans argument.

## Cas d'usage
- **debounce** : recherche pendant la saisie, sauvegarde automatique, recalcul après un redimensionnement, regroupement d'événements de fichiers (`fs.watch` émet souvent plusieurs événements).
- **throttle** : métriques, logs, événements de scroll, rafraîchissement de progression.

## Questions d'entretien
- *« Comment annuler une requête HTTP quand le client se déconnecte ? »* — Créer un `AbortController` par requête, l'annuler sur l'événement `close` de la requête, et passer le signal à tous les appels en aval.
