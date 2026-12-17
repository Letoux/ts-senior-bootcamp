// 03 — null-safety : solution type.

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
  // Ici on VEUT traiter "" comme absent : `||` est le bon outil.
  return p.nickname?.trim() || p.name?.trim() || "Anonyme";
}

export function getCity(p: Profile): string | undefined {
  return p.address?.city?.toUpperCase() ?? undefined;
}

export function mergeSettings(p: Profile): Settings {
  const s = p.settings ?? {};
  // `??` champ par champ : 0 et false sont conservés, undefined est remplacé.
  // (Un simple spread laisserait passer `{ volume: undefined }`.)
  return {
    notifications: s.notifications ?? DEFAULT_SETTINGS.notifications,
    volume: s.volume ?? DEFAULT_SETTINGS.volume,
    theme: s.theme ?? DEFAULT_SETTINGS.theme,
  };
}

export function describeAge(p: Profile): string {
  if (p.age == null) return "âge inconnu";
  return `${p.age} ${p.age <= 1 ? "an" : "ans"}`;
}

export function firstDefined<T>(...values: T[]): NonNullable<T> | undefined {
  for (const v of values) {
    if (v != null) return v; // v est rétréci en NonNullable<T>
  }
  return undefined;
}
