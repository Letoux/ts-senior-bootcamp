# 16 — Longest Substring Without Repeating Characters
★ Prioritaire · Moyen · ⏱ ~25 min

## Énoncé
Renvoie la longueur de la plus longue sous-chaîne (caractères contigus) de `s` sans caractère répété.

## Contraintes
- Jusqu'à 100 000 caractères.

## Exemples
```ts
lengthOfLongestSubstring("abcabcbb");   // 3
lengthOfLongestSubstring("bbbbb");   // 1
```

## Syntaxe TS utile
```ts
for (let right = 0; right < s.length; right++) { const c = s[right]; }
const last = new Map<string, number>();   // caractère → dernier indice
```

## Indices
<details><summary>Indice 1</summary>

Fenêtre glissante : `right` avance toujours, `left` avance quand il y a un doublon.
</details>
<details><summary>Indice 2</summary>

Si tu connais le dernier indice de chaque caractère, `left` peut sauter directement au bon endroit.
</details>

## Vérifier
```bash
pnpm check 16
```
