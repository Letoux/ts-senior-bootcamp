// Recommencer un problème de zéro : pnpm reset 12
// Ton code actuel est d'abord sauvegardé dans essais/.
import fs from "node:fs";
import path from "node:path";
import { findExercise, green, ROOT } from "./lib.js";

const query = process.argv[2];
if (!query || query.startsWith("archive/")) {
  console.log("Usage : pnpm reset <numéro> (les exercices archivés se restaurent avec git)");
  process.exit(2);
}
const ex = findExercise(query);
const file = path.join(ROOT, ex.rel, "exercise.ts");
const starter = path.join(ROOT, "scripts", "starters", `${ex.id}.ts.txt`);
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const backup = path.join(ROOT, "essais", `${ex.slug}-${stamp}.ts.txt`);

fs.mkdirSync(path.dirname(backup), { recursive: true });
fs.copyFileSync(file, backup);
fs.copyFileSync(starter, file);
console.log(green(`${ex.slug} remis à zéro.`));
console.log(`Ton ancien code : ${path.relative(ROOT, backup)}`);
