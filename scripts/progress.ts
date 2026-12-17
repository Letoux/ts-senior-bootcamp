// Tableau de progression : npm run progress
import { bold, dim, green, listExercises, red } from "./lib.js";
import { checkExercise } from "./runner.js";

const all = listExercises();
let done = 0;
let starDone = 0;
const stars = all.filter((e) => e.starred).length;
console.log(bold("n°  ★  statut  exercice"));
for (const ex of all) {
  const res = await checkExercise(ex, { solution: false, quiet: true });
  if (res.ok) {
    done++;
    if (ex.starred) starDone++;
  }
  console.log(`${ex.id}  ${ex.starred ? "★" : " "}  ${res.ok ? green("  ✅  ") : red("  ·   ")}  ${ex.title}`);
}
console.log("");
console.log(bold(`Total : ${done}/${all.length}  ·  Parcours ★ : ${starDone}/${stars} (${Math.round((starDone / Math.max(1, stars)) * 100)} %)`));
console.log(dim("Astuce : npm run check -- <n> pour le détail d'un exercice."));
