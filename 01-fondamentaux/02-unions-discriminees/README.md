# 02 — Unions discriminées et exhaustivité
★ Prioritaire · ⏱ ~45 min · Niveau : fondamental

## Objectif
Modéliser un ensemble fermé de variantes avec une **union discriminée**, et faire en sorte que le compilateur te prévienne si tu oublies un cas.

## Le pont depuis Java
En Java 21, tu écrirais une `sealed interface Shape permits Circle, Rect, Triangle` avec des `record`, puis un `switch` avec pattern matching. En TS, pas de classes nécessaires : un simple champ littéral (`kind`) sert de **discriminant**. Dans chaque `case`, TS **rétrécit** (narrowing) le type automatiquement.
Le piège du Javiste : créer une classe abstraite `Shape` et des sous-classes avec une méthode `area()` redéfinie. Ça marche, mais ce n'est pas idiomatique et ça mélange données et comportement.

## Énoncé
Dans `exercise.ts` :
1. Complète le type `Shape` : une union de trois variantes discriminées par `kind` :
   - `{ kind: "circle"; radius: number }`
   - `{ kind: "rect"; width: number; height: number }`
   - `{ kind: "triangle"; a: number; b: number; c: number }` (longueurs des 3 côtés)
2. Implémente `assertNever(x: never): never` : lève une `Error` contenant `Variante inattendue` et la valeur sérialisée en JSON.
3. Implémente `area(shape)` (triangle : formule de Héron).
4. Implémente `perimeter(shape)`.
5. Implémente `describe(shape)` qui renvoie :
   - `"Cercle de rayon 2"`
   - `"Rectangle 3x4"` (ou `"Carré 3x3"` si largeur = hauteur)
   - `"Triangle 3-4-5"`
6. Implémente `isValid(shape)` : `false` si une dimension est ≤ 0 ou non finie, ou si un triangle ne respecte pas l'inégalité triangulaire (strictement).
7. Les trois fonctions `area`, `perimeter`, `describe` doivent utiliser un `switch` sur `shape.kind` avec `default: return assertNever(shape)`.

## Contraintes
- Pas de `any`, pas de `@ts-ignore`, pas de `as`.
- Pas de classes.

## Exemples
```ts
area({ kind: "rect", width: 3, height: 4 });          // 12
perimeter({ kind: "circle", radius: 1 });             // 6.283185307179586
describe({ kind: "rect", width: 3, height: 3 });       // "Carré 3x3"
isValid({ kind: "triangle", a: 1, b: 2, c: 3 });      // false (dégénéré)
```

## Lancer la moulinette
```bash
npm run check -- 02
```

## Indices
<details><summary>Indice 1</summary>

Une union discriminée s'écrit `type Shape = A | B | C;` où chaque membre a un champ `kind` de type littéral différent.
</details>
<details><summary>Indice 2</summary>

Dans `default`, si tous les cas sont traités, `shape` est de type `never` : c'est pour ça que `assertNever(shape)` compile. Ajoute temporairement une 4ᵉ variante au type pour voir l'erreur apparaître.
</details>
<details><summary>Indice 3</summary>

Héron : `s = (a + b + c) / 2`, aire = `Math.sqrt(s * (s - a) * (s - b) * (s - c))`.
</details>

## Pour aller plus loin
- Ajoute une variante `polygon` avec un tableau de points et regarde le compilateur te guider.
- Remplace le `switch` par un objet de handlers `{ [K in Shape["kind"]]: (s: Extract<Shape, { kind: K }>) => number }` (tu verras ça au module 04).

## Questions d'entretien liées
- Qu'est-ce qu'une union discriminée ? Quel est l'équivalent Java ?
- À quoi sert le type `never` ? Comment garantir l'exhaustivité d'un `switch` ?
