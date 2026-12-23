import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defaultClientConditions, defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Resolve workspace packages from source, so the examples need no prior build.
    conditions: ["@formity/source", ...defaultClientConditions],
    alias: {
      "@": "/src",
    },
  },
});
