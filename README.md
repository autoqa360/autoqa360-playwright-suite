# AutoQA360 Playwright Test Suite

Comprehensive Playwright-based test automation suite for web and API tests — structured, configurable, and CI-ready.

---

## At a glance

- Tech: Playwright + TypeScript
- Tests location: `src/tests`
- Project config: `playwright.config.ts`
- Environment config: `.env`, `.env.qa` (project prefers `.env.qa`) and `src/config/env.ts`
- Reports: `playwright-report/` (HTML), traces and videos stored under `playwright-report/data/`
- Historical run artifacts: `test-results/`, `logs/`, `storage/`

## Goals

1. Run reliable, platform-agnostic Web UI and API tests with Playwright.
2. Keep environment configuration centralized and explicit.
3. Produce actionable artifacts (HTML report, traces, screenshots, videos) for debugging.

---

## Quick start (local)

Prerequisites

- Node.js 16+ (LTS recommended)
- npm or yarn
- Playwright browsers installed (the project will automatically manage browsers via Playwright; the first run may download browsers)

Install dependencies

```bash
# from repository root
npm install
# or
yarn
```

Run a single test (headed, Chrome project example)

```bash
# Run one test file in the Chrome project (headed) and watch the browser
ENVIRONMENT=qa npx playwright test src/tests/Web/<your-spec>.spec.ts --project="Web UI-Tests --> Chrome" --headed
```

Run the whole suite

```bash
# Runs all tests using playwright.config.ts projects and settings
ENVIRONMENT=qa npx playwright test
```

Notes on environment selection

- The repository prefers `.env.qa` when present. You can also set `ENVIRONMENT=qa` to explicitly pick `.env.qa` (the code supports `.env.<ENVIRONMENT>`).
- `src/config/env.ts` loads the chosen env file via dotenv and validates required variables. If any required variable (e.g., `WEB_URL`) is missing you'll get a clear error stating which key and which file were loaded.

Example env file `.env.qa` (already present in repo):

```text
WEB_URL=https://www.saucedemo.com
USERNAME=standard_user
PASSWORD=secret_sauce
API_URL=https://restful-booker.herokuapp.com
```

Important: tests that rely on Playwright's `baseURL` must use relative paths in `page.goto()` (e.g., `page.goto('/')`) for `baseURL` to take effect. Absolute URLs passed to `page.goto()` bypass `baseURL`.

---

## Project structure (high level)

- `src/`
  - `tests/` — test specs (Web and Api folders)
  - `pages/` — Page Object Model classes
  - `api/` — API clients and helpers
  - `config/env.ts` — environment loader and typed export
  - `utils/` — helpers and test utilities
- `playwright.config.ts` — Playwright configuration (projects, use options, reporters)
- `.env.qa`, `.env` — environment files
- `playwright-report/` — HTML report produced by Playwright
- `test-results/` — artifacts from previous runs

---

## Framework structure (detailed)

This section describes the folder layout, naming conventions, and responsibilities so contributors can quickly find and extend the suite.

- `src/`
  - `tests/` — Test specs organized by vertical (e.g., `Web/` and `Api/`). Specs follow the `*.spec.ts` convention and use Playwright test runner. Use relative paths in `page.goto()` to leverage `baseURL`.
  - `pages/` — Page Object Model classes. Each page class should encapsulate locators and page-level actions (e.g., `LoginPage`, `DashboardPage`). Prefer single-responsibility methods and return other page objects after navigation.
  - `api/` — API clients and helper modules for API tests. Centralize HTTP request building, authentication, and response parsing here.
  - `config/` — Configuration and environment loader (`env.ts`). This module loads `.env`, `.env.qa` (or `.env.<ENVIRONMENT>`) and exports strongly-typed variables used by `playwright.config.ts` and tests.
  - `data/` — Static test data and fixtures (JSON or TS modules). Keep sample payloads and test datasets here.
  - `utils/` — Generic helpers, custom assertions, and reusable utilities (e.g., wait helpers, formatters, test factories).
  - `logging/` — Logging utilities; adaptors to collect logs per test and persist to `logs/`.

