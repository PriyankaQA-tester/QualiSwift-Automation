import { test, expect } from '@playwright/test';

// Page Object Model for SauceDemo Login Page
class LoginPage {
  readonly page;

  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async enterUsername(username: string) {
    await this.page.fill('[data-test="username"]', username);
  }

  async enterPassword(password: string) {
    await this.page.fill('[data-test="password"]', password);
  }

  async clickLogin() {
    await this.page.click('[data-test="login-button"]');
  }

  async getErrorMessage() {
    const errorLocator = this.page.locator('[data-test="error"]');
    if (await errorLocator.count() > 0) {
      return errorLocator.textContent();
    }
    return null;
  }

  async isOnLoginPage() {
    // Check presence of login button to verify we remain on login page
    return await this.page.isVisible('[data-test="login-button"]');
  }

  async getPasswordFieldType() {
    return await this.page.getAttribute('[data-test="password"]', 'type');
  }

  async isOnProductsPage() {
    // Products page shows page title with text 'Products'
    return await this.page.locator('.title').textContent() === 'Products';
  }
}

// The qsReportStep is an external reporting function injected at runtime, call as instructed.

test.describe('SauceDemo Login Tests', () => {

  // 1. Login with valid username and password
  test('1. Login with valid username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-1-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-1-2-994efae192a2b5b131731af42966f303335a3762e33501b357573dd9c523e15a", async () => {
      await loginPage.enterUsername('standard_user');
      await loginPage.enterPassword('secret_sauce');
    });
    await qsReportStep(page, "QS-STEP-1-3-307bfcf5ba5cc77675f0dd531049d6badd2f8195b546d1cf8ba276156d5229c1", async () => {
      await loginPage.clickLogin();
      await expect(page).toHaveURL(/.*inventory.html$/);
      // Confirm products page appears
      const title = page.locator('.title');
      await expect(title).toHaveText('Products');
    });
  });

  // 2. Login with invalid username and valid password
  test('2. Login with invalid username and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-2-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-2-2-863c0eddda417d03c8ac82308d66f6069768a36be0603263090eaadf5c7a3dff", async () => {
      await loginPage.enterUsername('invalid_user');
      await loginPage.enterPassword('secret_sauce');
    });
    await qsReportStep(page, "QS-STEP-2-3-8d65cf04b17d24491cb29230f7cee0378e80eaf1f5e88f6aba74d9349c5203c2", async () => {
      await loginPage.clickLogin();
      // We expect error message visible and to remain on login page
      const errorText = await loginPage.getErrorMessage();
      await expect(errorText).not.toBeNull();
      expect(await loginPage.isOnLoginPage()).toBe(true);
    });
  });

  // 3. Login with valid username and invalid password
  test('3. Login with valid username and invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-3-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-3-2-2b835c220b428256ae465f999fbdf62bed687b3a8ef7bb60e17f3e5e8411fa8b", async () => {
      await loginPage.enterUsername('standard_user');
      await loginPage.enterPassword('invalid_password');
    });
    await qsReportStep(page, "QS-STEP-3-3-1ac64ea8a87335eebf23a864e223d48c6c45aa498e62d381ff0f30236b286ddf", async () => {
      await loginPage.clickLogin();
      const errorText = await loginPage.getErrorMessage();
      await expect(errorText).not.toBeNull();
      expect(await loginPage.isOnLoginPage()).toBe(true);
    });
  });

  // 4. Login with empty username and password fields
  test('4. Login with empty username and password fields', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-4-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-4-2-d8ac5d9b2bdb5fc8b3be0b8aa0369a19a02519627ae07a82dd42b3829924c929", async () => {
      await loginPage.enterUsername('');
      await loginPage.enterPassword('');
    });
    await qsReportStep(page, "QS-STEP-4-3-9d66d2ca9a3c125b85b8aeba2aeb5dfc907815e82d3af97d3ab6cb65961f9af1", async () => {
      await loginPage.clickLogin();
      const errorText = await loginPage.getErrorMessage();
      await expect(errorText).not.toBeNull();
      expect(await loginPage.isOnLoginPage()).toBe(true);
    });
  });

  // 5. Login attempt with locked-out user
  test('5. Login attempt with locked-out user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-5-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-5-2-ba1e8e33ac7e59d04c811481643dda090894cff973743100f9c311b49f7d9105", async () => {
      await loginPage.enterUsername('locked_out_user');
      await loginPage.enterPassword('secret_sauce');
    });
    await qsReportStep(page, "QS-STEP-5-3-395ae6e51f10d84ae13c97fdd2bd1f93067adf63588c694527d586d6981a9b1d", async () => {
      await loginPage.clickLogin();
      const errorText = await loginPage.getErrorMessage();
      await expect(errorText).not.toBeNull();
      expect(await loginPage.isOnLoginPage()).toBe(true);
    });
  });

  // 6. Verify password field masks input characters
  test('6. Verify password field masks input characters', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-6-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-6-2-926288c198be6e79675f87af89c89ef4c18b0d75b821084f4852ac0e8a78d0f7", async () => {
      // Focus password field
      await page.focus('[data-test="password"]');
    });
    await qsReportStep(page, "QS-STEP-6-3-ffc65f2b706ba4c9e491a47cfd5921e0da5a681ca53e0ff0b7deda49244f261f", async () => {
      // Type password and verify input type remains 'password' (masked)
      await loginPage.enterPassword('somepassword');
      const typeAttr = await loginPage.getPasswordFieldType();
      expect(typeAttr).toBe('password');
    });
  });

  // 7. Verify user remains on Login page after failed login with invalid username and password
  test('7. Verify user remains on Login page after failed login with invalid username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-7-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-7-2-315861adc5d4f6a26dfc31a4d223a26bb46697516b922f9bf20b337641e41713", async () => {
      await loginPage.enterUsername('invalid_user');
      await loginPage.enterPassword('invalid_password');
    });
    await qsReportStep(page, "QS-STEP-7-3-0dd9057f7b7c345b805cf03088b8cb7e6e8de6d48d59bd197a189a554ab2ae02", async () => {
      await loginPage.clickLogin();
      const errorText = await loginPage.getErrorMessage();
      await expect(errorText).not.toBeNull();
      expect(await loginPage.isOnLoginPage()).toBe(true);
    });
  });

  // 8. Login with problem_user credentials
  test('8. Login with problem_user credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-8-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-8-2-058fe6e99d6ba3b88ab2abc830dd0041e5d795d30f5e7db155aa9e7f715388a1", async () => {
      await loginPage.enterUsername('problem_user');
      await loginPage.enterPassword('secret_sauce');
    });
    await qsReportStep(page, "QS-STEP-8-3-307bfcf5ba5cc77675f0dd531049d6badd2f8195b546d1cf8ba276156d5229c1", async () => {
      await loginPage.clickLogin();
      await expect(page).toHaveURL(/.*inventory.html$/);
      const title = page.locator('.title');
      await expect(title).toHaveText('Products');
    });
  });

  // 9. Login with performance_glitch_user credentials
  test('9. Login with performance_glitch_user credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-9-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-9-2-5b82823a86e06a77174304ea571d4901413df45361ddf5f968831eadbe754485", async () => {
      await loginPage.enterUsername('performance_glitch_user');
      await loginPage.enterPassword('secret_sauce');
    });
    await qsReportStep(page, "QS-STEP-9-3-5ab5c3922e77652a421b7de121e2c794bb438d3bf5082b7f5e34de76c1c32b33", async () => {
      await loginPage.clickLogin();
      // Allow delay, but confirm eventual navigation
      await expect(page).toHaveURL(/.*inventory.html$/);
      const title = page.locator('.title');
      await expect(title).toHaveText('Products');
    });
  });

  // 10. Login with empty username field and valid password
  test('10. Login with empty username field and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-10-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-10-2-f4c2bd197d316d58798b3ecc9a73ebc569d18c0c65cd5e086bfddb72d6a16c7a", async () => {
      await loginPage.enterUsername('');
      await loginPage.enterPassword('secret_sauce');
    });
    await qsReportStep(page, "QS-STEP-10-3-61b5824e760df3a3d3705c8fd4c9946de4db453a1e178b8362f3e52f4d025591", async () => {
      await loginPage.clickLogin();
      const errorText = await loginPage.getErrorMessage();
      await expect(errorText).not.toBeNull();
      expect(await loginPage.isOnLoginPage()).toBe(true);
    });
  });

  // 11. Login with valid username and empty password field
  test('11. Login with valid username and empty password field', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-11-1-85def8bec4ca3a0f06ce23593da4ffdff7bc7ebd767fd7a11c715269522ba82f", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-11-2-757ae52f843da40d33263f8b76d282ac6e6fa63db8d2983c2ab6a87473547a5a", async () => {
      await loginPage.enterUsername('standard_user');
      await loginPage.enterPassword('');
    });
    await qsReportStep(page, "QS-STEP-11-3-69601abc09b8b0ca4cf2036189fce7a043ab6d345b73a95756cda6cc90e45117", async () => {
      await loginPage.clickLogin();
      const errorText = await loginPage.getErrorMessage();
      await expect(errorText).not.toBeNull();
      expect(await loginPage.isOnLoginPage()).toBe(true);
    });
  });
});

// Note: qsReportStep function is defined externally and bound at runtime by the testing framework.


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
