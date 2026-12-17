// Contrôle qualité du bootcamp : chaque squelette doit ÉCHOUER à la moulinette,
// chaque solution type doit la RÉUSSIR.
// Usage : npm run verify-solutions [-- --module 04] [-- --only 23,24]
import os from "node:os";
import { bold, green, listExercises, red } from "./lib.js";
import { checkExercise } from "./runner.js";

const args = process.argv.slice(2);
const modIdx = args.indexOf("--module");
const mod = modIdx >= 0 ? args[modIdx + 1] : undefined;
const onlyIdx = args.indexOf("--only");
const only = onlyIdx >= 0 ? args[onlyIdx + 1]?.split(",").map((s) => s.padStart(2, "0")) : undefined;

const exercises = listExercises().filter(
  (e) => (!mod || e.module.startsWith(mod.padStart(2, "0"))) && (!only || only.includes(e.id)),
);

type Row = { id: string; slug: string; stubFails: boolean; solutionPasses: boolean; why: string };
const rows: Row[] = [];
const concurrency = Math.max(1, Math.min(4, os.availableParallelism() - 0));

async function verify(ex: (typeof exercises)[number]): Promise<Row> {
  // Les deux vérifications se font sur des copies temporaires pour ne pas se marcher dessus.
  const stub = await checkExercise(ex, { solution: false, quiet: true, isolated: true });
  const sol = await checkExercise(ex, { solution: true, quiet: true });
  const failing = sol.steps.filter((s) => !s.ok);
  const why = failing.map((s) => `[${s.name}]\n${s.detail.slice(-3000)}`).join("\n");
  const row = { id: ex.id, slug: ex.slug, stubFails: !stub.ok, solutionPasses: sol.ok, why };
  const ok = row.stubFails && row.solutionPasses;
  console.log(`${ok ? green("✔") : red("✘")} ${ex.slug}  squelette:${row.stubFails ? "échoue" : red("PASSE")}  solution:${row.solutionPasses ? "passe" : red("ÉCHOUE")}`);
  return row;
}

const queue = [...exercises];
await Promise.all(
  Array.from({ length: concurrency }, async () => {
    for (let ex = queue.shift(); ex; ex = queue.shift()) rows.push(await verify(ex));
  }),
);

const bad = rows.filter((r) => !(r.stubFails && r.solutionPasses)).sort((a, b) => a.id.localeCompare(b.id));
console.log(bold(`\n${rows.length - bad.length}/${rows.length} exercices conformes`));
for (const r of bad) {
  console.log(red(`\n=== ${r.slug} ===`));
  if (!r.stubFails) console.log("Le squelette passe la moulinette (elle doit échouer).");
  if (!r.solutionPasses) console.log(r.why);
}
process.exit(bad.length ? 1 : 0);
