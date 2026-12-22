# 02 — Contains Duplicate
Facile · ⏱ ~5 min

## Énoncé
Renvoie `true` si au moins une valeur apparaît deux fois ou plus dans `nums`, sinon `false`.

## Contraintes
- Jusqu'à 100 000 nombres.

## Exemples
```ts
containsDuplicate([1, 2, 3, 1]);   // true
containsDuplicate([1, 2, 3, 4]);   // false
```

## Syntaxe TS utile
```ts
const set = new Set<number>();
set.add(1);
set.has(1);   // true
set.size;     // 1
```

## Indices
<details><summary>Indice 1</summary>

Quelle structure répond à « ai-je déjà vu cette valeur ? » en O(1) ?
</details>

## Vérifier
```bash
pnpm check 02
```