- `playwright.config.ts` — Top-level Playwright configuration. Projects are defined here (Chrome, Firefox, Edge, API), and `baseURL` is wired from `config/env.ts`.

- `package.json` — Project scripts (install, test, lint), dependencies, and useful npm shortcuts.

- `Data Setup/` — (if used) scripts and fixtures to bootstrap test data or demo datasets.

- `playwright-report/`, `test-results/`, `logs/`, `storage/` — Runtime artifacts, reports, and persisted test run data. CI should collect these directories as artifacts for debugging.

Conventions and best practices

- Test files: `*.spec.ts` per feature area; keep tests focused and independent.
- Page Objects: class per page/feature; expose meaningful actions, avoid exposing internals (locators) to tests.
- API clients: centralize base URL and auth handling; tests should call client methods instead of composing raw requests inline.
- Environment: prefer `ENVIRONMENT=qa` to pick `.env.qa`; `src/config/env.ts` will fail fast when required variables are missing.
- Artifacts: enable traces/screenshots/videos for failed retries to speed debugging (configured in `playwright.config.ts`).

Where to extend

- Add new UI tests under `src/tests/Web/` and new API tests under `src/tests/Api/`.
- Add reusable helpers in `src/utils/` and POMs in `src/pages/`.
- If adding environment-specific configuration, update `src/config/env.ts` and include `.env.<name>` in your secure store or CI secrets.


## Config and behavior details

- `playwright.config.ts` imports `env` from `src/config/env.ts` and uses `env.webUrl` as `baseURL` for the browser projects.
- `src/config/env.ts` attempts the following when resolving env:
  1. If `ENVIRONMENT` is set, it loads `.env.<ENVIRONMENT>` (e.g., `ENVIRONMENT=qa` → `.env.qa`).
  2. Else it prefers `.env.qa` if present; otherwise `.env`.
  3. It validates required variables and throws a helpful error if something is missing.

This ensures `baseURL` will be populated before Playwright reads `playwright.config.ts`.

---

## Running and debugging tips

- Watch a single test (headed):

```bash
ENVIRONMENT=qa npx playwright test src/tests/Web/<spec>.spec.ts --project="Web UI-Tests --> Chrome" --headed
```

- Use Playwright's inspector/debug mode:

```bash
ENVIRONMENT=qa npx playwright test --debug
```

- Open the last HTML report generated by Playwright:

```bash
npx playwright show-report playwright-report
```

- Traces/screenshots/videos are saved per test run under `playwright-report/data/` and the test-specific directories in `test-results/`.

- If navigation is not happening even though the browser launches:
  - Confirm `src/config/env.ts` loaded the expected file (it exports a `_loadedEnvFile` value for quick debugging).
  - Ensure tests call `page.goto('/')` (relative) so `baseURL` is used.
  - Check the Playwright config: `playwright.config.ts` sets `baseURL: env.webUrl` for browser projects.
  - If a required env var is missing the test run will fail immediately with a clear message (e.g. `Missing required env var WEB_URL. Loaded file: .env.qa`).

---

## CI and reproducibility

- Set `ENVIRONMENT=qa` (or desired env) in your CI pipeline before running `npx playwright test`.
- Prefer fixed Node.js LTS in CI (e.g., `node:18` or `node:20` depending on your policy).
- Cache `~/.cache/ms-playwright`/node_modules between CI runs to save browser download time.

---

## Contributing

1. Follow the existing code style in `src/` (TypeScript, Playwright patterns).
2. Add small, focused tests and keep fixtures reusable.
3. Update `playwright.config.ts` only when adding projects or global behavior.

---

## Troubleshooting quick checklist

- Browser opens but page doesn't navigate:
  - Check `env._loadedEnvFile` and `env.webUrl` at runtime.
  - Ensure tests use relative routes to take advantage of `baseURL`.
- Missing env values: provide `.env.qa` or set `ENVIRONMENT` to the correct suffix, or export variables in the environment.
- Playwright report not generated: ensure the test run completes; look at `playwright-report/` and `test-results/` for partial artifacts.
