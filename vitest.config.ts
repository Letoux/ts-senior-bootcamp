import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["**/check*.test.ts"],
    exclude: ["**/node_modules/**", "**/solution/**", "**/mutants/**", ".check/**"],
    testTimeout: 5000,
    typecheck: {
      include: ["**/check*.test-d.ts"],
      ignoreSourceErrors: true,
    },
  },
});
