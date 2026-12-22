# 18 — Valid Parentheses
★ Prioritaire · Facile · ⏱ ~15 min

## Énoncé
`s` ne contient que les caractères `()[]{}`. Renvoie `true` si chaque parenthèse ouvrante est fermée par la bonne fermante, dans le bon ordre.

## Exemples
```ts
isValid("()[]{}");   // true
isValid("(]");   // false
```

## Syntaxe TS utile
```ts
const stack: string[] = [];
stack.push("(");
stack.pop();      // string | undefined
stack.at(-1);     // dernier élément, sans le retirer
```

## Indices
<details><summary>Indice 1</summary>

La dernière ouverte doit être la première fermée : c'est une pile.
</details>
<details><summary>Indice 2</summary>

Une `Map` fermante → ouvrante évite une série de `if`.
</details>

## Vérifier
```bash
pnpm check 18
```
