import { test, expect, Page } from '@playwright/test';

// Page Object Model for Login Page
class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/web/index.php/auth/login');
  }

  // Heading 'Login' in login form
  get heading() {
    return this.page.getByRole('heading', { name: 'Login' });
  }

  get usernameField() {
    // Username field identified by placeholder or label text 'Username'
    // The UI uses input with placeholder='Username'
    return this.page.getByPlaceholder('Username');
  }

  get passwordField() {
    return this.page.getByPlaceholder('Password');
  }

  get loginButton() {
    return this.page.getByRole('button', { name: 'Login' });
  }

  get forgotPasswordLink() {
    return this.page.getByRole('link', { name: 'Forgot your password?' });
  }

  // Error messages shown below inputs have role 'alert' and contain text
  // We check for visible text that mention Username or Password required or Invalid credentials

  // Return the error text visible on page
  async getErrorText() {
    // On testing, orangehrm shows error messages in div with role alert inside div.orangehrm-login-error > div
    const errorLocator = this.page.locator('div.orangehrm-login-error div[role="alert"]');
    if (await errorLocator.count() > 0 && await errorLocator.isVisible()) {
      return await errorLocator.textContent();
    }
    return null;
  }

  async enterUsername(username: string) {
    await this.usernameField.fill('');
    await this.usernameField.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordField.fill('');
    await this.passwordField.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async pressEnterOnUsername() {
    await this.usernameField.press('Enter');
  }

  async pressEnterOnPassword() {
    await this.passwordField.press('Enter');
  }

  async isPasswordFieldMasked(): Promise<boolean> {
    // Check input[type=password]
    const typeAttr = await this.passwordField.getAttribute('type');
    return typeAttr === 'password';
  }

  async isDashboardVisible(): Promise<boolean> {
    // After login, dashboard page shows heading with text Dashboard
    const dashboardHeading = this.page.getByRole('heading', { name: 'Dashboard' });
    return dashboardHeading.isVisible();
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }

  async isPasswordRecoveryPage(): Promise<boolean> {
    // After clicking Forgot Password, URL contains 'requestPasswordResetCode'
    return this.page.url().includes('requestPasswordResetCode');
  }

}

// Helper: runs a test step with report marker




// Start tests

