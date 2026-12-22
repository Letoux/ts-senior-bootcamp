# Graphes : exploration et dépendances

**À reconnaître :** des éléments reliés entre eux, des groupes à compter, des zones dans une grille, ou des tâches qui dépendent d'autres tâches.

## L'idée
Un graphe, c'est une `Map` : chaque élément → ses voisins. Deux questions reviennent : **quels éléments sont reliés ?** (exploration) et **dans quel ordre les traiter ?** (tri topologique).

## Exemple concret 1 : compter les groupes
Des ordinateurs sont reliés par des câbles. Combien de réseaux séparés ?

```ts
function countNetworks(n: number, cables: [number, number][]): number {
  const neighbors = Array.from({ length: n }, (): number[] => []);
  for (const [a, b] of cables) {
    neighbors[a].push(b);
    neighbors[b].push(a); // un câble va dans les deux sens
  }
  const seen = new Set<number>();
  const explore = (pc: number): void => {
    if (seen.has(pc)) return;
    seen.add(pc);
    for (const other of neighbors[pc]) explore(other);
  };
  let networks = 0;
  for (let pc = 0; pc < n; pc++) {
    if (seen.has(pc)) continue;
    networks++; // jamais atteint jusqu'ici : nouveau réseau
    explore(pc);
  }
  return networks;
}

countNetworks(5, [[0, 1], [1, 2], [3, 4]]); // → 2
```

Depuis 0, on atteint 1 et 2 : premier réseau. 1 et 2 sont déjà vus, on passe. 3 ne l'est pas : deuxième réseau, avec 4.

## Exemple concret 2 : trouver un ordre
Pour s'habiller : les chaussettes avant les chaussures, le pantalon avant les chaussures et la ceinture.

```ts
function order(items: string[], rules: [before: string, after: string][]): string[] | null {
  const unlocks = new Map(items.map((x): [string, string[]] => [x, []]));
  const missing = new Map(items.map((x) => [x, 0])); // prérequis restants
  for (const [before, after] of rules) {
    unlocks.get(before)!.push(after);
    missing.set(after, missing.get(after)! + 1);
  }
  const ready = items.filter((x) => missing.get(x) === 0);
  const out: string[] = [];
  for (const item of ready) { // ready grandit pendant la boucle
    out.push(item);
    for (const next of unlocks.get(item)!) {
      missing.set(next, missing.get(next)! - 1);
      if (missing.get(next) === 0) ready.push(next);
    }
  }
  return out.length === items.length ? out : null; // null : il y a un cycle
}

order(
  ["chaussures", "ceinture", "chaussettes", "pantalon"],
  [["chaussettes", "chaussures"], ["pantalon", "chaussures"], ["pantalon", "ceinture"]],
); // → ["chaussettes", "pantalon", "chaussures", "ceinture"]
```

Les chaussettes et le pantalon n'attendent rien. Une fois les deux mis, les chaussures n'ont plus de prérequis, et la ceinture non plus.

## Code type
Les deux fonctions ci-dessus servent de modèles. Dans une grille, les voisins ne se stockent pas, ils se calculent :

```ts
function gridNeighbors(grid: string[][], r: number, c: number): [number, number][] {
  const around: [number, number][] = [[r, c + 1], [r + 1, c], [r, c - 1], [r - 1, c]];
  return around.filter(([nr, nc]) => grid[nr]?.[nc] !== undefined);
}
```

## Complexité
O(nœuds + liens) en temps et en mémoire.

## Pièges
- Sans `seen`, un cycle provoque une boucle infinie.
- `new Array(n).fill([])` met le **même** tableau partout. Utilise `Array.from`.
- Lis bien le sens des paires : « a avant b » ou « a dépend de b » ?

## S'entraîner
36 Number of Islands · 38 Course Schedule
