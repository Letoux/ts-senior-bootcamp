# Notes — 09 Coercion, égalité et nombres

## Corrigé des prédictions
| # | Expression | Valeur | Pourquoi |
|---|---|---|---|
| 01 | `[] + {}` | `"[object Object]"` | `+` convertit les objets en primitives : `""` + `"[object Object]"` |
| 02 | `0.1 + 0.2 === 0.3` | `false` | binaire IEEE 754 : `0.30000000000000004` |
| 03 | `NaN === NaN` | `false` | NaN n'est égal à rien ; `Number.isNaN` ou `Object.is` |
| 04 | `typeof null` | `"object"` | bug historique de JS, jamais corrigé |
| 05 | `"5" * "2"` | `10` | `*` convertit en nombres |
| 06 | `"5" + 2` | `"52"` | `+` avec une chaîne concatène |
| 07 | `[1, 2] + [3]` | `"1,23"` | `"1,2" + "3"` |
| 08 | `null == undefined` | `true` | règle spéciale de `==` |
| 09 | `null == 0` | `false` | `null` n'est `==` qu'à `undefined` |
| 10 | `"" == 0` | `true` | `""` converti en `0` |
| 11 | `[10, 1, 2].sort()` | `[1, 10, 2]` | tri **lexicographique** par défaut : `(a, b) => a - b` |
| 12 | `parseInt("08abc")` | `8` | `parseInt` s'arrête au premier caractère invalide |
| 13 | `Number("")` | `0` | la chaîne vide vaut 0 (piège pour les formulaires) |
| 14 | `MAX_SAFE_INTEGER + 2` | `9007199254740992` | au-delà de 2⁵³, tous les entiers ne sont pas représentables |
| 15 | `typeof NaN` | `"number"` | NaN est une valeur du type number |
| 16 | `[] == false` | `true` | `[]` → `""` → `0`, `false` → `0` |
| 17 | `Math.max()` | `-Infinity` | élément neutre du max |
| 18 | `Object.is(0, -0)` | `false` | `===` dit `true`, `Object.is` distingue les zéros |

## Pourquoi cette solution
- **L'argent en entiers (centimes)**, conversion via la chaîne et jamais via un flottant. En production : centimes en `number` (sûr jusqu'à 90 000 milliards d'euros), ou `bigint`, ou une lib décimale (`decimal.js`, `dinero.js`).
- `Number(t)` après une regex stricte plutôt que `parseInt` (trop laxiste) ou `+t` (accepte `"1e3"`, `"0x10"`, `""`).
- `Number.isSafeInteger` rejette ce qui ne peut pas être représenté exactement.
- `nearlyEqual` en **relatif** : une tolérance absolue de `1e-9` n'a aucun sens pour des valeurs de l'ordre de `1e20`.

## Questions d'entretien
- *« Comment trier des nombres ? »* — `arr.toSorted((a, b) => a - b)`.
- *« Pourquoi `x == null` est toléré ? »* — Il attrape exactement `null` et `undefined`, rien d'autre ; c'est plus lisible que `x === null || x === undefined`.
