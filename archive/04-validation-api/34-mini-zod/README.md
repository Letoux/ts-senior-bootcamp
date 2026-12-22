# 34 — Écrire son propre mini-Zod
★ Prioritaire · ⏱ ~120 min · Niveau : avancé

## Objectif
Construire une petite bibliothèque de validation où **le schéma est la source unique** du type TS et de la validation runtime : `type User = Infer<typeof UserSchema>`. C'est le cœur de Zod, Valibot, ArkType, utilisés partout pour valider requêtes HTTP, variables d'environnement, messages. L'exercice combine generics, types mappés, conditionnels, classes et récursion. Un excellent sujet de discussion en entretien senior.

## Le pont depuis Java
En Java : Bean Validation (`@NotNull`, `@Email`) sur des classes, puis Jackson pour désérialiser. Deux mondes séparés, et la classe doit exister avant. Ici, on écrit **une** description, et on en dérive le type statique **et** le validateur.

## Énoncé
Dans `exercise.ts`, implémente l'objet `z` et les types associés :

| Schéma | Accepte | Message d'erreur |
|---|---|---|
| `z.string()` | chaînes | `Chaîne attendue` |
| `z.number()` | nombres finis (pas `NaN`, pas `Infinity`) | `Nombre attendu` |
| `z.boolean()` | booléens | `Booléen attendu` |
| `z.literal(v)` | exactement `v` | `Valeur attendue : <v en JSON>` |
| `z.array(schema)` | tableaux dont chaque élément est valide | `Tableau attendu` |
| `z.object(shape)` | objets non nuls, non tableaux ; les clés inconnues sont **retirées** du résultat | `Objet attendu` ; clé manquante : `Requis` |
| `z.union(a, b, …)` | la première variante valide | `Aucune variante ne correspond` |

Chaque schéma a les méthodes :
- `parse(input)` : renvoie la valeur typée ou lève une `ParseError` (propriété `issues`) ;
- `safeParse(input)` : `{ success: true, data }` ou `{ success: false, issues }` ;
- `optional()` : accepte aussi `undefined` ; dans un objet, la clé devient **optionnelle** (`?:`) dans le type inféré ;
- `refine(check, message)` : validation supplémentaire, exécutée seulement si la validation de base passe.

Une **issue** est `{ path: (string | number)[]; message: string }`. Le chemin indique où se trouve l'erreur : `["users", 2, "email"]`. **Toutes** les erreurs sont collectées (on ne s'arrête pas à la première).

Le type `Infer<typeof schema>` doit produire le type exact (voir les tests de types).

## Contraintes
- Pas de `any`. Pas de bibliothèque (Zod est installé dans le projet, mais pas pour cet exercice !).

## Exemples
```ts
const User = z.object({
  id: z.number(),
  email: z.string().refine((s) => s.includes("@"), "Email invalide"),
  role: z.union(z.literal("admin"), z.literal("user")),
  nickname: z.string().optional(),
});
type User = Infer<typeof User>;
// { id: number; email: string; role: "admin" | "user"; nickname?: string | undefined }

User.safeParse({ id: "1", email: "x" });
// { success: false, issues: [
//   { path: ["id"], message: "Nombre attendu" },
//   { path: ["email"], message: "Email invalide" },
//   { path: ["role"], message: "Requis" } ] }
```

## Lancer la moulinette
```bash
npm run check -- 34
```

## Indices
<details><summary>Indice 1 — architecture</summary>

Une classe abstraite `Schema<T>` avec une méthode interne `_parse(input: unknown, path: Path): ParseResult<T>` où `ParseResult<T> = { ok: true; value: T } | { ok: false; issues: Issue[] }`. `parse`, `safeParse`, `optional` et `refine` sont écrits **une fois** dans la classe de base, en s'appuyant sur `_parse`.
</details>
<details><summary>Indice 2 — Infer</summary>

`type Infer<S> = S extends Schema<infer T> ? T : never;`
</details>
<details><summary>Indice 3 — clés optionnelles</summary>

```ts
type OptionalKeys<S> = { [K in keyof S]: undefined extends Infer<S[K]> ? K : never }[keyof S];
type ObjectOut<S> = Simplify<{ [K in Exclude<keyof S, OptionalKeys<S>>]: Infer<S[K]> } & { [K in OptionalKeys<S>]?: Infer<S[K]> }>;
type Simplify<T> = { [K in keyof T]: T[K] } & {};
```
</details>
<details><summary>Indice 4 — union typée</summary>

`union<const O extends readonly Schema<unknown>[]>(...options: O): Schema<Infer<O[number]>>`.
</details>

## Pour aller plus loin
- Ajoute `transform(fn)` (le type de sortie change), `default(value)`, `z.enum([...])`, `discriminatedUnion`.
- Compare avec le code source de Zod v4 (`ZodType`, `_parse`) : tu reconnaîtras l'architecture.

## Questions d'entretien liées
- Pourquoi valider les entrées à l'exécution alors qu'on a TypeScript ?
- Comment une bibliothèque comme Zod dérive-t-elle un type statique d'un objet runtime ?
- Où placer la validation dans une architecture back ? (aux frontières : HTTP, files, env, base si non fiable)
