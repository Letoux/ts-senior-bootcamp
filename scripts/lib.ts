import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export interface Exercise {
  id: string; // "23"
  slug: string; // "23-utility-types-maison"
  module: string; // "04-types-avances"
  rel: string; // "04-types-avances/23-utility-types-maison"
  title: string;
  starred: boolean;
}

export interface CheckConfig {
  /** Exercice « tueur de mutants » : les tests de l'apprenant doivent passer sur la cible et échouer sur chaque mutant. */
  mutation?: { target: string; tests: string; mutantsDir?: string };
  /** tsconfig propre à l'exercice (relatif au dossier de l'exercice). */
  tsconfig?: string;
  /** Utiliser `tsc -b` (project references) avec ce fichier. */
  tscBuild?: string;
  /** Pas de lancement de vitest « classique » (check*.test.ts). */
  skipVitest?: boolean;
  /** Pas d'étape tsc générique. */
  skipTsc?: boolean;
  /** Seuil de couverture (en %) exigé sur les tests de l'apprenant. */
  coverage?: { tests: string; include: string[]; threshold: number };
}

const c = (code: number) => (s: string) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : s);
export const green = c(32);
export const red = c(31);
export const yellow = c(33);
export const bold = c(1);
export const dim = c(2);

export function listExercises(root = ROOT, prefix = ""): Exercise[] {
  const out: Exercise[] = [];
  for (const mod of fs.readdirSync(path.join(root, prefix)).sort()) {
    if (!/^\d\d-/.test(mod)) continue;
    const modDir = path.join(root, prefix, mod);
    if (!fs.statSync(modDir).isDirectory()) continue;
    for (const ex of fs.readdirSync(modDir).sort()) {
      const m = /^(\d\d)-/.exec(ex);
      if (!m) continue;
      const exDir = path.join(modDir, ex);
      if (!fs.statSync(exDir).isDirectory()) continue;
      const readmePath = path.join(exDir, "README.md");
      const readme = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, "utf8") : "";
      const title = (/^#\s+(.*)$/m.exec(readme)?.[1] ?? ex).trim();
      out.push({
        id: m[1]!,
        slug: ex,
        module: mod,
        rel: `${prefix}${mod}/${ex}`,
        title,
        starred: /★ Prioritaire/.test(readme),
      });
    }
  }
  return out;
}

export function findExercise(query: string, root = ROOT): Exercise {
  // « archive/12 » cible l'ancien bootcamp, « 12 » les problèmes actuels.
  const archived = query.trim().startsWith("archive/");
  const all = listExercises(root, archived ? "archive/" : "");
  const q = query.trim().replace(/^archive\//, "");
  const id = /^\d+$/.test(q) ? q.padStart(2, "0") : null;
  const found = all.find((e) => (id ? e.id === id : e.slug === q || e.slug.includes(q)));
  if (!found) {
    console.error(red(`Exercice introuvable : « ${query} ». Exemple : pnpm check 23`));
    process.exit(2);
  }
  return found;
}

export async function loadCheckConfig(exDir: string): Promise<CheckConfig> {
  const p = path.join(exDir, "check.config.ts");
  if (!fs.existsSync(p)) return {};
  const mod = (await import(pathToFileURL(p).href)) as { default: CheckConfig };
  return mod.default;
}

const ROOT_FILES = ["package.json", "tsconfig.json", "vitest.config.ts", "eslint.config.js"];

/**
 * Prépare un dossier de travail temporaire contenant uniquement l'exercice,
 * avec les fichiers de `solution/` copiés par-dessus le squelette si demandé.
 */
export function prepareWorkdir(ex: Exercise, withSolution: boolean): string {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `tsb-${ex.id}-`));
  for (const f of ROOT_FILES) fs.copyFileSync(path.join(ROOT, f), path.join(tmp, f));
  fs.cpSync(path.join(ROOT, "scripts"), path.join(tmp, "scripts"), { recursive: true });
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(tmp, "node_modules"), "dir");
  const src = path.join(ROOT, ex.rel);
  const dst = path.join(tmp, ex.rel);
  fs.cpSync(src, dst, {
    recursive: true,
    filter: (p) => !p.split(path.sep).includes("node_modules"),
  });
  if (withSolution) {
    const sol = path.join(src, "solution");
    if (fs.existsSync(sol)) {
      fs.cpSync(sol, dst, {
        recursive: true,
        filter: (p) => path.basename(p) !== "NOTES.md",
      });
      // La solution remonte d'un dossier : ses imports partagés perdent un niveau.
      const main = path.join(dst, "exercise.ts");
      if (!ex.rel.startsWith("archive/") && fs.existsSync(main)) {
        fs.writeFileSync(main, fs.readFileSync(main, "utf8").replaceAll('"../../../scripts/', '"../../scripts/'));
      }
    }
  }
  return tmp;
}

export interface RunResult {
  ok: boolean;
  output: string;
}

export function run(cmd: string, args: string[], opts: { cwd: string; env?: NodeJS.ProcessEnv; quiet: boolean }): RunResult {
  const r = spawnSync(cmd, args, {
    cwd: opts.cwd,
    env: { ...process.env, FORCE_COLOR: opts.quiet ? "0" : "1", ...opts.env },
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  const output = `${r.stdout ?? ""}${r.stderr ?? ""}`;
  return { ok: r.status === 0, output };
}

export function bin(root: string, name: string): string {
  return path.join(root, "node_modules", ".bin", name);
}