test.describe('OrangeHRM Login Tests', () => {

  test('1. Verify Login Modal UI Elements', async ({ page }) => {
    const login = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-1-1-5c1f8f54faa1fa4eff9eacd10cef6d4beed3f1db1a36e7341421009567717d1b", async () => {
      await login.goto();
    });
    await qsReportStep(page, "QS-STEP-1-2-71e1c6d63d1310bc39f7c4a3b4ba79b16e08e9d0602df65558d70412f9fed706", async () => {
      await expect(login.heading).toBeVisible();
      await expect(login.usernameField).toBeVisible();
      await expect(login.passwordField).toBeVisible();
      await expect(login.loginButton).toBeVisible();
      await expect(login.forgotPasswordLink).toBeVisible();
    });
  });

  test('2. Verify Username Field Accepts Input', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    const sampleUsername = 'user_example';
    await qsReportStep(page, "QS-STEP-2-1-a3f026af58167e5b9be79aa4a4a2d6101752c682d5c2be13e0419dc3507718ae", async () => {
      await login.usernameField.fill(sampleUsername);
      await expect(login.usernameField).toHaveValue(sampleUsername);
    });
  });

  test('3. Verify Password Field Accepts Input', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    const samplePassword = 'Password123!';
    await qsReportStep(page, "QS-STEP-3-1-4f6bc819be3505104b81f4a8d24cec3c51a9226a6bfd5e13d83e96135daaabf9", async () => {
      await login.passwordField.fill(samplePassword);
      await expect(login.passwordField).toHaveValue(samplePassword);
      // Verify input type is password (masked)
      expect(await login.isPasswordFieldMasked()).toBe(true);
    });
  });

  test('4. Verify Successful Login with Valid Credentials', async ({ page }) => {
    const login = new LoginPage(page);
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;
    if (!username || !password) {
      throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD environment variables must be set');
    }
    await login.goto();
    await qsReportStep(page, "QS-STEP-4-1-1b8a321415c50ea3ce0fdb99b18ed4c748dcc9f7ea24ec1ed0a36a0e3a961073", async () => {
      await login.enterUsername(username);
    });
    await qsReportStep(page, "QS-STEP-4-2-69bdadc2ad705e285b93e8309048179260a28a183f650670dbb44898044743ed", async () => {
      await login.enterPassword(password);
    });
    await qsReportStep(page, "QS-STEP-4-3-abf2e63c35ed5398b92481facd41ca468a59026c0536dfd725ba6a451fbd847b", async () => {
      await login.clickLogin();
      // Wait for URL to change or dashboard heading to appear
      await expect(login.page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 10000 });
      expect(login.page.url()).not.toContain('/auth/login');
    });
  });

  test('5. Verify Username Field is Mandatory', async ({ page }) => {
    const login = new LoginPage(page);
    const password = process.env.ADMIN_PASSWORD;
    if (!password) {
      throw new Error('ADMIN_PASSWORD environment variable must be set');
    }
    await login.goto();
    await qsReportStep(page, "QS-STEP-5-1-215b196c95c9e3fafecacc58ebdd447d4743b713d849956ca9dbf1ff1493a4fd", async () => {
      await login.usernameField.fill('');
    });
    await qsReportStep(page, "QS-STEP-5-2-97655290a6b9c12c609e30c375bdcef8d31d1825110178ce2b54dd5eab9c059d", async () => {
      await login.enterPassword(password);
    });
    await qsReportStep(page, "QS-STEP-5-3-a7726b1cfe1cee7e73c839fc1a5b82109b70c4e0d6ceb6d14f034ddf43402000", async () => {
      await login.clickLogin();
      // Expect error message including username required
      const errorText = await login.getErrorText();
      expect(errorText).toBeTruthy();
      expect(errorText).toMatch(/username/i);
    });
  });

  test('6. Verify Password Field is Mandatory', async ({ page }) => {
    const login = new LoginPage(page);
    const username = process.env.ADMIN_USERNAME;
    if (!username) {
      throw new Error('ADMIN_USERNAME environment variable must be set');
    }
    await login.goto();
    await qsReportStep(page, "QS-STEP-6-1-e28e28e40022163f36d6acbcd244bdbc24d700e5f528c9f1cd35c94232dfe1d1", async () => {
      await login.enterUsername(username);
    });
    await qsReportStep(page, "QS-STEP-6-2-8f84e4e2a13ea0a3298b4b8d61917509ddee3c203c6e36b1716e5518b890e919", async () => {
      await login.passwordField.fill('');
    });
    await qsReportStep(page, "QS-STEP-6-3-9daed703e16c117ecb2e5699e3c96b40cee561ad99ce6716be45076e64130b36", async () => {
      await login.clickLogin();
      const errorText = await login.getErrorText();
      expect(errorText).toBeTruthy();
      expect(errorText).toMatch(/password/i);
    });
  });

  test('7. Verify Login Fails with Invalid Credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await qsReportStep(page, "QS-STEP-7-1-b90fd24a9e68d5ef31dc62f50264a9b4dde71d31e1c85e23719cb48b142e96e8", async () => {
      await login.enterUsername('invalidUser');
    });
    await qsReportStep(page, "QS-STEP-7-2-291f7f59ab685ec44909f24d74276e61d26569c42f30d0317bc06026a3609120", async () => {
      await login.enterPassword('invalidPass');
    });
    await qsReportStep(page, "QS-STEP-7-3-56b0546a62f18ef388524ae8af63971f9ea1609cdb851bdf139aac186f2cfa21", async () => {
      await login.clickLogin();
      const errorText = await login.getErrorText();
      expect(errorText).toBeTruthy();
      expect(errorText).toMatch(/invalid/i);
    });
  });

  test('8. Verify Forgot Password Link Navigation', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await qsReportStep(page, "QS-STEP-8-1-eecfe308139572c536bc64cc7e550efb6b0b9046ea12179bd42273edf30fb9a9", async () => {
      await login.clickForgotPassword();
      // Verify navigated to password recovery page
      expect(await login.isPasswordRecoveryPage()).toBe(true);
    });
  });

  test('9. Verify Pressing Enter Submits Login Form', async ({ page }) => {
    const login = new LoginPage(page);
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;
    if (!username || !password) {
      throw new Error('ADMIN_USERNAME and ADMIN_PASSWORD environment variables must be set');
    }
    await login.goto();
    await qsReportStep(page, "QS-STEP-9-1-144c681d58da2412df64ee28604711b60bff35b9c11d30dce613b4f9d2d11172", async () => {
      await login.enterUsername(username);
    });
    await qsReportStep(page, "QS-STEP-9-2-ff0823c344f0e9f4eb12a006f5cfeeea2fba751ecdb79caf070cd441cd8c9b93", async () => {
      await login.enterPassword(password);
    });
    await qsReportStep(page, "QS-STEP-9-3-6c017362d37d83608825e2c241a76d7bd0483f83491e7182459cb632cd913170", async () => {
      await login.passwordField.press('Enter');
      await expect(login.page.getByRole('heading', { name: 'Dashboard' })).toBeVisible({ timeout: 10000 });
      expect(login.page.url()).not.toContain('/auth/login');
    });
  });

  test('10. Verify Pressing Enter with Empty Username and Password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await qsReportStep(page, "QS-STEP-10-1-fe61d67ac9824a786287ef6407bd2035fb86d93bbd9fdcb083e47f82f84862d4", async () => {
      await login.usernameField.fill('');
      await login.passwordField.fill('');
    });
    await qsReportStep(page, "QS-STEP-10-2-0183b307d7d2ea1bcceaf51fe17c9f758377d466cd74fe5a6d65ddc8b57a53fd", async () => {
      await login.passwordField.press('Enter');
      const errorText = await login.getErrorText();
      expect(errorText).toBeTruthy();
      expect(errorText).toMatch(/required/i);
    });
  });

});

