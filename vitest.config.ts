import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    name: "cloudflare-worker-bundler",
    include: ["src/tests/**/*.test.ts"],
  },
});
