// 08 — Quiz de compilation. Place `// @ts-expect-error` EXACTEMENT au-dessus des lignes marquées
// « ← ligne testée » qui ne compilent PAS. Ne modifie rien d'autre.
// Lance : npm run check -- 08

export {};

// --- Extrait 1 : Typage structurel : une classe sans `implements` ---
{
  interface Named { name: string }
  class Person { constructor(public name: string, public age: number) {} }
  // OK : Typage structurel : Person a un champ `name: string`, elle est donc assignable à Named, sans `implements`.
  const n: Named = new Person("Ada", 36); // ← ligne testée
}

// --- Extrait 2 : Littéral objet avec propriété en trop ---
{
  interface Named { name: string }
  // ERREUR : Excess property check : sur un littéral objet frais, TS refuse les propriétés inconnues (probable faute de frappe).
  // @ts-expect-error
  const n: Named = { name: "Ada", age: 36 }; // ← ligne testée
}

// --- Extrait 3 : Même objet passé via une variable ---
{
  interface Named { name: string }
  const obj = { name: "Ada", age: 36 };
  // OK : Le contrôle d'excès ne s'applique qu'aux littéraux frais. Via une variable, seule la compatibilité structurelle compte.
  const n: Named = obj; // ← ligne testée
}

// --- Extrait 4 : Union sans narrowing ---
{
  // ERREUR : `toUpperCase` n'existe pas sur `number` : il faut d'abord rétrécir le type.
  // @ts-expect-error
  function up(x: string | number) { return x.toUpperCase(); } // ← ligne testée
}

// --- Extrait 5 : Union avec typeof ---
{
  // OK : `typeof` rétrécit l'union dans chaque branche.
  function fmt(x: string | number) { return typeof x === "string" ? x.toUpperCase() : x.toFixed(2); } // ← ligne testée
}

// --- Extrait 6 : Tableau readonly ---
{
  const arr: readonly number[] = [1, 2];
  // ERREUR : `readonly number[]` (ReadonlyArray) n'expose pas les méthodes mutantes.
  // @ts-expect-error
  arr.push(3); // ← ligne testée
}

// --- Extrait 7 : Tuple as const ---
{
  const dirs = ["N", "S"] as const;
  // OK : `as const` donne un tuple readonly de littéraux : `dirs[0]` est de type "N", même avec noUncheckedIndexedAccess.
  const d: "N" | "S" = dirs[0]; // ← ligne testée
}

// --- Extrait 8 : Accès indexé sur un tableau ---
{
  const xs: number[] = [1, 2, 3];
  // ERREUR : Avec `noUncheckedIndexedAccess`, `xs[0]` est `number | undefined` : le tableau peut être vide.
  // @ts-expect-error
  const first: number = xs[0]; // ← ligne testée
}

// --- Extrait 9 : Paramètre optionnel ---
{
  // ERREUR : `name` est `string | undefined` : il faut gérer le cas absent (`name?.length ?? 0`).
  // @ts-expect-error
  function len(name?: string) { return name.length; } // ← ligne testée
}

// --- Extrait 10 : null dans un string ---
{
  // ERREUR : Avec `strictNullChecks` (inclus dans strict), `null` n'est pas assignable à `string`. Fini les NullPointerException surprises.
  // @ts-expect-error
  let s: string = null; // ← ligne testée
}

// --- Extrait 11 : let et élargissement ---
{
  let dir = "N";
  // ERREUR : `let` élargit le littéral à `string` (la variable peut changer) ; `string` n'est pas assignable à "N".
  // @ts-expect-error
  const d: "N" = dir; // ← ligne testée
}

// --- Extrait 12 : const et littéral ---
{
  const dir = "N";
  // OK : `const` conserve le type littéral "N".
  const d: "N" = dir; // ← ligne testée
}

// --- Extrait 13 : Mauvais type d'argument ---
{
  const add = (a: number, b: number) => a + b;
  // ERREUR : Pas de conversion implicite à la compilation : "2" n'est pas un `number`.
  // @ts-expect-error
  add(1, "2"); // ← ligne testée
}

// --- Extrait 14 : unknown sans vérification ---
{
  const u: unknown = 3;
  // ERREUR : `unknown` oblige à vérifier le type avant usage. C'est le « any sûr ».
  // @ts-expect-error
  u.toFixed(); // ← ligne testée
}

// --- Extrait 15 : any désactive tout ---
{
  const a: any = 3;
  // OK : `any` désactive le typage : ça compile… et plante à l'exécution. D'où la règle « pas de any ».
  a.toFixed().foo.bar(); // ← ligne testée
}

// --- Extrait 16 : Propriété optionnelle ---
{
  type A = { x?: number };
  // OK : `x?:` signifie que la clé peut être absente.
  const a: A = {}; // ← ligne testée
}

// --- Extrait 17 : Propriété obligatoire pouvant valoir undefined ---
{
  type B = { x: number | undefined };
  // ERREUR : `x: number | undefined` exige la clé (même avec la valeur undefined). Ce n'est pas la même chose que `x?:`.
  // @ts-expect-error
  const b: B = {}; // ← ligne testée
}

// --- Extrait 18 : Union de littéraux comme enum ---
{
  function move(d: "up" | "down") { return d; }
  // ERREUR : Une union de littéraux restreint les valeurs possibles, comme un enum.
  // @ts-expect-error
  move("left"); // ← ligne testée
}

// --- Extrait 19 : private TS ---
{
  class Safe { private secret = 42; }
  // ERREUR : `private` est vérifié à la compilation uniquement (à l'exécution la propriété est visible). Pour une vraie confidentialité runtime : `#secret`.
  // @ts-expect-error
  const s = new Safe().secret; // ← ligne testée
}

// --- Extrait 20 : Record et index signature ---
{
  const dict: Record<string, number> = {};
  // OK : `Record<string, number>` accepte n'importe quelle clé string.
  dict.anything = 3; // ← ligne testée
}
