# Antisèche Java → TypeScript

Pour chaque notion : ce que tu connais en Java, l'équivalent TS, et le piège. Les numéros renvoient aux exercices.

## Types et objets

| Java | TypeScript | À retenir |
|---|---|---|
| Typage **nominal** (`implements`) | Typage **structurel** : la forme suffit | Un objet plus riche passe partout : construis tes DTO de sortie explicitement (01) |
| `class` pour tout | `type` / `interface` pour les données, fonctions à côté | Les classes restent utiles pour l'état encapsulé (06) |
| `record` | `interface` + `readonly`, ou `Readonly<T>` | `readonly` n'existe qu'à la compilation (05) |
| `sealed interface` + `switch` (Java 21) | **Union discriminée** + `switch` + `never` | L'idiome central de TS (02) |
| `enum` | Union de littéraux + objet `as const` | Les `enum` TS ont des pièges |
| `Object` | `unknown` (sûr) / `any` (à bannir) | `any` désactive le typage dans les deux sens (08) |
| — | `never` | Type vide : exhaustivité, fonctions qui ne rendent jamais la main |
| Value object (`record UserId(long v)`) | **Branded type** | Zéro coût au runtime |
| Surcharge de méthodes | Surcharges de signatures, ou unions | Une seule implémentation (04) |

## null et absence

| Java | TypeScript |
|---|---|
| `null` partout, `NullPointerException` | `null` **et** `undefined`, exclus des types avec `strict` |
| `Optional.map(...).orElse(x)` | `a?.b?.c ?? x` |
| `Objects.requireNonNull` | fonction d'assertion `asserts x is NonNullable<T>` (29) |

Piège : `||` remplace aussi `0`, `""` et `false` ; `??` seulement `null` / `undefined` (03).

## Generics

| Java | TypeScript |
|---|---|
| Effacement des types | Rien au runtime non plus : pas de `new T()`, pas d'`instanceof T` |
| `<T extends Comparable<T>>` | `<T extends { compareTo(o: T): number }>` (structurel) |
| `? extends` / `? super` (variance d'usage) | Variance calculée ; `in` / `out` optionnels sur les paramètres de type |
| `List<Dog>` n'est pas une `List<Animal>` | Les tableaux **sont** covariants en TS (non sûr) |
| — | Types conditionnels, mappés, template literals, `infer` : le système de types est programmable |

## Collections

| Java | TypeScript |
|---|---|
| `List.of`, `ArrayList` | `readonly T[]`, `T[]` |
| `stream().map().filter().collect()` | `arr.map().filter()` (immédiat) ; générateurs pour du paresseux (12, 13) |
| `Collectors.groupingBy` | `Object.groupBy` / `Map.groupBy` |
| `HashMap` avec `equals/hashCode` | `Map` compare les clés **par référence** (pas d'`equals`) |
| `list.sort(cmp)` | `arr.toSorted(cmp)` ; `sort()` **mute** et trie en **chaînes** par défaut |
| `LinkedHashMap(accessOrder)` | `Map` conserve l'ordre d'insertion (43) |

## Nombres et chaînes

| Java | TypeScript |
|---|---|
| `int`, `long`, `double`, `BigDecimal` | `number` (double) partout, `bigint` |
| Entiers exacts sur 64 bits | Exacts jusqu'à 2⁵³ − 1 seulement |
| `BigDecimal` pour l'argent | Centimes entiers (ou bibliothèque décimale) (09) |
| `Integer.parseInt` strict | `parseInt` laxiste (`"10abc"` → 10) ; préférer regex + `Number` (09) |
| `equals` sur les `String` | `===` fonctionne sur les chaînes |

## Fonctions et objets

| Java | TypeScript |
|---|---|
| `this` = toujours l'instance | `this` dépend de l'**appel** ; les fléchées capturent le `this` englobant (10) |
| Lambdas sur variables *effectively final* | Les closures capturent la variable elle-même (10) |
| Classes et héritage figés | Prototypes : `class` est du sucre |
| `private` | `private` (compilation seulement) ou `#private` (runtime) (06) |
| Annotations | Décorateurs (classes et membres uniquement) |
| Patterns GoF (Strategy, Decorator…) | Souvent de simples fonctions d'ordre supérieur |

## Erreurs

| Java | TypeScript |
|---|---|
| Checked exceptions | N'existent pas : `Result<T, E>` pour le métier (35) |
| `catch (IOException e)` | `catch (e)` avec `e: unknown` : on peut lancer **n'importe quoi** |
| `new Exception(msg, cause)` | `new Error(msg, { cause })` |
| `instanceof` sur exceptions | `instanceof` + `name` ; attention aux erreurs non-`Error` |

## Concurrence et asynchrone

| Java | TypeScript / Node |
|---|---|
| Threads, `ExecutorService` | Un seul thread JS + event loop ; libuv pour les I/O (14) |
| `CompletableFuture` | `Promise` (démarre immédiatement, non annulable) (15) |
| `future.get()` (bloquant) | `await` (non bloquant) |
| `allOf` / `anyOf` | `Promise.all` / `allSettled` / `race` / `any` (16) |
| `newFixedThreadPool(n)` | Limiteur de concurrence (17) |
| `Future.cancel` / interruption | `AbortController` / `AbortSignal` (coopératif) (19) |
| `synchronized` | Rien n'interrompt du code synchrone… mais chaque `await` est un point de course : mutex asynchrone (21) |
| `Thread.sleep` dans les tests | Faux timers Vitest (18) |
| Streams I/O | Streams Node + `pipeline` (46) |

## Écosystème

| Java | TypeScript / Node |
|---|---|
| Maven / Gradle | npm / pnpm + `package.json` + `tsconfig.json` |
| Modules multi-projets | Workspaces + project references |
| JUnit 5 + AssertJ + Mockito | Vitest (`describe` / `it` / `expect` / `vi.fn`) |
| PIT (mutation testing) | Stryker |
| Bean Validation + Jackson | Zod / Valibot : un schéma = type + validation (34) |
| Spring Boot | Express / Fastify / Hono / NestJS (NestJS ressemble beaucoup à Spring) |
| Spring DI | Composition manuelle, ou conteneur (tsyringe, Inversify, NestJS) (37) |
| `@ConfigurationProperties` | Schéma Zod sur `process.env` |
| Lombok | Inutile : littéraux objets, spread, parameter properties |
| JVM | Node.js (V8) ; le TS est compilé en JS (ou exécuté directement par Node récent, sans vérification de types) |

## Côté front (Next.js, que tu utilises au travail)
Les mêmes règles s'appliquent : code serveur (Server Components, Route Handlers, Server Actions) = du Node ; mêmes pièges d'asynchrone, de validation aux frontières (les Server Actions reçoivent des données non fiables : valide-les avec Zod) et de sérialisation (seules des données sérialisables traversent la frontière serveur / client).
