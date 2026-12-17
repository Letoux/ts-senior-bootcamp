# Notes — 06 Classes

## Pourquoi cette solution
- `#balance` est un **champ privé ECMAScript** : inaccessible hors de la classe même au runtime, absent de `JSON.stringify`, `Object.keys`, des outils de debug génériques. `private` (mot-clé TS) n'est qu'une vérification à la compilation : `(acc as any).balance` le contourne.
- **Parameter properties** (`constructor(readonly id: string, private readonly clock = ...)`) : moins de code répétitif qu'en Java. Remarque : elles sont incompatibles avec l'option `erasableSyntaxOnly` (TS 5.8+), utilisée quand on exécute du TS sans compilation (Node `--experimental-strip-types`). Certaines équipes les bannissent pour cette raison.
- `override readonly name = "InsufficientFundsError"` : `name` est ce qui s'affiche dans les stack traces et les logs. Avec `target` ≥ ES2015, `instanceof` fonctionne sans `Object.setPrototypeOf`.
- **Horloge injectée** : rend `history()` testable de façon déterministe (exo 37).
- `withdraw` vérifie **avant** de modifier quoi que ce soit : pas d'état à moitié modifié en cas d'erreur.
- `AuditedAccount` : patron Décorateur par composition. Il fonctionne avec **n'importe quel** `Account` présent ou futur, ce qu'un héritage (`AuditedSavingsAccount`, `AuditedCheckingAccount`…) ne permettrait pas sans explosion combinatoire.

## Pièges
- Les nombres flottants pour de l'argent : `0.1 + 0.2 !== 0.3`. En vrai, stocke des centimes entiers (exo 09).
- `catch (e)` : `e` est `unknown` (avec `strict`) ; on ne peut pas faire `e.name` sans vérifier `e instanceof Error`.

## Questions d'entretien
- *« Quand utiliser une classe en TS ? »* — Quand il y a un état encapsulé avec des invariants (un compte, une connexion, un cache), ou pour l'interop avec un framework. Pour des données qui transitent : types + fonctions.
- *« Composition vs héritage ? »* — L'héritage couple fortement et ne permet qu'un parent ; la composition assemble des comportements indépendants et se teste mieux.
