# Notes — 12 Collections fonctionnelles

## Pourquoi cette solution
- De petites fonctions locales (`paid`, `sum`, `byString`) rendent chaque pipeline lisible comme une phrase.
- `Object.groupBy` renvoie un `Partial<Record<K, T[]>>` : d'où la valeur par défaut `[id, os = []]` dans la déstructuration (TS ne sait pas qu'un groupe existant n'est jamais vide).
- Tri multi-critères : `b.quantity - a.quantity || byString(a.sku, b.sku)`. Le `||` passe au critère suivant quand le premier vaut `0` (égalité).
- `localeCompare` plutôt que `<` : gère les accents (« Émile » entre « Ada » et « Zoé »). Pour des identifiants techniques, une comparaison simple suffit aussi.
- `Set` pour dédupliquer, `Date.parse` pour comparer des dates ISO (ou comparer les chaînes ISO directement si elles ont le même format et le même fuseau).

## Pièges
- `arr.sort()` **mute** et trie en chaînes par défaut (`[10, 1, 2].sort()` → `[1, 10, 2]`).
- `reduce` sans valeur initiale plante sur un tableau vide.
- Chaque `map`/`filter` crée un tableau intermédiaire : sur des millions d'éléments en chemin critique, une boucle `for...of` unique est plus rapide. Ici, la lisibilité gagne. En entretien, **dis-le** : ça montre que tu connais le compromis.
- `createdAt.slice(0, 7)` suppose des dates UTC au format ISO. Avec des fuseaux variés, il faudrait convertir.

## Questions d'entretien
- *« Différence entre `map` et `forEach` ? »* — `map` renvoie un nouveau tableau (transformation), `forEach` ne renvoie rien (effet de bord).
- *« Évaluation paresseuse comme les Streams Java ? »* — Pas avec les méthodes de tableau ; avec des générateurs / les *Iterator helpers* (ES2025 : `iterator.map().filter().take()`), voir exo 13.
