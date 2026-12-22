# Recherche binaire

**À reconnaître :** un tableau **trié**, une exigence en O(log n), ou « la plus petite valeur qui fonctionne » quand tout ce qui est au-dessus fonctionne aussi.

## L'idée
Comme chercher un mot dans un dictionnaire : ouvre au milieu, élimine la mauvaise moitié, recommence. Un million d'éléments demandent environ 20 étapes.

## Exemple concret
Un bug est apparu dans l'une des versions 1 à 8. Toutes les versions suivantes l'ont aussi. Quelle est la première version cassée ?

```ts
function firstBadVersion(n: number, isBad: (version: number) => boolean): number {
  let left = 1;
  let right = n;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (isBad(mid)) right = mid; // peut-être la première : on la garde
    else left = mid + 1; // saine : la première est après
  }
  return left;
}

firstBadVersion(8, (v) => v >= 6); // → 6
```

| left | right | mid | Cassée ? | Suite |
|---|---|---|---|---|
| 1 | 8 | 4 | non | chercher dans 5–8 |
| 5 | 8 | 6 | oui | chercher dans 5–6 |
| 5 | 6 | 5 | non | chercher dans 6–6 |
| 6 | 6 | | | réponse : **6** |

C'est exactement ce que fait `git bisect`.

## Code type
```ts
// Premier indice où nums[i] >= target (nums.length si aucun)
function lowerBound(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length;
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] >= target) right = mid;
    else left = mid + 1;
  }
  return left;
}
```
Remplace la condition `nums[mid] >= target` par la tienne. Elle doit être fausse, puis vraie jusqu'au bout.

## Complexité
O(log n) en temps, O(1) en mémoire.

## Pièges
- Ne mélange pas les deux styles. « Première qui convient » : `left < right` avec `right = mid`. « Valeur exacte » : `left <= right` avec `right = mid - 1`.
- `left = mid` sans `+ 1` peut boucler à l'infini.
- `Math.floor` est obligatoire : il n'y a pas de division entière en TS.

## S'entraîner
22 Binary Search · 23 Search in Rotated Sorted Array