// qsReportStep will be provided by the Qualiswift functional framework in actual execution environment


async function qsReportStep<T>(page: import('@playwright/test').Page, marker: string, action: () => Promise<T>): Promise<T> {
  return test.step(marker, async () => {
    try { return await action(); }
    catch (error) {
      const match = /^QS-STEP-([1-9][0-9]{0,2})-([1-9][0-9]{0,2})-([a-f0-9]{64})$/.exec(marker);
      if (match) {
        try {
          const known = ['Error', 'TimeoutError', 'AssertionError', 'TypeError', 'ReferenceError', 'SyntaxError', 'TargetClosedError'];
          const type = error instanceof Error && known.includes(error.name) ? error.name : 'Unclassified Error';
          const context = {case_index: Number(match[1]), step: Number(match[2]), outcome: 'Failed', error_type: type,
            detail: 'This error context was captured when this exact step failed. Review the recorded diagnostic and source location in the run report.'};
          await test.info().attach(`QS-ERROR-${match[1]}-${match[2]}-${match[3]}`, {body: Buffer.from(JSON.stringify(context, null, 2)), contentType: 'application/json'});
        } catch { /* Context capture must not replace the original failure. */ }
        try {
          const name = `QS-FAILURE-${match[1]}-${match[2]}-${match[3]}`;
          const path = test.info().outputPath(name + '.png');
          await page.screenshot({path, timeout: 2500});
          await test.info().attach(name, {path, contentType: 'image/png'});
        } catch { /* Preserve the original test failure if capture is unavailable. */ }
      }
      throw error;
    }
  });
}
