# SauceDemo Playwright Tests

This project contains Playwright tests in TypeScript for the SauceDemo application focusing on login, product viewing, adding/removing products from the shopping cart, and cart badge updates.

## Setup

1. Ensure Node.js is installed (version 14+ recommended).
2. Install dependencies:

   ```bash
   npm install
   ```

3. To run tests:

   ```bash
   npx playwright test
   ```

## Configuration

- The base URL is set via Playwright configuration.
- Credentials for login are hardcoded as per requirements: username `standard_user` and password `secret_sauce`.

## Test details

- Each test corresponds to a requirement-case.
- Steps are reported and scoped with `qsReportStep` calls.
- Screenshots, video, and trace recordings are configured to retain only on failure.

## Notes

- Tests rely on stable roles and text labels present in the current SauceDemo UI.
- No negative or accessibility tests are included per requirements.

## Dependencies

- @playwright/test

Run `npx playwright install` if browsers are not installed.

## Run this approved package locally
From this package directory: `npm install`, then `npx playwright install chromium`, then `npm run validate` and `npm test`. Set BASE_URL and the credential/data environment aliases referenced by the source before running. Dependencies are pinned; commit the generated package-lock.json after installation. No Qualiswift framework licence is needed for these basic dependencies.


## Run this approved package locally
From this package directory: `npm install`, then `npx playwright install chromium`, then `npm run validate` and `npm test`. Set BASE_URL and the credential/data environment aliases referenced by the source before running. Dependencies are pinned; commit the generated package-lock.json after installation. No Qualiswift framework licence is needed for these basic dependencies.
