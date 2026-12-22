# LeetCode en TypeScript, hors ligne

**50 problèmes classiques d'entretien, dont 26 prioritaires (★)**, classés par technique. Énoncés, tests, indices et solutions sont en local : une fois les dépendances installées, aucune connexion n'est nécessaire.

Chaque énoncé contient une section **« Syntaxe TS utile »** : le temps passe sur la solution, pas sur la recherche de syntaxe. Le reste est dans [AIDE-MEMOIRE.md](AIDE-MEMOIRE.md).

Une technique inconnue ? Lis d'abord sa fiche dans [`fiches/`](fiches/README.md) : un exemple concret déroulé pas à pas et le code type à retenir.

## Résoudre un problème

1. Lis le `README.md` du problème.
2. Code dans `exercise.ts`.
3. Lance `pnpm check 01`.
4. Une fois validé, lis `solution/NOTES.md` : complexité, pièges et relances d'entretien.

N'ouvre pas `solution/` avant d'avoir essayé. Bloqué ? Ouvre les indices un par un. Toujours bloqué après 20 à 30 minutes ? Lis la solution, puis refais le problème le lendemain avec `pnpm reset`.

## Commandes

| Commande | Effet |
|---|---|
| `pnpm check 01` | Vérifie ton code : compilation, tests, lint. Accepte aussi un bout du nom : `pnpm check two-sum` |
| `pnpm vitest 01-two-sum` | Relance les tests à chaque sauvegarde (`q` pour quitter). Tes `console.log` s'affichent |
| `pnpm reset 01` | Remet le problème à zéro. Ton code est sauvegardé dans `essais/` |
| `pnpm progress` | Tableau de progression |
| `pnpm check 01 --solution` | Vérifie la solution type, sans toucher à ton code |
| `pnpm verify-solutions` | Contrôle l'outillage : chaque solution type doit réussir |

Si `node_modules` a disparu : `pnpm install --offline --frozen-lockfile`.

## La méthode, comme en entretien

1. **Reformule** le problème et déroule un exemple à la main.
2. **Cas limites** : vide, un seul élément, doublons, négatifs.
3. Donne la **solution naïve** et sa complexité.
4. Cherche **ce qui est recalculé** : une `Map` ou un `Set` suffit souvent à l'éviter.
5. Code en parlant à voix haute, puis annonce la complexité en temps et en mémoire.

## Les problèmes

Fais d'abord les ★ dans l'ordre, puis les autres.

### Hash map et Set
| n° | ★ | Problème | Niveau | Durée |
|---|---|---|---|---|
| 01 | ★ | [Two Sum](01-hash-map/01-two-sum/README.md) | facile | 15 min |
| 02 |  | [Contains Duplicate](01-hash-map/02-contains-duplicate/README.md) | facile | 5 min |
| 03 | ★ | [Valid Anagram](01-hash-map/03-valid-anagram/README.md) | facile | 10 min |
| 04 |  | [First Unique Character](01-hash-map/04-first-unique-character/README.md) | facile | 10 min |
| 05 | ★ | [Group Anagrams](01-hash-map/05-group-anagrams/README.md) | moyen | 20 min |
| 06 | ★ | [Top K Frequent Elements](01-hash-map/06-top-k-frequent/README.md) | moyen | 20 min |
| 07 |  | [Intersection of Two Arrays II](01-hash-map/07-intersection-of-two-arrays/README.md) | facile | 10 min |
| 08 |  | [Product of Array Except Self](01-hash-map/08-product-except-self/README.md) | moyen | 25 min |
| 09 | ★ | [Longest Consecutive Sequence](01-hash-map/09-longest-consecutive/README.md) | moyen | 25 min |
| 10 |  | [Subarray Sum Equals K](01-hash-map/10-subarray-sum-equals-k/README.md) | moyen | 30 min |

### Deux pointeurs et fenêtre glissante
| n° | ★ | Problème | Niveau | Durée |
|---|---|---|---|---|
| 11 |  | [Valid Palindrome](02-deux-pointeurs-et-fenetre/11-valid-palindrome/README.md) | facile | 10 min |
| 12 |  | [Move Zeroes](02-deux-pointeurs-et-fenetre/12-move-zeroes/README.md) | facile | 10 min |
| 13 | ★ | [3Sum](02-deux-pointeurs-et-fenetre/13-three-sum/README.md) | moyen | 35 min |
| 14 |  | [Container With Most Water](02-deux-pointeurs-et-fenetre/14-container-with-most-water/README.md) | moyen | 20 min |
| 15 | ★ | [Best Time to Buy and Sell Stock](02-deux-pointeurs-et-fenetre/15-best-time-to-buy-stock/README.md) | facile | 15 min |
| 16 | ★ | [Longest Substring Without Repeating Characters](02-deux-pointeurs-et-fenetre/16-longest-substring-without-repeating/README.md) | moyen | 25 min |
| 17 |  | [Longest Repeating Character Replacement](02-deux-pointeurs-et-fenetre/17-character-replacement/README.md) | moyen | 30 min |

