// 55 — Intervalles : solution type.

export type Interval = readonly [start: number, end: number];

export function merge(intervals: readonly Interval[]): [number, number][] {
  const sorted = intervals.filter(([s, e]) => s < e).toSorted((a, b) => a[0] - b[0]);
  const out: [number, number][] = [];
  for (const [s, e] of sorted) {
    const last = out.at(-1);
    if (last && s <= last[1]) last[1] = Math.max(last[1], e); // chevauche ou touche
    else out.push([s, e]);
  }
  return out;
}

export function freeSlots(busy: readonly Interval[], [dayStart, dayEnd]: Interval, minDuration: number): [number, number][] {
  const free: [number, number][] = [];
  let cursor = dayStart;
  for (const [s, e] of merge(busy)) {
    if (e <= cursor) continue;
    if (s >= dayEnd) break;
    if (s - cursor >= minDuration) free.push([cursor, s]);
    cursor = Math.max(cursor, e);
  }
  if (dayEnd - cursor >= minDuration) free.push([cursor, dayEnd]);
  return free;
}

export function commonFreeSlots(calendars: readonly (readonly Interval[])[], day: Interval, minDuration: number): [number, number][] {
  return freeSlots(calendars.flat(), day, minDuration);
}

export function firstSlot(calendars: readonly (readonly Interval[])[], day: Interval, duration: number): [number, number] | null {
  const slot = commonFreeSlots(calendars, day, duration)[0];
  return slot ? [slot[0], slot[0] + duration] : null;
}

export function overlaps([s1, e1]: Interval, [s2, e2]: Interval): boolean {
  return s1 < e2 && s2 < e1;
}
