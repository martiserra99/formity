import { defineConfig, devices } from "@playwright/test";

// It is not a default port of Vite, so that `pnpm dev` can be running too.
const url = "http://localhost:5199";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: {
    baseURL: url,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // A build, because Vite does not allow two dev servers of the same project.
    command: "pnpm build && pnpm exec vite preview --port 5199 --strictPort",
    url,
  },
});
