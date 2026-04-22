const { test, expect } = require('@playwright/test');
const HomePage = require('../../pages/HomePage');

test.describe('Home Page Tests', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.open();
  });

  test('TC-HOME-001: Verify home page loads successfully', async ({ page }) => {
    await expect(page).toHaveTitle(/Automation Exercise/);
    expect(await homePage.isHomePageVisible()).toBeTruthy();
  });

  test('TC-HOME-002: Verify all navigation links are visible', async () => {
    await expect(homePage.homeLink).toBeVisible();
    await expect(homePage.productsLink).toBeVisible();
    await expect(homePage.cartLink).toBeVisible();
    await expect(homePage.contactUsLink).toBeVisible();
    await expect(homePage.testCasesLink).toBeVisible();
    
    // resilient check for Login vs Logout based on auth state
    const isLogged = await homePage.isLoggedIn();
    if (isLogged) {
      await expect(homePage.logoutLink).toBeVisible();
      await expect(homePage.loggedInUser).toBeVisible();
    } else {
      await expect(homePage.loginLink).toBeVisible();
    }
  });

  // Example of overriding global auth for a guest test
  test('TC-HOME-002-GUEST: Verify login link is visible for guests', async ({ browser }) => {
    const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const guestPage = await context.newPage();
    const guestHomePage = new HomePage(guestPage);
    await guestHomePage.open();
    await expect(guestHomePage.loginLink).toBeVisible();
    await expect(guestHomePage.logoutLink).not.toBeVisible();
    await context.close();
  });

  test('TC-HOME-003: Verify featured products are displayed', async () => {
    await homePage.scrollToFeaturedItems();
    const productCount = await homePage.getFeaturedProductsCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('TC-HOME-004: Verify category sidebar is visible', async () => {
    await expect(homePage.categoryPanel).toBeVisible();
    await expect(homePage.womenCategory).toBeVisible();
    await expect(homePage.menCategory).toBeVisible();
    await expect(homePage.kidsCategory).toBeVisible();
  });

  test('TC-HOME-005: Verify Women category sub-categories', async () => {
    await homePage.clickCategory('women');
    const dressLink = homePage.page.locator('a[href="/category_products/1"]');
    const topsLink = homePage.page.locator('a[href="/category_products/2"]');
    await expect(dressLink).toBeVisible();
    await expect(topsLink).toBeVisible();
  });

  test('TC-HOME-006: Verify subscription in footer', async () => {
    await homePage.scrollToBottom();
    await expect(homePage.subscriptionHeading).toBeVisible();
    await expect(homePage.subscriptionHeading).toHaveText('Subscription');
  });

  test('TC-HOME-007: Subscribe with valid email', async () => {
    await homePage.subscribeWithEmail('test_subscribe@yopmail.com');
    await expect(homePage.subscriptionSuccess).toBeVisible();
  });

  test('TC-HOME-008: Navigate to Products page from home', async ({ page }) => {
    await homePage.goToProducts();
    await expect(page).toHaveURL(/products/);
  });

  test('TC-HOME-009: Navigate to Cart page from home', async ({ page }) => {
    await homePage.goToCart();
    await expect(page).toHaveURL(/view_cart/);
  });

  test('TC-HOME-010: Add product to cart from home page', async () => {
    await homePage.scrollToFeaturedItems();
    await homePage.addProductToCartByIndex(0);
    await expect(homePage.addedModal).toBeVisible();
    await homePage.clickContinueShopping();
  });

  test('TC-HOME-011: Add product and view cart from modal', async ({ page }) => {
    await homePage.scrollToFeaturedItems();
    await homePage.addProductToCartByIndex(0);
    await expect(homePage.addedModal).toBeVisible();
    await homePage.clickViewCartOnModal();
    await expect(page).toHaveURL(/view_cart/);
  });

  test('TC-HOME-012: View product details from home page', async ({ page }) => {
    await homePage.scrollToFeaturedItems();
    await homePage.viewProductByIndex(0);
    await expect(page).toHaveURL(/product_details/);
  });

  test('TC-HOME-013: Verify brands sidebar is visible', async () => {
    await expect(homePage.brandsPanel).toBeVisible();
    const brandCount = await homePage.brandLinks.count();
    expect(brandCount).toBeGreaterThan(0);
  });
});
