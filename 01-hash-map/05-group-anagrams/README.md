# 05 — Group Anagrams
★ Prioritaire · Moyen · ⏱ ~20 min

## Énoncé
Regroupe les mots de `words` qui sont des anagrammes les uns des autres. L'ordre des groupes, et des mots dans un groupe, est libre.

## Exemples
```ts
groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);   // [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]
groupAnagrams(["a"]);   // [["a"]]
```

## Syntaxe TS utile
```ts
[...word].sort().join("");     // lettres triées → string
const groups = new Map<string, string[]>();
[...groups.values()];          // string[][]
```

## Indices
<details><summary>Indice 1</summary>

Qu'est-ce que deux anagrammes ont d'identique ? Trouve une **clé** commune.
</details>
<details><summary>Indice 2</summary>

Les lettres triées : `"eat"` et `"tea"` donnent toutes les deux `"aet"`.
</details>

## Vérifier
```bash
pnpm check 05
```
