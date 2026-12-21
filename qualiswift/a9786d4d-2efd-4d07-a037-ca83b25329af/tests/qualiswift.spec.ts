import { test, expect, Page } from '@playwright/test';

// Page object model for SauceDemo Login Page
class LoginPage {
  readonly page: Page;
  readonly usernameInput = 'input#user-name';
  readonly passwordInput = 'input#password';
  readonly loginButton = 'input#login-button';

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }
}

// Page object model for Products Page
class ProductsPage {
  readonly page: Page;
  readonly productsTitle = 'text=Products';
  readonly productNameSelector = (name: string) => `.inventory_item_name:text("${name}")`;
  readonly addToCartBtnSelector = (productName: string) => {
    // Button with exact text 'Add to cart' within the product container
    return `.inventory_item:has(.inventory_item_name:text("${productName}")) button:has-text("Add to cart")`;
  };
  readonly shoppingCartBadge = '.shopping_cart_badge';
  readonly shoppingCartLink = 'a.shopping_cart_link';

  constructor(page: Page) {
    this.page = page;
  }

  async isVisible() {
    return this.page.isVisible(this.productsTitle);
  }

  async addProductToCart(productName: string) {
    await this.page.click(this.addToCartBtnSelector(productName));
  }

  async cartBadgeCount(): Promise<number> {
    if(!await this.page.isVisible(this.shoppingCartBadge)) {
      return 0;
    }
    const text = await this.page.textContent(this.shoppingCartBadge);
    return text ? parseInt(text, 10) : 0;
  }

  async goToCart() {
    await this.page.click(this.shoppingCartLink);
  }
}

// Page object model for Cart Page
class CartPage {
  readonly page: Page;
  readonly cartList = '.cart_list';
  readonly cartItemNameSelector = (productName: string) => `.cart_item .inventory_item_name:text("${productName}")`;
  readonly removeBtnSelector = (productName: string) => {
    return `.cart_item:has(.inventory_item_name:text("${productName}")) button:has-text("Remove")`;
  };
  readonly emptyCartMessage = 'div.cart_list:empty';

  constructor(page: Page) {
    this.page = page;
  }

  async hasProduct(productName: string): Promise<boolean> {
    return this.page.isVisible(this.cartItemNameSelector(productName));
  }

  async removeProduct(productName: string) {
    await this.page.click(this.removeBtnSelector(productName));
  }

  async isCartEmpty(): Promise<boolean> {
    // Check if no cart items
    return this.page.$eval('.cart_list', el => el.children.length === 0);
  }
}

// Helper to report steps
// This function is injected at runtime and should not be emitted


const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';
const PRODUCT_NAME = 'Sauce Labs Backpack';

