# Parcours en largeur

**À reconnaître :** « niveau par niveau », « le **plus court** chemin », « le nombre minimal d'étapes », quand chaque pas coûte pareil.

## L'idée
Comme une rumeur : d'abord tes amis, puis les amis de tes amis. Tu avances par **vagues**, donc la première fois que tu atteins quelqu'un, c'est par le chemin le plus court.

## Exemple concret
Combien de relations séparent Ada d'Eve ?

```ts
function degrees(friends: Record<string, string[]>, from: string, to: string): number {
  const seen = new Set([from]);
  let wave = [from];
  let steps = 0;
  while (wave.length > 0) {
    if (wave.includes(to)) return steps;
    const next: string[] = [];
    for (const person of wave) {
      for (const friend of friends[person] ?? []) {
        if (seen.has(friend)) continue;
        seen.add(friend); // marquer dès l'ajout
        next.push(friend);
      }
    }
    wave = next;
    steps++;
  }
  return -1;
}

const friends = {
  Ada: ["Bob", "Chloé"],
  Bob: ["Ada", "Dan"],
  Chloé: ["Ada", "Dan"],
  Dan: ["Bob", "Chloé", "Eve"],
  Eve: ["Dan"],
};
degrees(friends, "Ada", "Eve"); // → 3
```

| Étape | Vague |
|---|---|
| 0 | Ada |
| 1 | Bob, Chloé |
| 2 | Dan (ajouté une seule fois grâce à `seen`) |
| 3 | **Eve** |

## Code type
```ts
// Plus court chemin dans une grille : 0 = libre, 1 = mur
function shortestPath(grid: number[][]): number {
  const rows = grid.length;
  const cols = grid[0].length;
  if (grid[0][0] === 1) return -1;
  const seen = new Set([0]); // clé d'une case : r * cols + c
  let wave: [number, number][] = [[0, 0]];
  for (let steps = 0; wave.length > 0; steps++) {
    const next: [number, number][] = [];
    for (const [r, c] of wave) {
      if (r === rows - 1 && c === cols - 1) return steps;
      for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        const [nr, nc] = [r + dr, c + dc];
        const key = nr * cols + nc;
        if (grid[nr]?.[nc] !== 0 || seen.has(key)) continue;
        seen.add(key);
        next.push([nr, nc]);
      }
    }
    wave = next;
  }
  return -1;
}
```
Dans un **arbre**, pas besoin de `seen` : on ne peut pas revenir en arrière.

## Complexité
O(nœuds + liens). Pour une grille : O(lignes × colonnes).

## Pièges
- Marquer un nœud quand on le **traite** et non quand on l'**ajoute** : il entre plusieurs fois dans la vague.
- Utiliser `queue.shift()` : O(n) à chaque appel. Un tableau par vague évite ce coût.

## S'entraîner
32 Level Order Traversal · 37 Rotting Oranges
