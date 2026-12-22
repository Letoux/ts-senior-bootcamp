# Notes — 55 Intervalles

## Pourquoi cette solution
- **Intervalles semi-ouverts** `[début, fin)` : deux réunions 9h–10h et 10h–11h ne se chevauchent pas, et la durée est simplement `fin - début`. Convention standard (dates, tableaux, `slice`).
- **merge** : tri par début (O(n log n)) puis un seul passage. `toSorted` + `filter` : l'entrée n'est pas modifiée.
- **freeSlots** : un curseur qui avance dans la journée ; les occupations qui débordent sont gérées par `continue` / `break` / `Math.max`.
- **commonFreeSlots** : les créneaux libres pour tous sont les trous de l'**union** des occupations. Une ligne grâce à la réutilisation.
- **overlaps** : `s1 < e2 && s2 < e1` (la formule à connaître par cœur).

## Complexité
k agendas de n occupations : O(kn log(kn)) pour `commonFreeSlots` (un k-way merge de listes déjà triées ferait O(kn log k)).

## Questions d'entretien
- *« Dans un vrai agenda ? »* — Stocker en UTC, convertir à l'affichage, attention aux journées de 23 h ou 25 h (changement d'heure) et aux événements récurrents (RFC 5545 / RRULE).
