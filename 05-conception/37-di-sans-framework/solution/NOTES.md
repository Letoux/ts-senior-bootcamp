# Notes — 37 Injection de dépendances sans framework

## Pourquoi cette solution
- **Le métier déclare ce dont il a besoin** (ports) dans ses propres termes : `Clock.now()`, pas « l'API de date de JS ». Les adaptateurs s'y conforment. C'est l'inversion de dépendances (le « D » de SOLID).
- **Factory + paramètre `deps`** plutôt qu'une classe : aussi valable qu'un constructeur. Les deux sont de l'injection.
- **Composition root unique** (`main.ts`) : c'est le seul fichier qui importe les implémentations concrètes. Changer de base ou d'emailing ne touche qu'à lui.
- **Tests sans mocks globaux** : pas de `vi.useFakeTimers`, pas de `vi.mock("node:crypto")`. On passe des faux simples, explicites, typés.
- **Effet secondaire non critique** (email) isolé dans un `try/catch` avec log : l'inscription réussit. En production, on irait plus loin : écrire l'intention d'envoi dans la même transaction que l'utilisateur (*outbox pattern*) et l'envoyer de façon asynchrone avec retry.

## Pièges
- Tout injecter, jusqu'à `JSON.parse` : on injecte ce qui est **non déterministe** (temps, hasard), **lent** ou **externe** (réseau, disque, base), ou **remplaçable**.
- Un objet `deps` fourre-tout passé partout : chaque fonction ne devrait recevoir que ce qu'elle utilise (ici, la déstructuration le rend visible).

## Questions d'entretien
- *« Faut-il un conteneur DI en Node ? »* — Rarement indispensable. Pour une grosse application, NestJS, InversifyJS, tsyringe ou awilix aident (cycle de vie, scopes par requête). Sinon, la composition manuelle est plus simple, explicite et vérifiée par le compilateur.
