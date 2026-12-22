# Notes — 29 Type guards et assertions

## Pourquoi cette solution
- On construit des guards **composables** : `isRecord` ouvre l'accès aux propriétés (en `unknown`), puis chaque propriété est vérifiée par un guard plus fin. Aucun cast.
- `x.roles.every(isRole)` : `every` avec un prédicat rétrécit le tableau entier (`unknown[]` → `("admin" | "user")[]`).
- `raw.filter(isApiUser)` : la surcharge de `filter` qui accepte un prédicat renvoie `ApiUser[]`.
- `asserts condition` / `asserts value is T` : la fonction ne renvoie rien mais, si elle rend la main, le compilateur considère la condition vraie pour **la suite du bloc**. Idéal pour les préconditions (`assertIsDefined(process.env.DB_URL, "DB_URL")`).
- `firstAdmin` : `find` avec un simple booléen suffit ; le *prédicat inféré* (TS 5.5) s'applique quand le callback est un test qui rétrécit, comme `u.manager !== undefined`.

## Pièges
- **TS croit ton guard sur parole** : `function isUser(x: unknown): x is User { return true; }` compile. Un guard faux est pire qu'un cast, car il paraît sûr. Il faut le tester.
- Les fonctions d'assertion doivent être déclarées avec une annotation de type explicite pour être utilisées comme assertions (une fléchée sans annotation ne marche pas).
- À partir de quelques types, écrire les guards à la main devient fastidieux et fragile : on dérive types **et** validation d'un schéma (Zod, Valibot, ArkType). C'est l'objet de l'exo 34.

## Questions d'entretien
- *« `unknown` ou `any` pour une réponse d'API ? »* — `unknown`, toujours : il force la validation avant usage.
