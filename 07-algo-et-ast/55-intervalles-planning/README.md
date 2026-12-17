# 55 — Intervalles : fusion et créneaux libres
★ Prioritaire · ⏱ ~45 min · Niveau : intermédiaire

## Objectif
Manipuler des intervalles de temps : fusionner des réservations qui se chevauchent, trouver les créneaux libres communs à plusieurs agendas (« trouve un créneau de 30 min pour cette réunion »). Exercice d'entretien très fréquent, et vraie problématique métier (planning, réservations, disponibilités).

## Le pont depuis Java
Pur algorithme. Point d'attention TS : représenter des intervalles en minutes (nombres) plutôt qu'en `Date` pour l'exercice, et ne pas muter les entrées.

## Énoncé
Un intervalle est `[start, end)` (début inclus, fin exclue), en minutes depuis minuit. Dans `exercise.ts` :
1. `merge(intervals)` : fusionne les intervalles qui se chevauchent **ou se touchent** (`[1,3)` et `[3,5)` → `[1,5)`). Résultat trié. Ignore les intervalles vides (`start >= end`). Ne mute pas l'entrée.
2. `freeSlots(busy, day, minDuration)` : créneaux libres dans `day` (`[start, end)`) en dehors de `busy`, d'au moins `minDuration` minutes. Les occupations peuvent déborder de `day`.
3. `commonFreeSlots(calendars, day, minDuration)` : créneaux libres pour **tous** les agendas.
4. `firstSlot(calendars, day, duration)` : le premier créneau `[start, start + duration)` disponible pour tous, ou `null`.
5. `overlaps(a, b)` : deux intervalles se chevauchent-ils (strictement, des intervalles qui se touchent ne se chevauchent pas) ?

## Contraintes
- `merge` en O(n log n). Pas de `any`.

## Exemples
```ts
merge([[9 * 60, 10 * 60], [9 * 60 + 30, 11 * 60]]);   // [[540, 660]]
firstSlot([aliceBusy, bobBusy], [9 * 60, 18 * 60], 30);
```

## Lancer la moulinette
```bash
npm run check -- 55
```

## Indices
<details><summary>Indice 1</summary>

Trie par début ; parcours en étendant le dernier intervalle fusionné tant que `start <= dernier.end`.
</details>
<details><summary>Indice 2</summary>

Les créneaux libres communs = les trous de `merge(toutes les occupations de tout le monde)`.
</details>

## Questions d'entretien liées
- Complexité de `commonFreeSlots` pour k agendas de n occupations ?
- Comment gérer les fuseaux horaires et les changements d'heure dans un vrai agenda ?
