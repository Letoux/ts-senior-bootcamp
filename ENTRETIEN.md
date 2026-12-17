# Questions d'entretien — réponses courtes

Classées par entretien. Réponds à voix haute **avant** de lire la réponse. Les numéros renvoient aux exercices.

---

## A. TypeScript (questions qui tombent dans tous les entretiens techniques)

**1. `interface` ou `type` ?**
Quasi équivalents pour décrire un objet. `interface` : extensible, erreurs plus lisibles. `type` : indispensable pour unions, tuples, types calculés. Courant : `interface` pour les formes d'objets, `type` pour le reste.

**2. `any`, `unknown`, `never` ?**
`any` désactive le typage. `unknown` accepte tout mais oblige à vérifier avant usage. `never` n'a aucune valeur : exhaustivité des `switch`, fonctions qui lèvent toujours. (08)

**3. Typage structurel : avantage et risque ?**
Compatibilité par la forme, pas par le nom. Risque : un objet plus riche passe partout (mot de passe dans une réponse d'API) ; deux identifiants `number` interchangeables. (01)

**4. Union discriminée ?**
Union de types objets avec une propriété littérale commune (`type`, `kind`). Un test sur cette propriété rétrécit le type ; `default` assigné à `never` vérifie l'exhaustivité. Équivalent des `sealed interface` Java. Idéale pour les nœuds d'un AST. (02, 56)

**5. Narrowing ?**
Rétrécissement du type dans une branche : `typeof`, `instanceof`, `in`, égalité, discriminant, `Array.isArray`, type guards. (08, 29)

**6. `??` vs `||` ?**
`??` ne remplace que `null`/`undefined` ; `||` remplace aussi `0`, `""`, `false`, `NaN`. (03)

**7. `readonly` protège-t-il l'objet ?**
Non : compilation seulement, et superficiel. Runtime : `Object.freeze` (superficiel aussi). (05)

**8. Que garantit TS au runtime ?**
Rien : les types sont effacés. Toute donnée externe doit être validée. (29, 34)

## B. Algo / LeetCode en TS

**9. Les pièges TS / JS en live coding algo ?**
- `sort()` trie en chaînes et mute : `arr.toSorted((a, b) => a - b)` ou `sort((a, b) => a - b)` (09)
- `new Array(n).fill([])` : **le même** tableau partout → `Array.from({ length: n }, () => [])`
- Entiers exacts seulement jusqu'à 2⁵³ − 1 ; au-delà `bigint` ; division entière : `Math.trunc(a / b)`
- Pas de `PriorityQueue`, `TreeMap`, `Deque` : savoir écrire un tas binaire ; `shift()` est O(n) → file avec un index de tête
- Chaînes immuables : construire avec un tableau puis `join("")`
- Pas de `char` : `s.charCodeAt(i)`, `String.fromCharCode(c)` ; `for…of` parcourt les points de code
- `Map` conserve l'ordre d'insertion ; clés comparées par référence (une clé `[i, j]` ne marche pas : utiliser `` `${i},${j}` `` ou `i * cols + j`)
- `noUncheckedIndexedAccess` : `arr[i]` est `T | undefined` ; en entretien, vérifier ou utiliser `!` en le disant à voix haute
- Récursion : la pile sature vers ~10 000 niveaux → version itérative pour les graphes profonds

**10. Complexité de `includes`, `indexOf`, `shift`, `splice`, `slice`, spread ?**
Toutes O(n). `push`/`pop` O(1) amorti. `Map`/`Set` : `get`/`has`/`set` O(1) en moyenne.

**11. Comment tester ta solution sans exécuter le code ?**
Dérouler à la main un petit exemple, puis les cas limites : vide, un élément, doublons, négatifs, tout identique, déjà trié / trié à l'envers, valeurs extrêmes.

**12. Tri topologique ?**
Kahn (degrés entrants + file) ou DFS trois couleurs ; un cycle = des nœuds jamais placés / un nœud « en cours » revisité. O(V + E). (53)

**13. Trie : quand et quelle complexité ?**
Préfixes et autocomplétion : insertion et recherche en O(longueur du mot). (54)

**14. Intervalles : la formule de chevauchement ?**
`[s1, e1)` et `[s2, e2)` se chevauchent si `s1 < e2 && s2 < e1`. Fusion : trier par début puis un passage. (55)

**15. LRU en O(1) ?**
`Map` (ordre d'insertion) : delete + set pour « toucher », première clé = plus ancienne. Sans `Map` ordonnée : table de hachage + liste doublement chaînée. (43)

**16. Comparer / copier en profondeur ?**
Récursion avec une `WeakMap` des nœuds déjà vus pour les cycles. `structuredClone` existe mais ne copie ni fonctions ni prototypes. (52)

## C. Interaction avec une API

**17. Explique l'event loop.**
Le code synchrone va jusqu'au bout ; puis `process.nextTick`, toutes les microtâches (promesses) ; puis une macrotâche (timers, I/O, `setImmediate`) ; et ainsi de suite. (14)

**18. `await` dans un `for` vs `Promise.all` vs `forEach(async…)` ?**
Séquentiel / parallèle sans limite / n'attend rien et perd les erreurs (bug). (15)

**19. `all`, `allSettled`, `race`, `any` ?**
Tout ou premier échec / tout, avec chaque issue / premier réglé / premier succès sinon `AggregateError`. (16)

**20. Appeler une API pour 5 000 éléments, limitée à 10 requêtes simultanées ?**
Limiteur de concurrence (pool de workers ou sémaphore), résultats dans l'ordre, arrêt ou collecte des erreurs selon le besoin. (17)

**21. Retry : bonnes pratiques ?**
Backoff exponentiel plafonné + jitter, uniquement sur erreurs transitoires (5xx, timeouts, 429 en respectant `Retry-After`), uniquement si l'opération est idempotente, à un seul niveau. (18)

**22. Timeout et annulation ?**
`AbortController` / `AbortSignal` passé à `fetch` ; `AbortSignal.timeout(ms)` ; nettoyer timers et listeners. Annulation coopérative. (15, 19)

**23. Pagination ?**
Générateur asynchrone qui demande la page suivante quand la précédente est consommée ; pagination par curseur plutôt qu'`OFFSET`. (20)

**24. Race condition en JS mono-thread ?**
Chaque `await` laisse d'autres tâches s'intercaler : un « lire puis écrire » coupé par un `await` peut être entrelacé. Mutex asynchrone (un process), opération atomique côté serveur (plusieurs instances), *single flight* pour fusionner des requêtes identiques. (21)

**25. Valider la réponse d'une API ?**
La traiter comme `unknown`, la valider avec un schéma (Zod) ou des type guards, ne pas faire de `as`. (29, 34)

**26. Exceptions ou `Result` ? Et `catch (e)` ?**
`Result` pour les échecs attendus (404, validation), exceptions pour l'inattendu. `e` est `unknown` : `instanceof Error`, ou normaliser ; envelopper avec `cause`. (35)

**27. Codes HTTP à connaître ?**
400 / 401 / 403 / 404 / 409 / 413 / 415 / 422 / 429 / 500 / 502 / 503 / 504, et quels sont ceux qu'on peut réessayer. (45, 47)

**28. Idempotence ?**
Répéter l'opération ne change rien après la première fois. GET, PUT, DELETE par définition ; POST avec une clé d'idempotence. Condition pour retry en sécurité. (18)

**29. Promesse rejetée non gérée ?**
`unhandledRejection` ; depuis Node 15, le process se termine. Toujours `await` ou `catch`. (15)

**30. Debounce vs throttle ?**
Une exécution après une période de calme / au plus une par fenêtre. (19)

## D. Bas niveau / AST

**31. Les étapes d'un interpréteur ?**
Tokenizer (texte → jetons avec positions) → parseur (jetons → AST) → évaluation ou transformation (parcours de l'AST). Chaque étape est testable seule. (56)

**32. Comment gérer priorité et associativité dans un parseur à descente récursive ?**
Une fonction par niveau de priorité (`expr` → `term` → `unary` → `primary`) ; boucle `while` pour l'associativité à gauche, récursion pour la droite (`^`). Alternatives : Pratt parsing, shunting-yard. (56)

**33. Comment représenter un AST en TS ?**
Union discriminée de nœuds (`{ type: "bin"; op; left; right }`…) ; les fonctions de parcours font un `switch` exhaustif sur `type`. C'est le *visitor* sans la cérémonie. (02, 56)

**34. Parcours d'arbre : récursif ou itératif ?**
Récursif : lisible. Itératif avec une pile explicite : pour les arbres très profonds (limite de pile). Pré-ordre, post-ordre (évaluation : enfants d'abord), largeur (file). (52, 56, 63)

**35. Erreurs de syntaxe utiles ?**
Indiquer la position et le jeton attendu ; vérifier qu'il ne reste rien après l'expression (`eof`). (56)

**36. Pourquoi ne pas utiliser `eval` ?**
Exécution de code arbitraire. Un interpréteur dédié n'a accès qu'à ce qu'on lui donne. (56)

**37. Diff de deux arbres ?**
Récursion parallèle : mêmes types → descendre, sinon `replace` ; pour les tableaux, par index (naïf) ou alignement (LCS / Myers) ou par identifiant. (63)

**38. Transformer un AST (repliement de constantes, renommage) ?**
Fonction récursive qui reconstruit les nœuds (immuable) : `fold(node)` remplace `bin(num, num)` par `num`. Garder la même union de types en sortie.

## E. System design (à préparer à part, sans code)

**39. Démarche d'un entretien de system design ?**
Clarifier besoins et volumes (utilisateurs, requêtes/s, données) → API → modèle de données → architecture haut niveau → zoom sur 1 ou 2 composants → goulets d'étranglement, pannes, compromis.

**40. Cache : pièges ?**
Taille non bornée, données périmées, cache des erreurs, *stampede*, incohérence entre instances. LRU + TTL, *single flight*, cache partagé (Redis), invalidation. (21, 43)

**41. Rate limiting ?**
Token bucket (rafales contrôlées), fenêtre glissante (précise), fenêtre fixe (simple). État partagé (Redis) ou à la gateway en multi-instances ; 429 + `Retry-After`. (47)

**42. File de travaux asynchrones ?**
Priorités, concurrence bornée, retries avec backoff, file des lettres mortes, persistance (Redis/BullMQ, SQS, Kafka selon le besoin), idempotence des consommateurs. (62)

**43. Plusieurs instances : qu'est-ce qui casse ?**
Tout état en mémoire : cache, verrous, rate limiting, sessions. Les déplacer vers un stockage partagé ou rendre les opérations atomiques en base.

**44. Garantir l'unicité ou l'absence de chevauchement sous concurrence ?**
Contrainte en base (unicité, contrainte d'exclusion), mise à jour conditionnelle, verrouillage optimiste (version) ou pessimiste (`SELECT … FOR UPDATE`). (21)
