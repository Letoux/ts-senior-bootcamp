# 01 — Typage structurel
⏱ ~30 min · Niveau : fondamental

## Objectif
Comprendre que TS compare des **formes** et non des **noms**, et en tirer les conséquences (bonnes et dangereuses).

## Le pont depuis Java
En Java, `class Person` n'est compatible avec `interface Named` que si elle déclare `implements Named` : typage **nominal**. En TS, tout objet qui a au moins les propriétés attendues est accepté : typage **structurel** (« duck typing » vérifié à la compilation). Conséquence piège : renvoyer un objet *plus riche* que le type annoncé compile… et peut faire fuiter des données (mot de passe dans une réponse d'API !).

## Énoncé
Dans `exercise.ts` :
1. Définis `Point3D` comme un `Point2D` avec en plus `readonly z: number` (utilise `extends` ou `&`).
2. `distance2D(a, b)` : distance euclidienne. Elle doit accepter des `Point3D` (en ignorant `z`) **sans surcharge**.
3. `to2D(p)` : renvoie un **nouvel** objet qui ne contient **que** `x` et `y`.
4. `toPublicUser(row)` : renvoie un objet qui ne contient **que** `id` et `email`. Remarque : `return row;` compile… et c'est exactement le bug à éviter.
5. `isPoint2D(value: unknown): value is Point2D` : `true` si `value` est un objet non nul avec `x` et `y` de type `number` finis.

## Contraintes
- Pas de `any`, pas de `@ts-ignore`, pas de `as unknown as`.

## Exemples
```ts
const p3 = { x: 3, y: 4, z: 99 };
distance2D({ x: 0, y: 0 }, p3);                       // 5
// distance2D({ x: 0, y: 0 }, { x: 3, y: 4, z: 99 }) ne compile pas : contrôle des propriétés en trop sur un littéral (voir quiz 08)
Object.keys(toPublicUser(row));                       // ["id", "email"]
isPoint2D({ x: 1, y: "2" });                          // false
```

## Lancer la moulinette
```bash
npm run check -- 01
```

## Indices
<details><summary>Indice 1</summary>

`interface Point3D extends Point2D { readonly z: number }`
</details>
<details><summary>Indice 2</summary>

Pour `toPublicUser`, construis explicitement l'objet : `({ id: row.id, email: row.email })`. La déstructuration `const { passwordHash, ...rest } = row` est une alternative, mais elle laisserait passer tout nouveau champ ajouté plus tard à `UserRow`. Quelle approche préférer pour une API ?
</details>
<details><summary>Indice 3</summary>

Dans `isPoint2D`, commence par `typeof value === "object" && value !== null`, puis `"x" in value`. Après un `in`, TS sait que la propriété existe.
</details>

## Pour aller plus loin
- Comment empêcher qu'un `UserId` (number) soit passé là où on attend un `OrderId` (number) ? → les *branded types* : `type UserId = number & { readonly __brand: "UserId" }`.

## Questions d'entretien liées
- Typage nominal vs structurel : avantages et risques ?
- Pourquoi un DTO de sortie doit-il être construit explicitement ?
