const { test, expect } = require('@playwright/test');
const HomePage = require('../../pages/HomePage');
const CartPage = require('../../pages/CartPage');
const ProductsPage = require('../../pages/ProductsPage');
const ProductDetailPage = require('../../pages/ProductDetailPage');

test.describe('Cart Page Tests', () => {
  test('TC-CART-001: Navigate to cart page', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.open();
    await expect(page).toHaveURL(/view_cart/);
  });

  test('TC-CART-002: Add product and verify in cart', async ({ page }) => {
    // Add product from home page
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.scrollToFeaturedItems();
    await homePage.addProductToCartByIndex(0);
    await homePage.clickViewCartOnModal();

    // Verify cart
    const cartPage = new CartPage(page);
    expect(await cartPage.hasItems()).toBeTruthy();
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBeGreaterThanOrEqual(1);
  });

  test('TC-CART-003: Add multiple products and verify cart count', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.open();

    // Add first product
    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickContinueShopping();

    // Add second product
    await productsPage.addProductToCartByIndex(1);
    await productsPage.clickViewCartOnModal();

    // Verify both products in cart
    const cartPage = new CartPage(page);
    const itemCount = await cartPage.getCartItemCount();
    expect(itemCount).toBe(2);
  });

  test('TC-CART-004: Verify product names in cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.open();

    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickViewCartOnModal();

    const cartPage = new CartPage(page);
    const names = await cartPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names[0]).toBeTruthy();
  });

  test('TC-CART-005: Verify product price in cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.open();

    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickViewCartOnModal();

    const cartPage = new CartPage(page);
    const price = await cartPage.getProductPrice(0);
    expect(price).toContain('Rs.');
  });

  test('TC-CART-006: Verify product quantity in cart', async ({ page }) => {
    const detailPage = new ProductDetailPage(page);
    await detailPage.open(1);
    await detailPage.addToCartWithQuantity(3);
    await detailPage.clickViewCartOnModal();

    const cartPage = new CartPage(page);
    const quantity = await cartPage.getProductQuantity(0);
    expect(quantity).toBe('3');
  });

  test('TC-CART-007: Remove product from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.open();

    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickViewCartOnModal();

    const cartPage = new CartPage(page);
    expect(await cartPage.hasItems()).toBeTruthy();

    await cartPage.removeProduct(0);
    // After removing, cart should either be empty or have fewer items
    await page.waitForTimeout(2000);
  });

  test('TC-CART-008: Proceed to checkout from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.open();

    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickViewCartOnModal();

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    // Should either go to checkout (if logged in) or show login modal
    await page.waitForTimeout(1000);
  });

  test('TC-CART-009: Verify cart is accessible from navigation', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await homePage.goToCart();
    await expect(page).toHaveURL(/view_cart/);
  });
});
