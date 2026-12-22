import fs from "node:fs";
import path from "node:path";
import { bin, dim, type Exercise, green, loadCheckConfig, prepareWorkdir, red, ROOT, run, yellow } from "./lib.js";

// eslint-disable-next-line no-control-regex
const stripAnsi = (s: string): string => s.replace(/\x1b\[[0-9;]*m/g, "");

export interface StepResult {
  name: string;
  ok: boolean;
  detail: string;
}

export interface CheckResult {
  ok: boolean;
  steps: StepResult[];
}

/** Ajoute le numéro d'extrait aux erreurs tsc des fichiers « quiz ». */
function annotateQuiz(output: string, workRoot: string): string {
  const notes: string[] = [];
  const re = /^(.+?\.ts)\((\d+),\d+\): error (TS\d+): (.*)$/gm;
  for (const m of output.matchAll(re)) {
    const file = path.resolve(workRoot, m[1]!);
    if (!fs.existsSync(file) || path.basename(file) !== "quiz.ts") continue;
    const lines = fs.readFileSync(file, "utf8").split("\n");
    const lineNo = Number(m[2]);
    let extrait = "?";
    for (let i = lineNo - 1; i >= 0; i--) {
      const mm = /Extrait\s+(\d+)/.exec(lines[i] ?? "");
      if (mm) {
        extrait = mm[1]!;
        break;
      }
    }
    const unused = m[3] === "TS2578";
    notes.push(
      unused
        ? `  Extrait ${extrait} (ligne ${lineNo}) : ce @ts-expect-error est inutile, la ligne suivante compile.`
        : `  Extrait ${extrait} (ligne ${lineNo}) : erreur non annotée → ${m[4]}`,
    );
  }
  return notes.length ? `${output}\nRésumé du quiz :\n${notes.join("\n")}\n` : output;
}

export async function checkExercise(ex: Exercise, opts: { solution: boolean; quiet: boolean; isolated?: boolean }): Promise<CheckResult> {
  const workRoot = opts.solution || opts.isolated ? prepareWorkdir(ex, opts.solution) : ROOT;
  const exDir = path.join(workRoot, ex.rel);
  const cfg = await loadCheckConfig(exDir);
  const steps: StepResult[] = [];
  const tsc = bin(workRoot, "tsc");
  const vitest = bin(workRoot, "vitest");
  const eslint = bin(workRoot, "eslint");
  const say = (s: string) => {
    if (!opts.quiet) console.log(s);
  };

  // 1. Compilation
  const checkDir = path.join(workRoot, ".check");
  fs.mkdirSync(checkDir, { recursive: true });
  const genTsconfig = path.join(checkDir, `tsconfig.${ex.id}.json`);
  fs.writeFileSync(
    genTsconfig,
    JSON.stringify(
      {
        extends: "../tsconfig.json",
        // L'ancien bootcamp était écrit avec cette option stricte ; LeetCode ne l'active pas.
        compilerOptions: { noUncheckedIndexedAccess: ex.rel.startsWith("archive/") },
        include: [`../${ex.rel}/**/*.ts`],
        exclude: [`../${ex.rel}/solution/**`, `../${ex.rel}/mutants/**`, `../${ex.rel}/**/node_modules/**`],
      },
      null,
      2,
    ),
  );
  const typecheckTsconfig = cfg.tsconfig ? path.join(exDir, cfg.tsconfig) : genTsconfig;

  if (!cfg.skipTsc) {
    say(dim("▶ Compilation (tsc)…"));
    const args = cfg.tscBuild
      ? ["-b", path.join(exDir, cfg.tscBuild)]
      : ["-p", typecheckTsconfig, "--noEmit", "--pretty", "false"];
    const r = run(tsc, args, { cwd: workRoot, quiet: opts.quiet });
    const detail = annotateQuiz(r.output, workRoot);
    steps.push({ name: "Compilation", ok: r.ok, detail });
    if (!r.ok) say(detail);
  }

  // 2. Tests (runtime + types)
  const hasCheckTests = fs.readdirSync(exDir).some((f) => /^check.*\.test(-d)?\.ts$/.test(f));
  if (!cfg.skipVitest && hasCheckTests) {
    say(dim("▶ Tests de la moulinette (vitest)…"));
    const r = run(
      vitest,
      ["run", `${ex.rel}/`, "--typecheck", `--typecheck.tsconfig=${typecheckTsconfig}`, "--passWithNoTests"],
      { cwd: workRoot, quiet: opts.quiet },
    );
    steps.push({ name: "Tests", ok: r.ok, detail: r.output });
    say(r.output);
  }

  // 3. Mutants
  if (cfg.mutation) {
    const mcfg = path.join(workRoot, "scripts", "vitest.mutation.config.ts");
    const target = path.join(exDir, cfg.mutation.target);
    const testsGlob = `${ex.rel}/${cfg.mutation.tests}`;
    const env = (replacement?: string): NodeJS.ProcessEnv => ({
      MUT_TARGET: target,
      MUT_TESTS: testsGlob,
      MUT_REPLACEMENT: replacement ?? "",
    });
    say(dim("▶ Tes tests sur l'implémentation correcte…"));
    const base = run(vitest, ["run", "--config", mcfg, "--root", workRoot], { cwd: workRoot, env: env(), quiet: opts.quiet });
    const hasTests = /Tests\s+\d+\s+passed/.test(stripAnsi(base.output));
    const baseOk = base.ok && hasTests;
    steps.push({
      name: "Tes tests passent sur le code correct",
      ok: baseOk,
      detail: hasTests ? base.output : `${base.output}\nAucun test exécuté : écris des tests dans ${cfg.mutation.tests}.`,
    });
    if (!baseOk) say(base.output);

    const mutDir = path.join(exDir, cfg.mutation.mutantsDir ?? "mutants");
    const mutants = fs.readdirSync(mutDir).filter((f) => f.endsWith(".ts")).sort();
    let killed = 0;
    const lines: string[] = [];
    if (baseOk) {
      say(dim(`▶ Chasse aux mutants (${mutants.length})…`));
      for (const m of mutants) {
        const file = path.join(mutDir, m);
        const desc = /MUTANT\s*:\s*(.*)/.exec(fs.readFileSync(file, "utf8"))?.[1]?.trim() ?? m;
        const r = run(vitest, ["run", "--config", mcfg, "--root", workRoot], { cwd: workRoot, env: env(file), quiet: true });
        if (!r.ok) {
          killed++;
          lines.push(`  ${green("✔ tué")}      ${m}`);
        } else {
          lines.push(`  ${red("✘ survivant")} ${m} — ${desc}`);
        }
      }
    }
    const detail = `${lines.join("\n")}\nMutants tués : ${killed}/${mutants.length}`;
    say(detail);
    steps.push({ name: "Mutants tués", ok: baseOk && killed === mutants.length, detail });
  }

  // 4. Couverture
  if (cfg.coverage) {
    say(dim("▶ Couverture de tes tests…"));
    const mcfg = path.join(workRoot, "scripts", "vitest.mutation.config.ts");
    const args = [
      "run",
      "--config",
      mcfg,
      "--root",
      workRoot,
      "--coverage.enabled",
      "--coverage.provider=v8",
      "--coverage.reporter=text",
      `--coverage.thresholds.lines=${cfg.coverage.threshold}`,
      `--coverage.thresholds.branches=${cfg.coverage.threshold}`,
      ...cfg.coverage.include.map((i) => `--coverage.include=${ex.rel}/${i}`),
    ];
    const r = run(vitest, args, {
      cwd: workRoot,
      env: { MUT_TESTS: `${ex.rel}/${cfg.coverage.tests}`, MUT_TARGET: "", MUT_REPLACEMENT: "" },
      quiet: opts.quiet,
    });
    const hasTests = /Tests\s+\d+\s+passed/.test(stripAnsi(r.output));
    steps.push({ name: `Couverture ≥ ${cfg.coverage.threshold} %`, ok: r.ok && hasTests, detail: r.output });
    say(r.output);
  }

  // 5. Lint
  say(dim("▶ Lint (eslint)…"));
  const lint = run(eslint, ["--no-error-on-unmatched-pattern", ex.rel], { cwd: workRoot, quiet: opts.quiet });
  steps.push({ name: "Lint", ok: lint.ok, detail: lint.output });
  if (!lint.ok) say(lint.output);

  if (workRoot !== ROOT) fs.rmSync(workRoot, { recursive: true, force: true });
  return { ok: steps.every((s) => s.ok), steps };
}

export function printSummary(ex: Exercise, res: CheckResult): void {
  console.log("");
  console.log(`── ${ex.title} ──`);
  for (const s of res.steps) console.log(`  ${s.ok ? green("✅") : red("❌")} ${s.name}`);
  console.log("");
  if (res.ok) console.log(green("Bravo, exercice validé ! Lis solution/NOTES.md pour comparer ton approche."));
  else console.log(yellow("Pas encore. Lis les messages ci-dessus, puis les indices du README si tu bloques."));
}
