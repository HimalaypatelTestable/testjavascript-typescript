import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    globals: true,
    include: ["tests/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/security.ts", "src/orphan.ts", "src/lint-bait.ts"],
      reporter: ["json-summary", "json", "cobertura", "lcov", "text"],
    },
  },
})
