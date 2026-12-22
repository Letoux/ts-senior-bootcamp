import { findExercise } from "./lib.js";
import { checkExercise, printSummary } from "./runner.js";

const args = process.argv.slice(2);
const solution = args.includes("--solution");
const query = args.find((a) => !a.startsWith("--"));
if (!query) {
  console.log("Usage : pnpm check <numéro> [--solution]\nExemple : pnpm check 23");
  process.exit(2);
}
const ex = findExercise(query);
console.log(`Moulinette : ${ex.rel}${solution ? " (sur la solution type)" : ""}\n`);
const res = await checkExercise(ex, { solution, quiet: false });
printSummary(ex, res);
process.exit(res.ok ? 0 : 1);
