import react from "@vitejs/plugin-react";
import { defaultClientConditions, defaultServerConditions } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // Resolve workspace packages from source, so tests need no prior build.
  resolve: {
    conditions: ["@formity/source", ...defaultClientConditions],
  },
  ssr: {
    resolve: {
      conditions: ["@formity/source", ...defaultServerConditions],
    },
  },
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: "index",
    },
    rollupOptions: {
      external: ["react", "react/jsx-runtime", "@formity/system"],
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.tsx"],
    setupFiles: ["./vitest.setup.ts"],
  },
});
