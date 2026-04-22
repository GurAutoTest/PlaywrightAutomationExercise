const { test, expect } = require('@playwright/test');
const ProductsPage = require('../../pages/ProductsPage');
const ProductDetailPage = require('../../pages/ProductDetailPage');
const { testData } = require('../../utils/testData');

test.describe('Products Page Tests', () => {
  let productsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await productsPage.open();
  });

  test('TC-PROD-001: Verify all products page loads', async ({ page }) => {
    await expect(page).toHaveURL(/products/);
    expect(await productsPage.isProductsPageVisible()).toBeTruthy();
  });

  test('TC-PROD-002: Verify products are listed', async () => {
    const count = await productsPage.getProductsCount();
    expect(count).toBeGreaterThan(0);
  });

  test('TC-PROD-003: View first product details', async ({ page }) => {
    await productsPage.viewProductByIndex(0);
    await expect(page).toHaveURL(/product_details/);

    const detailPage = new ProductDetailPage(page);
    expect(await detailPage.areDetailsVisible()).toBeTruthy();
  });

  test('TC-PROD-004: Verify product detail page elements', async ({ page }) => {
    await productsPage.viewProductByIndex(0);
    const detailPage = new ProductDetailPage(page);

    await expect(detailPage.productName).toBeVisible();
    await expect(detailPage.productPrice).toBeVisible();
    await expect(detailPage.productCategory).toBeVisible();
    await expect(detailPage.productAvailability).toBeVisible();
    await expect(detailPage.productCondition).toBeVisible();
    await expect(detailPage.productBrand).toBeVisible();
  });

  test('TC-PROD-005: Search for valid product', async () => {
    await productsPage.searchProduct(testData.searchTerms.validProduct);
    const productNames = await productsPage.getProductNames();
    expect(productNames.length).toBeGreaterThan(0);

    // Verify all results contain search term
    for (const name of productNames) {
      expect(name.toLowerCase()).toContain(testData.searchTerms.validProduct.toLowerCase());
    }
  });

  test('TC-PROD-006: Search for non-existent product', async () => {
    await productsPage.searchProduct(testData.searchTerms.invalidProduct);
    const count = await productsPage.getProductsCount();
    expect(count).toBe(0);
  });

  test('TC-PROD-007: Add product to cart from products page', async () => {
    await productsPage.addProductToCartByIndex(0);
    await expect(productsPage.addedModal).toBeVisible();
    await productsPage.clickContinueShopping();
  });

  test('TC-PROD-008: Add multiple products to cart', async () => {
    // Add first product
    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickContinueShopping();

    // Add second product
    await productsPage.addProductToCartByIndex(1);
    await expect(productsPage.addedModal).toBeVisible();
  });

  test('TC-PROD-009: Add product and navigate to cart', async ({ page }) => {
    await productsPage.addProductToCartByIndex(0);
    await productsPage.clickViewCartOnModal();
    await expect(page).toHaveURL(/view_cart/);
  });

  test('TC-PROD-010: Verify brand filtering', async ({ page }) => {
    await productsPage.clickBrand('Polo');
    await expect(page).toHaveURL(/brand_products\/Polo/);
    const count = await productsPage.getProductsCount();
    expect(count).toBeGreaterThan(0);
  });
});

test.describe('Product Detail Page Tests', () => {
  let detailPage;

  test.beforeEach(async ({ page }) => {
    detailPage = new ProductDetailPage(page);
    await detailPage.open(1); // Blue Top - product ID 1
  });

  test('TC-DETAIL-001: Verify product detail page loads', async () => {
    expect(await detailPage.areDetailsVisible()).toBeTruthy();
  });

  test('TC-DETAIL-002: Verify product name is displayed', async () => {
    const name = await detailPage.getProductName();
    expect(name).toBeTruthy();
    expect(name.length).toBeGreaterThan(0);
  });

  test('TC-DETAIL-003: Verify product price is displayed', async () => {
    const price = await detailPage.getProductPrice();
    expect(price).toContain('Rs.');
  });

  test('TC-DETAIL-004: Set quantity and add to cart', async () => {
    await detailPage.addToCartWithQuantity(4);
    await expect(detailPage.addedModal).toBeVisible();
  });

  test('TC-DETAIL-005: Default quantity is 1', async () => {
    await expect(detailPage.quantityInput).toHaveValue('1');
  });

  test('TC-DETAIL-006: Write a product review', async () => {
    await detailPage.writeReview(
      testData.reviewData.name,
      testData.reviewData.email,
      testData.reviewData.review
    );
    await expect(detailPage.reviewSuccessMessage).toBeVisible();
  });
});