test.describe('SauceDemo Shopping Cart Tests', () => {
  test('1. Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await qsReportStep(page, "QS-STEP-1-1-f7d06eb4789fa21a1a18b30fa6e3a383648383b7f373c152ddd39f10c29b9340", async () => {
      await loginPage.goto();
    });
    await qsReportStep(page, "QS-STEP-1-2-c42885eef2d5edd66ed431e6e6fcb91c4b6555ff68faadff4b145db616e1565e", async () => {
      await page.fill(loginPage.usernameInput, USERNAME);
    });
    await qsReportStep(page, "QS-STEP-1-3-d40b004372fee41be1fb6a704b4c0a4afea0e32f37456dbfc26d4f68f0d33275", async () => {
      await page.fill(loginPage.passwordInput, PASSWORD);
    });
    await qsReportStep(page, "QS-STEP-1-4-5dbd91feb747e3693e42818d4cec4b99dd2894754c350ed71f8083bea4854c6f", async () => {
      await Promise.all([
        page.waitForURL('**/inventory.html'),
        page.click(loginPage.loginButton)
      ]);

      // Verify redirected to Products page
      await expect(page.locator('text=Products')).toBeVisible();
    });
  });

  test('2. View available products on Products page after login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await qsReportStep(page, "QS-STEP-2-1-b94de952126068bacc21dc3a53987e577f0d67e3d1070a152c07b48f1ad4c980", async () => {
      await loginPage.goto();
      await loginPage.login(USERNAME, PASSWORD);
      await page.waitForURL('**/inventory.html');
    });

    await qsReportStep(page, "QS-STEP-2-2-464bee80658928c3f31ab6083272c3c5fbdadfbe1044899c9c055e2af82037d4", async () => {
      await expect(page.locator(productsPage.productsTitle)).toBeVisible();
      // Check at least one product name visible
      //await expect(page.locator('.inventory_item_name')).toHaveCountGreaterThan(0);
        await expect(page.locator('.inventory_item_name')).not.toHaveCount(0);

    });
  });

  test('3. Add "Sauce Labs Backpack" product to shopping cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await qsReportStep(page, "QS-STEP-3-1-ee3c2d3f4c8a5065beeb066bb956f29146c0aea9c9bbf755f88f0a75d9919ed8", async () => {
      await loginPage.goto();
      await loginPage.login(USERNAME, PASSWORD);
      await page.waitForURL('**/inventory.html');
    });

    await qsReportStep(page, "QS-STEP-3-2-28626b39a87ab771642f747ee8279b4585d932c25cc4caacf54a7f52805358c8", async () => {
      await expect(page.locator(productsPage.productNameSelector(PRODUCT_NAME))).toBeVisible();
    });

    await qsReportStep(page, "QS-STEP-3-3-efab91fddbe75088c15b33181daec385db4495cf1481ea58e4159d68f2f0b790", async () => {
      await productsPage.addProductToCart(PRODUCT_NAME);
      // Cart badge updates to 1
      await expect(productsPage.page.locator(productsPage.shoppingCartBadge)).toHaveText('1');
    });
  });

  test('4. Verify cart displays added "Sauce Labs Backpack" product with correct details', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await qsReportStep(page, "QS-STEP-4-1-2e701cc5ad81926ad4ed4552781cb5c44cb9b0faa745a7b309f62526e8c03ab2", async () => {
      await loginPage.goto();
      await loginPage.login(USERNAME, PASSWORD);
      await page.waitForURL('**/inventory.html');
      await productsPage.addProductToCart(PRODUCT_NAME);
    });

    await qsReportStep(page, "QS-STEP-4-2-a84499e9af2474e72d71a1b7cb0b2534b1070d4cd723a7031cdbdb7cf015b43d", async () => {
      await productsPage.goToCart();
      await page.waitForURL('**/cart.html');
      const present = await cartPage.hasProduct(PRODUCT_NAME);
      expect(present).toBe(true);
    });
  });

  test('5. Remove "Sauce Labs Backpack" product from shopping cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await qsReportStep(page, "QS-STEP-5-1-de43c1d10cca1374ee76b6324b6b4b74160aa5a0f2a32c4a94fdcdf1a4d7384e", async () => {
      await loginPage.goto();
      await loginPage.login(USERNAME, PASSWORD);
      await page.waitForURL('**/inventory.html');
      await productsPage.addProductToCart(PRODUCT_NAME);
    });

    await qsReportStep(page, "QS-STEP-5-2-308e6b4b97deaf34b6037a3f6b587d2ea5026a56f1bb159c6a8d69884bef2c68", async () => {
      await productsPage.goToCart();
      await page.waitForURL('**/cart.html');
    });

    await qsReportStep(page, "QS-STEP-5-3-a7589132bde20986a4d16a417b92d6a92bcd96481af30656163df0cdbd158666", async () => {
      await cartPage.removeProduct(PRODUCT_NAME);
      // Verify cart badge updates to 0 or disappears
      await page.waitForTimeout(500); // Allow UI update

      const badgeVisible = await productsPage.page.isVisible(productsPage.shoppingCartBadge);
      if (badgeVisible) {
        const count = await productsPage.cartBadgeCount();
        expect(count).toBe(0);
      } else {
        expect(badgeVisible).toBe(false);
      }

      // Product should no longer be visible
      const hasProduct = await cartPage.hasProduct(PRODUCT_NAME);
      expect(hasProduct).toBe(false);
    });
  });

  test('6. Verify removed product no longer appears in shopping cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await qsReportStep(page, "QS-STEP-6-1-82315dac1c00df026941956ddf6319144f7fa3d0067c82728de23cf8454cc0ed", async () => {
      await loginPage.goto();
      await loginPage.login(USERNAME, PASSWORD);
      await page.waitForURL('**/inventory.html');
      await productsPage.addProductToCart(PRODUCT_NAME);
      await productsPage.goToCart();
      await page.waitForURL('**/cart.html');
      await cartPage.removeProduct(PRODUCT_NAME);
    });

    await qsReportStep(page, "QS-STEP-6-2-00301b25f4ece6f5260cdf4eba8a13a5a32cc41ef915f668a7cf929c5ad68e1f", async () => {
      const productPresent = await cartPage.hasProduct(PRODUCT_NAME);
      expect(productPresent).toBe(false);
    });
  });

  test('7. Verify shopping cart is empty after removing all products', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await qsReportStep(page, "QS-STEP-7-1-de43c1d10cca1374ee76b6324b6b4b74160aa5a0f2a32c4a94fdcdf1a4d7384e", async () => {
      await loginPage.goto();
      await loginPage.login(USERNAME, PASSWORD);
      await page.waitForURL('**/inventory.html');
      await productsPage.addProductToCart(PRODUCT_NAME);
      await productsPage.goToCart();
      await page.waitForURL('**/cart.html');
    });

    await qsReportStep(page, "QS-STEP-7-2-e67b561f9a1fc28254360906bbaf35e763c5e0808e591ab4d1400df7fee9733c", async () => {
      await cartPage.removeProduct(PRODUCT_NAME);
    });

    await qsReportStep(page, "QS-STEP-7-3-f4efedf3acc73e614159f65fbba7fbec63760f1cae7ab5b83182dc794bbbea14", async () => {
      // Verify cart is empty
      const empty = await cartPage.isCartEmpty();
      expect(empty).toBe(true);
    });
  });

  test('8. Verify shopping cart badge updates correctly after adding and removing product', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await qsReportStep(page, "QS-STEP-8-1-a72a7596263e9cf0c5f728beb95b60211319277bf753d943e08ea7fc0ec178b6", async () => {
      await loginPage.goto();
      await loginPage.login(USERNAME, PASSWORD);
      await page.waitForURL('**/inventory.html');
      await productsPage.addProductToCart(PRODUCT_NAME);
      const count = await productsPage.cartBadgeCount();
      expect(count).toBe(1);
    });

    await qsReportStep(page, "QS-STEP-8-2-77e8019f45f62b0d813428551d9ea6639a2ed6d3fe44b89179ac0f147b1e5fad", async () => {
      await productsPage.goToCart();
      await page.waitForURL('**/cart.html');
      await cartPage.removeProduct(PRODUCT_NAME);
      // Wait for UI to update
      await page.waitForTimeout(500);
      const badgeVisible = await productsPage.page.isVisible(productsPage.shoppingCartBadge);
      if (badgeVisible) {
        const newCount = await productsPage.cartBadgeCount();
        expect(newCount).toBe(0);
      } else {
        expect(badgeVisible).toBe(false);
      }
    });
  });
});


async function qsReportStep<T>(page: import('@playwright/test').Page, marker: string, action: () => Promise<T>): Promise<T> {
  return test.step(marker, async () => {
    try { return await action(); }
    catch (error) {
      const match = /^QS-STEP-([1-9][0-9]{0,2})-([1-9][0-9]{0,2})-([a-f0-9]{64})$/.exec(marker);
      if (match) {
        try {
          const known = ['Error', 'TimeoutError', 'AssertionError', 'TypeError', 'ReferenceError', 'SyntaxError', 'TargetClosedError'];
          const type = error instanceof Error && known.includes(error.name) ? error.name : 'Unclassified Error';

          let failureLocation: {origin: string, path: string, path_redacted: boolean} | null = null;
          try {
            const actual = new URL(page.url());
            if (actual.protocol === 'https:' || actual.protocol === 'http:') {
              failureLocation = {origin: actual.origin,
                path: actual.pathname === '/' ? '/' : '[path omitted]',
                path_redacted: actual.pathname !== '/'};
            }
          } catch { /* No browser location was available. */ }
          const context = {case_index: Number(match[1]), step: Number(match[2]), outcome: 'Failed', error_type: type, browser_location: failureLocation,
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
