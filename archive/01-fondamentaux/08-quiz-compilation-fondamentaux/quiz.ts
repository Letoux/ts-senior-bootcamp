// 08 — Quiz de compilation. Place `// @ts-expect-error` EXACTEMENT au-dessus des lignes marquées
// « ← ligne testée » qui ne compilent PAS. Ne modifie rien d'autre.
// Lance : npm run check -- 08

export {};

// --- Extrait 1 : Typage structurel : une classe sans `implements` ---
{
  interface Named { name: string }
  class Person { constructor(public name: string, public age: number) {} }
  const n: Named = new Person("Ada", 36); // ← ligne testée
}

// --- Extrait 2 : Littéral objet avec propriété en trop ---
{
  interface Named { name: string }
  const n: Named = { name: "Ada", age: 36 }; // ← ligne testée
}

// --- Extrait 3 : Même objet passé via une variable ---
{
  interface Named { name: string }
  const obj = { name: "Ada", age: 36 };
  const n: Named = obj; // ← ligne testée
}

// --- Extrait 4 : Union sans narrowing ---
{
  function up(x: string | number) { return x.toUpperCase(); } // ← ligne testée
}

// --- Extrait 5 : Union avec typeof ---
{
  function fmt(x: string | number) { return typeof x === "string" ? x.toUpperCase() : x.toFixed(2); } // ← ligne testée
}

// --- Extrait 6 : Tableau readonly ---
{
  const arr: readonly number[] = [1, 2];
  arr.push(3); // ← ligne testée
}

// --- Extrait 7 : Tuple as const ---
{
  const dirs = ["N", "S"] as const;
  const d: "N" | "S" = dirs[0]; // ← ligne testée
}

// --- Extrait 8 : Accès indexé sur un tableau ---
{
  const xs: number[] = [1, 2, 3];
  const first: number = xs[0]; // ← ligne testée
}

// --- Extrait 9 : Paramètre optionnel ---
{
  function len(name?: string) { return name.length; } // ← ligne testée
}

// --- Extrait 10 : null dans un string ---
{
  let s: string = null; // ← ligne testée
}

// --- Extrait 11 : let et élargissement ---
{
  let dir = "N";
  const d: "N" = dir; // ← ligne testée
}

// --- Extrait 12 : const et littéral ---
{
  const dir = "N";
  const d: "N" = dir; // ← ligne testée
}

// --- Extrait 13 : Mauvais type d'argument ---
{
  const add = (a: number, b: number) => a + b;
  add(1, "2"); // ← ligne testée
}

// --- Extrait 14 : unknown sans vérification ---
{
  const u: unknown = 3;
  u.toFixed(); // ← ligne testée
}

// --- Extrait 15 : any désactive tout ---
{
  const a: any = 3;
  a.toFixed().foo.bar(); // ← ligne testée
}

// --- Extrait 16 : Propriété optionnelle ---
{
  type A = { x?: number };
  const a: A = {}; // ← ligne testée
}

// --- Extrait 17 : Propriété obligatoire pouvant valoir undefined ---
{
  type B = { x: number | undefined };
  const b: B = {}; // ← ligne testée
}

// --- Extrait 18 : Union de littéraux comme enum ---
{
  function move(d: "up" | "down") { return d; }
  move("left"); // ← ligne testée
}

// --- Extrait 19 : private TS ---
{
  class Safe { private secret = 42; }
  const s = new Safe().secret; // ← ligne testée
}

// --- Extrait 20 : Record et index signature ---
{
  const dict: Record<string, number> = {};
  dict.anything = 3; // ← ligne testée
}
