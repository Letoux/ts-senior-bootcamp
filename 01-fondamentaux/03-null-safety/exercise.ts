// 03 — null-safety. Lance : npm run check -- 03

export interface Settings {
  notifications: boolean;
  volume: number;
  theme: "light" | "dark";
}

export const DEFAULT_SETTINGS: Readonly<Settings> = { notifications: true, volume: 50, theme: "light" };

export interface Profile {
  name?: string | null;
  nickname?: string;
  age?: number | null;
  address?: { city?: string | null; zip?: string } | null;
  settings?: Partial<Settings>;
}

export function getDisplayName(p: Profile): string {
  throw new Error("TODO");
}

export function getCity(p: Profile): string | undefined {
  throw new Error("TODO");
}

export function mergeSettings(p: Profile): Settings {
  throw new Error("TODO");
}

export function describeAge(p: Profile): string {
  throw new Error("TODO");
}

export function firstDefined<T>(...values: T[]): NonNullable<T> | undefined {
  throw new Error("TODO");
}
