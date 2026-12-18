# OrangeHRM Login Tests

This project contains Playwright automated tests in TypeScript for the OrangeHRM demo login page.

## Setup

1. Ensure Node.js (v14 or later) is installed.
2. Run `npm install` to install dependencies.

## Running the tests

Execute:

```bash
npx playwright test
```

This will run all tests against the URL defined in the Playwright config.

## Environment Variables

- `ADMIN_USERNAME` : admin username for login tests
- `ADMIN_PASSWORD` : admin password for login tests

Ensure these are set in your environment or CI pipeline before running login tests.

## Notes

- Tests use locators based on accessible roles and names for stability.
- Screenshots, videos, and traces are retained on failures.
- The landing page is validated by checking the dashboard heading presence.
- Error messages are verified by locating corresponding visible error elements.
- If environment variables are missing, login tests will throw errors.

## Dependencies

- playwright
- @playwright/test



## Run this approved package locally
From this package directory: `npm install`, then `npx playwright install chromium`, then `npm run validate` and `npm test`. Set BASE_URL and the credential/data environment aliases referenced by the source before running. Dependencies are pinned; commit the generated package-lock.json after installation. No Qualiswift framework licence is needed for these basic dependencies.


## Run this approved package locally
From this package directory: `npm install`, then `npx playwright install chromium`, then `npm run validate` and `npm test`. Set BASE_URL and the credential/data environment aliases referenced by the source before running. Dependencies are pinned; commit the generated package-lock.json after installation. No Qualiswift framework licence is needed for these basic dependencies.
