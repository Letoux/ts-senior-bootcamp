# Notes — 63 Entretien blanc : diff / patch JSON

## Grille d'évaluation
| Critère | Attendu | Points |
|---|---|---|
| Clarification | Demande comment traiter les tableaux (par index ? par identité ?), l'ordre des changements, `-0`/`NaN` (absents du JSON) | /3 |
| Types | `Json` récursif, `Change` en union discriminée, pas de `any` | /3 |
| diff | Récursion propre, cas objets / tableaux / primitives / types différents, ordre déterministe | /5 |
| applyPatch | Immutabilité (copie), application séquentielle correcte (suppressions par index décroissant !), erreurs explicites | /4 |
| Tests | Pense à la propriété « aller-retour » et la vérifie (idéalement par génération aléatoire) | /3 |
| Communication | Évoque les limites (diff de tableaux naïf, RFC 6902) | /2 |
| **Total** | | **/20** |

## Points clés
- **Suppressions par index décroissant** : supprimer l'index 2 puis 3 décale les éléments ; dans l'autre sens, les index restent valides.
- **Copie avant application** : `structuredClone` du document, puis mutations locales sur la copie (plus simple et efficace qu'une reconstruction immuable à chaque étape).
- **Égalité profonde** avant de descendre : évite des diffs vides inutiles et des `replace` superflus.
- Le test de propriété avec `fc.jsonValue()` trouve en quelques millisecondes des cas tordus (clés `__proto__`, tableaux vides imbriqués, `0` vs `-0`…).

## Limites (à évoquer)
- Le diff de tableaux **par index** est naïf : insérer un élément en tête produit n `replace`. Un vrai diff (Myers, LCS) ou une identification par clé (`id`) donne des patchs minimaux.
- Le standard pour ce besoin : **JSON Patch** (RFC 6902, chemins `/a/b/0`, opérations `add`/`remove`/`replace`/`move`/`copy`/`test`) ou **JSON Merge Patch** (RFC 7396).
