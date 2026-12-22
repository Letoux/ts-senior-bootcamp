# 63 — Entretien blanc n°2 : diff et patch de documents JSON
★ Prioritaire · ⏱ 45 min chronométrées · Niveau : avancé

> **Conditions d'entretien** : chrono de 45 minutes, pas d'indices, pas d'assistant IA. Parle à voix haute. Ensuite : moulinette, puis grille d'évaluation dans `solution/NOTES.md`.

## Le sujet

« Nous voulons un historique des modifications de nos documents de configuration (du JSON). Écris :

1. `diff(before, after)` : la liste des changements pour passer de `before` à `after`.
2. `applyPatch(doc, changes)` : applique ces changements et renvoie un **nouveau** document (sans modifier `doc`).

Propriété attendue : `applyPatch(a, diff(a, b))` est profondément égal à `b`, pour toutes valeurs JSON `a` et `b`. »

## Format des changements
```ts
type Path = (string | number)[];
type Change =
  | { op: "add"; path: Path; value: Json }
  | { op: "remove"; path: Path; oldValue: Json }
  | { op: "replace"; path: Path; value: Json; oldValue: Json };
```

## Règles (déterministes)
- Deux objets : on descend clé par clé. Clés de `before` dans leur ordre (modifiées ou supprimées), puis clés **ajoutées** dans l'ordre de `after`.
- Deux tableaux : on compare les index communs (en descendant), puis les éléments en plus dans `after` sont des `add` par index croissant, puis les éléments en trop de `before` sont des `remove` par index **décroissant** (pour que l'application séquentielle reste correcte).
- Types différents (objet vs tableau, nombre vs chaîne…) ou primitives différentes : un seul `replace` à ce chemin.
- Valeurs égales : aucun changement. Chemin racine = `[]` (un `replace` à la racine est possible).
- `applyPatch` lève une `Error` si un chemin est invalide (parent absent, `remove` d'une clé absente, `add` d'une clé déjà présente…).

## Lancer la moulinette
```bash
npm run check -- 63
```
