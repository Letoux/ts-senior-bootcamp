# 09 — Coercion, égalité et nombres
★ Prioritaire · ⏱ ~40 min · Niveau : fondamental

## Objectif
Connaître les conversions implicites de JS (questions piège d'entretien) et savoir manipuler de l'argent et des entiers sans erreur.

## Le pont depuis Java
- Un seul type numérique : `number` (double IEEE 754, comme `double`). Pas d'`int`, pas de `long`, pas de `BigDecimal`. Les entiers sont exacts jusqu'à 2⁵³ − 1 (`Number.MAX_SAFE_INTEGER`). Au-delà : `bigint` (`123n`).
- `==` convertit les types avant de comparer (règles baroques) ; `===` compare sans conversion. On utilise **toujours** `===`, sauf `x == null`.
- `NaN !== NaN` (comme `Double.NaN != Double.NaN` en Java), d'où `Number.isNaN` et `Object.is`.
- `+` avec une chaîne concatène, `*` `-` `/` convertissent en nombre.

## Énoncé
**Partie 1 — Prédictions.** Dans `answers.ts`, remplace chaque `TODO` par la valeur que tu prédis pour l'expression correspondante de `questions.ts`. **Sans exécuter le code.** La moulinette évalue les expressions et compare.

**Partie 2 — Implémentation** dans `exercise.ts` :
1. `toCents("12.34")` → `1234`. Format accepté : signe `-` optionnel, chiffres, puis optionnellement `.` et 1 ou 2 chiffres. Espaces autour tolérés. Sinon `RangeError`.
2. `formatCents(1234)` → `"12.34"`, `-5` → `"-0.05"`.
3. `sumEuros(...amounts)` : somme exacte, résultat formaté.
4. `nearlyEqual(a, b, relTol)` : égalité à tolérance relative ; `NaN` n'est égal à rien.
5. `strictParseInt(s)` : entier décimal strict (voir la doc dans le fichier).

## Contraintes
- Pas de `parseFloat(x) * 100` (essaie `parseFloat("1.15") * 100` dans la console pour comprendre).
- Pas de `any`.

## Lancer la moulinette
```bash
npm run check -- 09
```

## Indices
<details><summary>Indice 1 — prédictions</summary>

`+` avec un objet ou un tableau appelle d'abord `toString()` : `[1, 2].toString()` vaut `"1,2"`, `({}).toString()` vaut `"[object Object]"`. `sort()` sans comparateur trie **en chaînes**.
</details>
<details><summary>Indice 2 — toCents</summary>

Une regex avec des groupes : `/^(-)?(\d+)(?:\.(\d{1,2}))?$/`. Puis `units * 100 + Number(decimals.padEnd(2, "0"))`.
</details>
<details><summary>Indice 3 — nearlyEqual</summary>

`Math.abs(a - b) <= relTol * Math.max(Math.abs(a), Math.abs(b))`, après avoir traité `a === b` et les non-finis.
</details>

## Questions d'entretien liées
- Pourquoi `0.1 + 0.2 !== 0.3` ? Comment gérer de l'argent en JS ?
- `==` vs `===` ? Quand `==` est-il acceptable ?
- Que renvoie `typeof null` et pourquoi ?
