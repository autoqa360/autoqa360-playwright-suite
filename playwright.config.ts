import { defineConfig, devices } from "@playwright/test";
import { env } from "./src/config/env";

/**
 * Playwright Configuration
 * - WEB_URL read from env.ts
 * - No dotenv here
 * - env.ts owns environment variables
 */
export default defineConfig({
  testDir: "./src/tests",

  timeout: 60000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 2,
  workers: process.env.CI ? 1 : undefined,

  reporter: "html",

  /* Shared settings */
  use: {
    trace: "on-first-retry",
    screenshot: "on",
    video: "on",
    launchOptions: {
      headless: false,
      timeout: 30000,
    },
  },

  /* Projects */
  projects: [
    {
      name: "Web UI-Tests --> Chrome",
      testMatch: ["src/tests/Web/**/*.spec.ts"],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1536, height: 864 },
        baseURL: env.webUrl, // ✅ from env.ts
      },
    },
    {
      name: "Web UI-Tests --> Firefox",
      testMatch: ["src/tests/Web/**/*.spec.ts"],
      use: {
        ...devices["Desktop Firefox"],
        viewport: { width: 1536, height: 864 },
        baseURL: env.webUrl,
      },
    },
    {
      name: "Web UI-Tests --> Microsoft Edge",
      testMatch: ["src/tests/Web/**/*.spec.ts"],
      use: {
        ...devices["Desktop Edge"],
        channel: "msedge",
        viewport: { width: 1536, height: 864 },
        baseURL: env.webUrl,
      },
    },
    {
      name: "API-Tests",
      testMatch: ["src/tests/Api/**/*.spec.ts"],
      use: {
        // API base URL handled in API client via env.apiUrl
      },
    },
  ],
});
