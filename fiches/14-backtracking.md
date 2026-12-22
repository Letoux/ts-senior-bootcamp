# Backtracking

**À reconnaître :** « **toutes** les combinaisons / permutations / façons », avec de petites entrées (n ≤ 20 environ).

## L'idée
Comme un labyrinthe : avance, et en cas d'impasse **reviens sur tes pas** pour essayer une autre voie. Trois gestes : **choisir, explorer, annuler**.

## Exemple concret
Un menu : une entrée et un plat. Lister tous les repas possibles.

```ts
function allMeals(courses: string[][]): string[][] {
  const out: string[][] = [];
  const meal: string[] = []; // le repas en cours
  const explore = (step: number): void => {
    if (step === courses.length) {
      out.push([...meal]); // complet : on garde une copie
      return;
    }
    for (const dish of courses[step]) {
      meal.push(dish); // choisir
      explore(step + 1); // explorer
      meal.pop(); // annuler
    }
  };
  explore(0);
  return out;
}

allMeals([["soupe", "salade"], ["pizza", "riz"]]);
// → [["soupe", "pizza"], ["soupe", "riz"], ["salade", "pizza"], ["salade", "riz"]]
```

```
[]
├── soupe
│   ├── pizza   ✔ [soupe, pizza]
│   └── riz     ✔ [soupe, riz]
└── salade
    ├── pizza   ✔ [salade, pizza]
    └── riz     ✔ [salade, riz]
```

Après `[soupe, pizza]`, `pop()` retire la pizza : le repas redevient `[soupe]`, prêt pour le riz.

## Code type
```ts
// Choisir k éléments parmi items, sans tenir compte de l'ordre
function combinations(items: number[], k: number): number[][] {
  const out: number[][] = [];
  const path: number[] = [];
  const explore = (start: number): void => {
    if (path.length === k) { // 1. condition d'arrêt
      out.push([...path]);
      return;
    }
    for (let i = start; i < items.length; i++) { // 2. choix possibles
      path.push(items[i]);
      explore(i + 1); // 3. ce qui reste disponible
      path.pop();
    }
  };
  explore(0);
  return out;
}

combinations([1, 2, 3], 2); // → [[1, 2], [1, 3], [2, 3]]
```

| Je veux | Appel récursif |
|---|---|
| Chaque élément une fois, ordre indifférent | `explore(i + 1)` |
| Éléments réutilisables | `explore(i)` |
| L'ordre compte (permutations) | Boucle sur tout, avec un `Set` des éléments utilisés |

## Complexité
Exponentielle, c'est normal : il faut bien produire toutes les réponses. 2ⁿ sous-ensembles, n! permutations.

## Pièges
- `out.push(path)` sans copie : toutes les réponses finissent vides.
- Oublier `path.pop()`.
- Si on demande seulement **combien** il y a de façons, pense plutôt à la programmation dynamique.

## S'entraîner
47 Subsets · 48 Permutations · 49 Combination Sum
