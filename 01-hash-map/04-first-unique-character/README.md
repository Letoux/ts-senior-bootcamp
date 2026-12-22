# 04 — First Unique Character
Facile · ⏱ ~10 min

## Énoncé
Renvoie l'indice du premier caractère de `s` qui n'apparaît qu'une seule fois, ou `-1` s'il n'y en a pas.

## Exemples
```ts
firstUniqChar("leetcode");   // 0
firstUniqChar("loveleetcode");   // 2
```

## Syntaxe TS utile
```ts
s[i];                          // caractère à l'indice i
[...s];                        // string → string[]
[...s].findIndex((c) => true); // premier indice qui convient, sinon -1
```

## Indices
<details><summary>Indice 1</summary>

Un seul passage ne suffit pas : tu ne sais qu'une lettre est unique qu'après avoir tout lu.
</details>

## Vérifier
```bash
pnpm check 04
```
