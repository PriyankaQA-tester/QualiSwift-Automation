# SauceDemo Login E2E Tests

This project contains Playwright tests for the SauceDemo application's login functionality as per the provided test cases.

## Setup Instructions

1. Ensure you have Node.js (version 16 or later) installed.
2. Clone this repository.
3. Navigate to the project directory.
4. Install dependencies:

```bash
npm install
```

5. To run the tests:

```bash
npx playwright test
```

## Notes
- Tests use Playwright's built-in test runner.
- The base URL for the application is set via `baseURL` in `playwright.config.ts` using `process.env.BASE_URL`. You can set this environment variable if needed.
- Tests run in Chromium browser by default.
- Screenshots, videos, and traces are captured only on failure.

## Test Coverage
Tests cover login scenarios for different user credentials, error handling, and password field masking.

## Credentials
Test credentials are hardcoded per requirements but no real secrets are stored.


## Run this approved package locally
From this package directory: `npm install`, then `npx playwright install chromium`, then `npm run validate` and `npm test`. Set BASE_URL and the credential/data environment aliases referenced by the source before running. Dependencies are pinned; commit the generated package-lock.json after installation. No Qualiswift framework licence is needed for these basic dependencies.


## Run this approved package locally
From this package directory: `npm install`, then `npx playwright install chromium`, then `npm run validate` and `npm test`. Set BASE_URL and the credential/data environment aliases referenced by the source before running. Dependencies are pinned; commit the generated package-lock.json after installation. No Qualiswift framework licence is needed for these basic dependencies.
