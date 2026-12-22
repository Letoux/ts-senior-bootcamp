# 17 — Longest Repeating Character Replacement
Moyen · ⏱ ~30 min

## Énoncé
`s` ne contient que des majuscules. Tu peux remplacer au plus `k` caractères par d'autres. Renvoie la longueur de la plus longue sous-chaîne composée d'une seule lettre que tu peux obtenir.

## Exemples
```ts
characterReplacement("ABAB", 2);   // 4
characterReplacement("AABABBA", 1);   // 4
```

## Syntaxe TS utile
```ts
Math.max(...map.values());   // plus grande valeur d'une Map (non vide)
```

## Indices
<details><summary>Indice 1</summary>

Une fenêtre est valable si (sa longueur − le compte de sa lettre la plus fréquente) ≤ `k`.
</details>

## Vérifier
```bash
pnpm check 17
```
