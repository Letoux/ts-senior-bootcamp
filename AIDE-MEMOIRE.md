# Aide-mémoire TypeScript pour LeetCode

## Quelle structure choisir ?

| Besoin | Outil |
|---|---|
| Déjà vu ? Doublons ? | `Set` |
| Compter, regrouper, retrouver par clé | `Map` |
| Dernier ouvert, premier fermé ; prochain plus grand | Pile (tableau, `push` / `pop`) |
| Plus court chemin, niveau par niveau | Parcours en largeur |
| Tableau trié | Deux pointeurs ou recherche binaire |
| Sous-tableau ou sous-chaîne contigus | Fenêtre glissante ou sommes cumulées |
| Toutes les combinaisons | Backtracking |
| Nombre de façons, minimum, maximum avec des choix | Programmation dynamique |
| Les k plus grands ou plus petits | Tas, ou tri |

## Map
```ts
const map = new Map<string, number>();
map.set("a", 1);
map.get("a");                      // number | undefined
map.has("a");
map.delete("a");
map.size;
for (const [key, value] of map) { }
[...map.keys()]; [...map.values()]; [...map.entries()];

// Compter
for (const x of items) map.set(x, (map.get(x) ?? 0) + 1);

// Regrouper
const groups = new Map<string, string[]>();
for (const word of words) {
  const group = groups.get(word[0]);
  if (group) group.push(word);
  else groups.set(word[0], [word]);
}

// Indexer par id, puis chercher en O(1)
const byId = new Map(users.map((u) => [u.id, u]));
```

## Set
```ts
const set = new Set(nums);         // dédoublonne
set.add(1); set.has(1); set.delete(1); set.size;
[...set];                          // vers un tableau
```

## Tableaux
```ts
nums.map((n) => n * 2);
nums.filter((n) => n > 0);
nums.reduce((sum, n) => sum + n, 0);   // ne pas oublier la valeur initiale
nums.find((n) => n > 3);               // valeur ou undefined
nums.findIndex((n) => n > 3);          // indice ou -1
nums.some((n) => n > 3);               // au moins un
nums.every((n) => n > 3);              // tous
nums.at(-1);                           // dernier
nums.slice(1, 3);                      // copie des indices 1 et 2
nums.toSorted((a, b) => a - b);        // trié, sans modifier l'original
nums.toReversed();
for (const [i, n] of nums.entries()) { }

new Array<number>(5).fill(0);                     // [0, 0, 0, 0, 0]
Array.from({ length: 5 }, (_, i) => i);           // [0, 1, 2, 3, 4]
Array.from({ length: rows }, () => new Array<number>(cols).fill(0));   // grille
```

## Chaînes
```ts
s[i]; s.length;
[...s];                            // string → string[]
chars.join("");                    // string[] → string
[...s].toSorted().join("");        // lettres triées
s.slice(0, 3);
s.split(" ");
s.startsWith("ab", 2);
s.charCodeAt(0) - "a".charCodeAt(0);   // "a" → 0, "b" → 1
```

## Nombres
```ts
Math.floor(7 / 2);                 // 3 : il n'y a pas de division entière
Math.trunc(-3.5);                  // -3
Math.min(...nums); Math.max(...nums);   // boucle plutôt au-delà de ~100 000 éléments
Infinity; -Infinity;               // valeurs de départ pour un min ou un max
Number("42"); String(42);
```

## Les pièges

| Piège | À faire |
|---|---|
| `[10, 9].sort()` trie comme du texte | `sort((a, b) => a - b)` |
| `sort` et `reverse` modifient le tableau | `toSorted`, `toReversed` |
| `new Array(3).fill([])` : trois fois le **même** tableau | `Array.from({ length: 3 }, () => [])` |
| `if (map.get(k))` est faux pour `0` | `if (map.has(k))` ou `!== undefined` |
| `[r, c]` comme clé de `Map` : comparé par référence | Clé `r * cols + c`, ou `` `${r},${c}` `` |
| `[1, 2] === [1, 2]` est faux | Comparer élément par élément |
| `queue.shift()` est en O(n) | Un tableau par niveau, ou un indice de tête |
| `out.push(path)` en backtracking | `out.push([...path])` |

## Complexités

| Opération | Coût |
|---|---|
| `map.get` / `set` / `has`, `set.has` / `add`, `push`, `pop` | O(1) |
| `includes`, `indexOf`, `find`, `shift`, `unshift`, `slice`, `[...copie]` | O(n) |
| `sort` | O(n log n) |

Un appel en O(n) dans une boucle donne O(n²) : c'est en général là qu'une `Map` ou un `Set` fait gagner.
