# Notes — 15 Promesses : les bases

## Pourquoi cette solution
- `promisify` : le type `[...A, NodeCallback<R>]` (tuple variadique) permet à TS d'inférer **à la fois** les arguments et le résultat. Le cas « pas d'erreur mais pas de résultat » est vérifié au runtime au lieu d'être masqué par un cast.
- `withTimeout` : le piège classique est `Promise.race([p, timeout])`, qui laisse le `setTimeout` vivant → le process Node ne peut pas s'arrêter tant que le timer n'a pas expiré, et les tests « fuient ». Ici on nettoie dans les deux branches. Attention : le timeout **n'annule pas** l'opération sous-jacente, il arrête seulement d'attendre. Pour annuler vraiment : `AbortSignal` (exo 19).
- `getInvoicesForUser` : les étapes dépendantes sont séquentielles (utilisateur → commandes) ; les étapes indépendantes sont parallèles (`Promise.all`). C'est exactement ce qu'on attend en entretien.
- Les fonctions « promisifiées » sont créées une fois au niveau du module, pas à chaque appel.

## Pièges
- `orders.forEach(async (o) => { await ... })` : `forEach` n'attend pas les promesses → la fonction se termine avant les factures et les erreurs sont perdues.
- `Promise.all` rejette dès la première erreur, mais les autres opérations **continuent** en arrière-plan.
- Une promesse rejetée sans `catch` déclenche `unhandledRejection`, qui **termine le process** par défaut depuis Node 15.
- `return await` vs `return` : dans un `try/catch`, `return promise` sans `await` ne passe **pas** par le `catch` si elle est rejetée.

## Questions d'entretien
- *« Quel est le coût de `async/await` ? »* — Négligeable ; c'est du sucre syntaxique sur les promesses. Le vrai coût est la sérialisation involontaire d'opérations indépendantes.