### Pile et recherche binaire
| n° | ★ | Problème | Niveau | Durée |
|---|---|---|---|---|
| 18 | ★ | [Valid Parentheses](03-pile-et-recherche-binaire/18-valid-parentheses/README.md) | facile | 15 min |
| 19 |  | [Min Stack](03-pile-et-recherche-binaire/19-min-stack/README.md) | moyen | 20 min |
| 20 | ★ | [Daily Temperatures](03-pile-et-recherche-binaire/20-daily-temperatures/README.md) | moyen | 25 min |
| 21 |  | [Evaluate Reverse Polish Notation](03-pile-et-recherche-binaire/21-evaluate-rpn/README.md) | moyen | 15 min |
| 22 | ★ | [Binary Search](03-pile-et-recherche-binaire/22-binary-search/README.md) | facile | 10 min |
| 23 |  | [Search in Rotated Sorted Array](03-pile-et-recherche-binaire/23-search-rotated-array/README.md) | moyen | 30 min |

### Listes chaînées
| n° | ★ | Problème | Niveau | Durée |
|---|---|---|---|---|
| 24 | ★ | [Reverse Linked List](04-listes-chainees/24-reverse-linked-list/README.md) | facile | 15 min |
| 25 | ★ | [Merge Two Sorted Lists](04-listes-chainees/25-merge-two-sorted-lists/README.md) | facile | 15 min |
| 26 |  | [Linked List Cycle](04-listes-chainees/26-linked-list-cycle/README.md) | facile | 10 min |
| 27 |  | [Remove Nth Node From End of List](04-listes-chainees/27-remove-nth-from-end/README.md) | moyen | 20 min |
| 28 | ★ | [LRU Cache](04-listes-chainees/28-lru-cache/README.md) | moyen | 35 min |

### Arbres
| n° | ★ | Problème | Niveau | Durée |
|---|---|---|---|---|
| 29 | ★ | [Maximum Depth of Binary Tree](05-arbres/29-max-depth-binary-tree/README.md) | facile | 10 min |
| 30 |  | [Invert Binary Tree](05-arbres/30-invert-binary-tree/README.md) | facile | 10 min |
| 31 | ★ | [Same Tree](05-arbres/31-same-tree/README.md) | facile | 10 min |
| 32 | ★ | [Binary Tree Level Order Traversal](05-arbres/32-level-order-traversal/README.md) | moyen | 20 min |
| 33 | ★ | [Validate Binary Search Tree](05-arbres/33-validate-bst/README.md) | moyen | 25 min |
| 34 |  | [Lowest Common Ancestor of a BST](05-arbres/34-lowest-common-ancestor-bst/README.md) | moyen | 15 min |
| 35 |  | [Kth Smallest Element in a BST](05-arbres/35-kth-smallest-bst/README.md) | moyen | 20 min |

### Graphes
| n° | ★ | Problème | Niveau | Durée |
|---|---|---|---|---|
| 36 | ★ | [Number of Islands](06-graphes/36-number-of-islands/README.md) | moyen | 25 min |
| 37 |  | [Rotting Oranges](06-graphes/37-rotting-oranges/README.md) | moyen | 30 min |
| 38 | ★ | [Course Schedule](06-graphes/38-course-schedule/README.md) | moyen | 35 min |

### Programmation dynamique
| n° | ★ | Problème | Niveau | Durée |
|---|---|---|---|---|
| 39 | ★ | [Climbing Stairs](07-programmation-dynamique/39-climbing-stairs/README.md) | facile | 10 min |
| 40 |  | [Min Cost Climbing Stairs](07-programmation-dynamique/40-min-cost-climbing-stairs/README.md) | facile | 15 min |
| 41 | ★ | [House Robber](07-programmation-dynamique/41-house-robber/README.md) | moyen | 20 min |
| 42 | ★ | [Coin Change](07-programmation-dynamique/42-coin-change/README.md) | moyen | 30 min |
| 43 |  | [Longest Increasing Subsequence](07-programmation-dynamique/43-longest-increasing-subsequence/README.md) | moyen | 30 min |
| 44 |  | [Word Break](07-programmation-dynamique/44-word-break/README.md) | moyen | 30 min |

### Intervalles, tas, backtracking, trie
| n° | ★ | Problème | Niveau | Durée |
|---|---|---|---|---|
| 45 | ★ | [Merge Intervals](08-intervalles-tas-backtracking/45-merge-intervals/README.md) | moyen | 20 min |
| 46 | ★ | [Kth Largest Element in an Array](08-intervalles-tas-backtracking/46-kth-largest/README.md) | moyen | 35 min |
| 47 | ★ | [Subsets](08-intervalles-tas-backtracking/47-subsets/README.md) | moyen | 20 min |
| 48 |  | [Permutations](08-intervalles-tas-backtracking/48-permutations/README.md) | moyen | 20 min |
| 49 |  | [Combination Sum](08-intervalles-tas-backtracking/49-combination-sum/README.md) | moyen | 25 min |
| 50 |  | [Implement Trie](08-intervalles-tas-backtracking/50-implement-trie/README.md) | moyen | 25 min |

## Ancien contenu

Le bootcamp précédent (TypeScript avancé, asynchrone, API, parseur) est dans [`archive/`](archive/README.md) et fonctionne toujours : `pnpm check archive/12`.
