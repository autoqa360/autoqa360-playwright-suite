import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './src/tests',
  /* Run tests in files in parallel */
  timeout: 60000, // Increase global timeout to 60 seconds
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  //retries: process.env.CI ? 2 : 0,
  retries: 2, // ✅ Always retry failed tests up to 2 times
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
   reporter: 'html',
  // reporter: [
  //   ['html'],
  //   ['allure-playwright', { outputFolder: '.src/reporting/allure-results' }]
  // ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',
    // baseURL: "https://www.saucedemo.com/",
    //baseURL: "https://restful-booker.herokuapp.com",

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    screenshot: 'on',
    video: 'on',
    /* Ensure browser closes after test execution */
    launchOptions: {
      headless: false,
      timeout: 30000, // Adjust timeout to prevent failures
    }
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'Web UI-Tests --> Chrome',
      testMatch: ['src/tests/Web/**/*.spec.ts'], // Match Web test files
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1536, height: 864 },
        baseURL: 'https://www.saucedemo.com/',
      },
    },
    {
      name: 'Web UI-Tests --> Firefox',
      testMatch: ['src/tests/Web/**/*.spec.ts'], // Match Web test files
      use: {
        ...devices['Desktop Firefox'],
        viewport: { width: 1536, height: 864 },
        baseURL: 'https://www.saucedemo.com/',
      },
    },
    {
      name: 'Web UI-Tests --> Microsoft Edge',
      testMatch: ['src/tests/Web/**/*.spec.ts'], // Match Web test files
      use: {
        ...devices['Desktop Edge'], channel: 'msedge',
        viewport: { width: 1536, height: 864 },
        baseURL: 'https://www.saucedemo.com/',
      },
    },
    {
      name: 'API-Tests',
      testMatch: ['src/tests/Api/**/*.spec.ts'], // Match API test files
      use: {
        //baseURL: 'https://restful-booker.herokuapp.com', // API base URL

      },
    },
    // {
    //   name: 'chromium',
    //   use: {
    //     ...devices['Desktop Chrome'],
    //     viewport: { width: 1536, height: 864 }
    //   },
    // },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'],
    //     viewport: { width: 1536, height: 864 }
    //    },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge',
    //     viewport: { width: 1536, height: 864 }
    //    },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },

  /* Global teardown to ensure browser cleanup */
  // globalTeardown: './global-teardown.ts'
});
