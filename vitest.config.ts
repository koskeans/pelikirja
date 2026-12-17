import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/engine/geometry.ts", "src/engine/stateAt.ts"],
      thresholds: {
        branches: 85,
      },
    },
  },
});
