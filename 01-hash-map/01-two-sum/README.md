# 01 — Two Sum
★ Prioritaire · Facile · ⏱ ~15 min

## Énoncé
On te donne un tableau d'entiers `nums` et un entier `target`. Renvoie les **indices** des deux nombres dont la somme vaut `target`.

Il existe toujours exactement une solution, et tu ne peux pas utiliser deux fois le même élément. L'ordre des indices est libre.

## Contraintes
- Jusqu'à 100 000 nombres : deux boucles imbriquées seront trop lentes.

## Exemples
```ts
twoSum([2, 7, 11, 15], 9);   // [0, 1]
twoSum([3, 2, 4], 6);   // [1, 2]
```

## Syntaxe TS utile
```ts
const map = new Map<number, number>();
map.set(cle, valeur);
map.get(cle);                              // number | undefined
for (const [i, n] of nums.entries()) { }   // indice + valeur
```

## Indices
<details><summary>Indice 1</summary>

Pour chaque nombre `n`, quel autre nombre cherches-tu ? Son complément : `target - n`.
</details>
<details><summary>Indice 2</summary>

Garde dans une `Map` les nombres déjà vus, avec leur indice.
</details>

## Vérifier
```bash
pnpm check 01
```
