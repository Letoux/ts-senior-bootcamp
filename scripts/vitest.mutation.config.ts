// Configuration utilisée par la moulinette pour les exercices où TU écris les tests.
// Elle lance uniquement tes tests, et peut remplacer le fichier cible par un « mutant » (version buggée).
import path from "node:path";
import { defineConfig } from "vitest/config";

const target = process.env.MUT_TARGET ? path.resolve(process.env.MUT_TARGET) : "";
const replacement = process.env.MUT_REPLACEMENT ? path.resolve(process.env.MUT_REPLACEMENT) : "";

export default defineConfig({
  plugins: [
    {
      name: "swap-with-mutant",
      enforce: "pre",
      async resolveId(source, importer, options) {
        if (!replacement || !target) return null;
        const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
        if (resolved && path.resolve(resolved.id.split("?")[0]!) === target) return replacement;
        return null;
      },
    },
  ],
  test: {
    include: [process.env.MUT_TESTS ?? "__none__"],
    exclude: ["**/node_modules/**", "**/solution/**", "**/mutants/**"],
    testTimeout: 5000,
  },
});
