# Notes — 01 Typage structurel

## Pourquoi cette solution
- `interface Point3D extends Point2D` documente l'intention, mais même sans `extends`, un objet `{x, y, z}` serait accepté partout où l'on attend un `Point2D`. C'est le typage structurel.
- `to2D` et `toPublicUser` construisent **explicitement** l'objet de sortie. `return p` ou `return row` compileraient, car un sous-type structurel est assignable à son super-type, mais les champs en trop resteraient présents au runtime (et partiraient dans le JSON de ton API).
- La liste blanche (`{ id, email }`) est plus sûre que la liste noire (`const { passwordHash, ...rest } = row`) : si quelqu'un ajoute `ssn` à `UserRow` demain, la liste blanche ne le laisse pas passer.
- `isPoint2D` : `"x" in value` rétrécit `value` en `object & Record<"x", unknown>` (TS ≥ 4.9), ce qui permet `typeof value.x === "number"` sans cast.

## Pièges
- Les types n'existent pas au runtime : TS ne retire **jamais** les propriétés en trop pour toi.
- `typeof [] === "object"` : un tableau passerait un test naïf. Ici il échoue grâce à `"x" in value`.
- `typeof null === "object"` : d'où `value !== null`.

## Questions d'entretien
- *« Quel est le risque du typage structurel ? »* — Deux types de même forme sont interchangeables (`UserId` et `OrderId` tous deux `number`), et un objet plus riche passe là où on attend un objet plus pauvre. On compense par des *branded types* et des mappings explicites aux frontières.
- *« Interface ou type ? »* — Quasi équivalents pour décrire des objets. `interface` : extensible (`extends`, fusion de déclarations), messages d'erreur plus lisibles. `type` : obligatoire pour les unions, les types conditionnels et mappés. Règle courante : `interface` pour les formes d'objets publiques, `type` pour le reste.
