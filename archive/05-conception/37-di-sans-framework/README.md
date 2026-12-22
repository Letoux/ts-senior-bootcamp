# 37 — Injection de dépendances sans framework
⏱ ~60 min · Niveau : intermédiaire

## Objectif
Rendre un service testable en rendant ses dépendances **explicites** (base, horloge, génération d'ID, envoi d'emails, logs), puis les assembler dans une *composition root*. Sans conteneur, sans décorateurs : juste des interfaces et des paramètres.

## Le pont depuis Java
Avec Spring, `@Service` + `@Autowired` (ou injection par constructeur) et le conteneur assemble tout. En TS, beaucoup d'équipes n'utilisent **aucun** conteneur : on passe les dépendances au constructeur ou à une fonction *factory*, et un seul fichier (`main.ts`) construit le graphe. C'est l'injection de dépendances « à la main » (*pure DI*). Ce qu'il faut retenir : l'injection est un **principe** (dépendre d'abstractions passées en paramètre), le conteneur n'est qu'un outil.

## Énoncé
Lis `legacy.ts` : `registerUser` dépend d'un singleton de base, de `Math.random`, de `new Date()` et de `fetch`. Réécris-le proprement :

**`service.ts`** (code métier pur, sans aucun accès global) :
1. Les ports (interfaces) : `UserRepository` (`findByEmail`, `insert`), `Clock` (`now(): Date`), `IdGenerator` (`next(): string`), `Mailer` (`send(to, template)`), `Logger` (`warn(message, meta?)`).
2. `EmailTakenError` (`name = "EmailTakenError"`).
3. `createUserService(deps)` renvoie `{ register(email, name) }` :
   - normalise l'email (trim + minuscules) et le nom (trim) ;
   - lève `EmailTakenError` si l'email existe déjà ;
   - crée l'utilisateur avec l'ID et la date fournis par les ports, l'enregistre ;
   - envoie le template `"welcome"` ; si l'envoi échoue, l'inscription **réussit quand même** : on log un avertissement (`logger.warn`) et on renvoie `welcomeEmailSent: false` ;
   - renvoie `{ user, welcomeEmailSent }`.

**`adapters.ts`** (implémentations concrètes) : `InMemoryUserRepository`, `systemClock`, `uuidGenerator` (via `crypto.randomUUID`), `consoleLogger`, `FakeMailer` (enregistre les envois dans `sent`, peut être configuré pour échouer).

**`main.ts`** : `createApp(overrides?)` est la *composition root* : elle construit les adaptateurs par défaut, applique d'éventuels remplacements, et renvoie `{ userService, deps }`.

## Contraintes
- Dans `service.ts` : interdit `new Date(`, `Date.now`, `Math.random`, `fetch`, `crypto`, `console`, `process.env` (la moulinette vérifie).
- Pas de `any`.

## Lancer la moulinette
```bash
npm run check -- 37
```

## Indices
<details><summary>Indice 1</summary>

```ts
export interface UserServiceDeps { users: UserRepository; clock: Clock; ids: IdGenerator; mailer: Mailer; logger: Logger }
export function createUserService(deps: UserServiceDeps) { return { async register(email: string, name: string) { ... } }; }
```
</details>
<details><summary>Indice 2</summary>

`createApp(overrides: Partial<UserServiceDeps> = {})` : `const deps = { ...defaults, ...overrides };`.
</details>

## Questions d'entretien liées
- Qu'est-ce que l'injection de dépendances ? Faut-il un conteneur pour en faire ?
- Comment tester un code qui utilise `Date.now()` ?
- Pourquoi l'échec d'envoi d'email ne doit-il pas faire échouer l'inscription ? (et comment faire mieux : file de messages, *outbox*)
