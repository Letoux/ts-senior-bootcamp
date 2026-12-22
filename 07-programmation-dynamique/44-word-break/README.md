# 44 — Word Break
Moyen · ⏱ ~30 min

## Énoncé
Renvoie `true` si `s` peut être découpée entièrement en mots de `words`. Un mot peut servir plusieurs fois.

## Exemples
```ts
wordBreak("leetcode", ["leet", "code"]);   // true
wordBreak("applepenapple", ["apple", "pen"]);   // true
```

## Syntaxe TS utile
```ts
s.startsWith("code", 4);   // "code" se trouve-t-il à l'indice 4 ?
s.slice(0, 4);             // caractères 0 à 3
```

## Indices
<details><summary>Indice 1</summary>

Pour chaque position, demande-toi : peut-on découper tout ce qui précède ?
</details>

## Vérifier
```bash
pnpm check 44
```
