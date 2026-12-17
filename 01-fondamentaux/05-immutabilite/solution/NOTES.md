# Notes — 05 Immutabilité

## Pourquoi cette solution
- **Partage structurel** : seule la « colonne vertébrale » qui mène au changement est recopiée (state → columns → colonne → tâche). Tout le reste garde sa référence. C'est ce qui rend les comparaisons `===` fiables (React, sélecteurs mémoïsés, détection de changement).
- **Retourner `state` quand rien ne change** : un réducteur qui renvoie toujours un nouvel objet provoque des re-rendus ou des écritures inutiles.
- `Array.prototype.with(index, value)` (ES2023) : copie avec un élément remplacé. Ses cousins : `toSorted`, `toReversed`, `toSpliced`.
- `deepFreeze` gèle **avant** de descendre dans les enfants, donc un cycle retombe sur un objet déjà gelé et s'arrête.
- `const never: never = action` dans le `default` : exhaustivité sans fonction utilitaire.

## Pièges
- `readonly` est superficiel et n'existe pas au runtime ; `Object.freeze` est superficiel aussi.
- En mode strict (tous les modules ES), écrire dans un objet gelé **lève** une `TypeError` ; en mode « sloppy », c'est ignoré silencieusement.
- `[...arr].sort()` et pas `arr.sort()` : `sort`, `reverse`, `splice` **mutent**.

## Questions d'entretien
- *« Comment rendre un objet vraiment immuable en TS ? »* — Types `Readonly` profonds (un `DeepReadonly` récursif) pour la compilation + `Object.freeze` récursif ou bibliothèque (Immer) pour le runtime.
- *« Coût de l'immutabilité ? »* — Allocation de nouveaux objets à chaque changement, mais seulement O(profondeur) grâce au partage structurel.
