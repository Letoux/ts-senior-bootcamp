# 21 — Evaluate Reverse Polish Notation
Moyen · ⏱ ~15 min

## Énoncé
Évalue une expression où l'opérateur vient **après** ses deux opérandes : `["2", "1", "+", "3", "*"]` vaut `(2 + 1) * 3 = 9`. Les opérateurs sont `+`, `-`, `*` et `/`. La division garde la partie entière (`-7 / 2` donne `-3`).

## Exemples
```ts
evalRPN(["2", "1", "+", "3", "*"]);   // 9
evalRPN(["4", "13", "5", "/", "+"]);   // 6
```

## Syntaxe TS utile
```ts
Number("42");          // string → number
Math.trunc(-3.5);      // -3 (Math.floor donnerait -4)
switch (token) { case "+": break; default: }
```

## Indices
<details><summary>Indice 1</summary>

Un nombre ? Empile-le. Un opérateur ? Dépile deux nombres et empile le résultat.
</details>

## Vérifier
```bash
pnpm check 21
```
