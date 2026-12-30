import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    setupFiles: ["./src/tests/testSetup.ts"],
    fileParallelism: false,
    exclude: ["dist/**", "node_modules/**"],
  },
});
