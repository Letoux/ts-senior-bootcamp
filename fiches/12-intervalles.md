# Intervalles

**À reconnaître :** des paires `[début, fin]` : réunions, réservations, plages horaires.

## L'idée
**Trie**, puis fais un seul passage. Une fois les intervalles triés par début, il suffit de comparer chacun avec le précédent.

## Exemple concret
Réunions : `[9, 10]`, `[13, 15]`, `[14, 16]`. Une seule personne peut-elle assister à toutes ?

```ts
function canAttendAll(meetings: [number, number][]): boolean {
  const sorted = meetings.toSorted((a, b) => a[0] - b[0]);
  for (let i = 1; i < sorted.length; i++) {
    const previousEnd = sorted[i - 1][1];
    if (sorted[i][0] < previousEnd) return false; // commence trop tôt
  }
  return true;
}

canAttendAll([[13, 15], [9, 10], [14, 16]]); // → false
canAttendAll([[13, 15], [9, 10], [15, 16]]); // → true
```

| Réunion | Fin de la précédente | Conflit ? |
|---|---|---|
| 13–15 | 10 | non |
| 14–16 | 15 | **oui**, 14 < 15 |

Sans tri, il faudrait comparer toutes les paires : O(n²).

## Code type
```ts
// Combien de salles faut-il ? On rejoue la journée dans l'ordre.
function roomsNeeded(meetings: [number, number][]): number {
  const events = meetings.flatMap(([start, end]) => [[start, 1], [end, -1]]);
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]); // à heure égale, les fins d'abord
  let rooms = 0;
  let most = 0;
  for (const [, change] of events) {
    rooms += change;
    most = Math.max(most, rooms);
  }
  return most;
}

roomsNeeded([[9, 12], [10, 11], [11, 13]]); // → 2
```

Deux intervalles se chevauchent si `a.début < b.fin && b.début < a.fin`.

## Complexité
O(n log n) à cause du tri.

## Pièges
- Deux intervalles qui **se touchent** se chevauchent-ils ? Demande-le en entretien : cela change `<` en `<=`.
- Un intervalle peut en contenir un autre : compare les fins avec `Math.max`.

## S'entraîner
45 Merge Intervals
