# 03 — Valid Anagram
★ Prioritaire · Facile · ⏱ ~10 min

## Énoncé
Renvoie `true` si `t` est une anagramme de `s` : mêmes lettres, chacune le même nombre de fois.

## Exemples
```ts
isAnagram("anagram", "nagaram");   // true
isAnagram("rat", "car");   // false
```

## Syntaxe TS utile
```ts
for (const c of s) { }                    // parcourir une chaîne
map.set(c, (map.get(c) ?? 0) + 1);        // compter
```

## Indices
<details><summary>Indice 1</summary>

Si les longueurs diffèrent, la réponse est immédiate.
</details>
<details><summary>Indice 2</summary>

Compte les lettres de `s`, puis décompte avec celles de `t`.
</details>

## Vérifier
```bash
pnpm check 03
```
