# 56 — Parseur et évaluateur d'expressions
★ Prioritaire · ⏱ ~120 min · Niveau : avancé

## Objectif
Écrire un petit interpréteur : **tokenizer** → **parseur à descente récursive** (avec priorités et associativité) → **AST** typé en union discriminée → **évaluateur**, avec des erreurs qui indiquent la position. C'est l'exercice de live coding « senior » par excellence : il teste la structuration du code, la récursion, les types et la gestion d'erreurs. On le retrouve sous forme de moteur de règles, de formules de tableur, de filtres de recherche…

## Le pont depuis Java
Les AST en Java sont souvent des hiérarchies de classes avec un *visitor*. En TS, une **union discriminée** + un `switch` exhaustif remplace avantageusement le visitor.

## Grammaire (par priorité croissante)
```
expr    := term (("+" | "-") term)*                 // gauche à droite
term    := unary (("*" | "/" | "%") unary)*         // gauche à droite
unary   := "-" unary | power
power   := primary ("^" unary)?                     // droite à gauche : 2^3^2 = 2^9
primary := NUMBER | IDENT | IDENT "(" args? ")" | "(" expr ")"
args    := expr ("," expr)*
```
`NUMBER` : `12`, `3.14`, `.5`. `IDENT` : lettres, chiffres, `_` (ne commence pas par un chiffre). Les espaces sont ignorés.

## Énoncé
Dans `exercise.ts` :
1. `tokenize(src)` → jetons `{ type, value, pos }` (`number`, `ident`, `op`, `lparen`, `rparen`, `comma`, `eof`). Caractère inconnu → `ParseError` (avec `position`).
2. `parse(src)` → `Expr` :
   `{ type: "num"; value }` | `{ type: "var"; name }` | `{ type: "neg"; arg }` | `{ type: "bin"; op: "+" | "-" | "*" | "/" | "%" | "^"; left; right }` | `{ type: "call"; fn; args }`.
   Erreurs : `ParseError` avec un message contenant la position, par exemple `Jeton inattendu ")" à la position 4`, `Fin d'expression inattendue`, `Parenthèse fermante attendue à la position 7`.
3. `evaluate(expr, env)` avec `env = { vars?, fns? }` : `EvaluationError` pour une variable ou fonction inconnue (`Variable inconnue : x`), et une division ou un modulo par zéro (`Division par zéro`).
4. `show(expr)` : réécrit l'expression **entièrement parenthésée** (`(1 + (2 * x))`, `(-y)`, `max(a, b)`), utile pour vérifier les priorités.

## Contraintes
- Pas de `eval`, pas de `new Function`, pas de bibliothèque. Pas de `any`.

## Exemples
```ts
show(parse("1 + 2 * 3"));          // "(1 + (2 * 3))"
show(parse("2 ^ 3 ^ 2"));          // "(2 ^ (3 ^ 2))"
show(parse("-2 ^ 2"));             // "(-(2 ^ 2))"
evaluate(parse("max(a, 2) * -b"), { vars: { a: 5, b: 3 }, fns: { max: Math.max } });   // -15
```

## Lancer la moulinette
```bash
npm run check -- 56
```

## Indices
<details><summary>Indice 1 — structure du parseur</summary>

Une classe (ou des closures) avec `tokens`, un index `i`, et des méthodes `peek()`, `next()`, `expect(type)`. Une méthode par règle de grammaire : `parseExpr`, `parseTerm`, `parseUnary`, `parsePower`, `parsePrimary`. À la fin de `parse`, vérifie qu'il ne reste que `eof`.
</details>
<details><summary>Indice 2 — associativité</summary>

Gauche : une boucle `while (op courant ∈ {…}) left = { type: "bin", op, left, right: parseNext() }`. Droite (`^`) : récursion, `right = parseUnary()`.
</details>

## Questions d'entretien liées
- Comment gérer priorité et associativité dans un parseur à descente récursive ? (Alternatives : Pratt parsing, shunting-yard)
- Pourquoi ne pas utiliser `eval` ? (sécurité !)
- Comment ajouter un nouvel opérateur, ou une optimisation (repliement des constantes) ?
