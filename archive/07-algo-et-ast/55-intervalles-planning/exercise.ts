// 55 — Intervalles. Lance : npm run check -- 55

export type Interval = readonly [start: number, end: number];

export function merge(intervals: readonly Interval[]): [number, number][] {
  throw new Error("TODO");
}
export function freeSlots(busy: readonly Interval[], day: Interval, minDuration: number): [number, number][] {
  throw new Error("TODO");
}
export function commonFreeSlots(calendars: readonly (readonly Interval[])[], day: Interval, minDuration: number): [number, number][] {
  throw new Error("TODO");
}
export function firstSlot(calendars: readonly (readonly Interval[])[], day: Interval, duration: number): [number, number] | null {
  throw new Error("TODO");
}
export function overlaps(a: Interval, b: Interval): boolean {
  throw new Error("TODO");
}
