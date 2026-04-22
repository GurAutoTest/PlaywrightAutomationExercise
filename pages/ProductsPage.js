const BasePage = require('./BasePage');

/**
 * ProductsPage - All Products listing page
 */
class ProductsPage extends BasePage {
  constructor(page) {
    super(page);

    // Products listing
    this.allProductsHeading = page.locator('.features_items .title');
    this.productCards = page.locator('.features_items .col-sm-4');
    this.viewProductLinks = page.locator('a[href^="/product_details/"]');
    this.addToCartButtons = page.locator('.features_items .add-to-cart');
    this.overlayAddToCart = page.locator('.product-overlay .add-to-cart');

    // Search
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeading = page.locator('.features_items .title');

    // Modal after adding to cart
    this.addedModal = page.locator('#cartModal');
    this.continueShoppingBtn = page.locator('button.close-modal');
    this.viewCartModalBtn = page.locator('#cartModal a[href="/view_cart"]');

    // Category sidebar
    this.categoryPanel = page.locator('.left-sidebar .panel-group#accordian');
    this.brandLinks = page.locator('.brands-name a');
  }

  /**
   * Navigate to Products page
   */
  async open() {
    await this.navigate('/products');
    await this.handleConsentPopup();
  }

  /**
   * Check if all products page is visible
   * @returns {Promise<boolean>}
   */
  async isProductsPageVisible() {
    return await this.allProductsHeading.isVisible();
  }

  /**
   * Get count of product cards
   * @returns {Promise<number>}
   */
  async getProductsCount() {
    return await this.productCards.count();
  }

  /**
   * Search for a product
   * @param {string} productName
   */
  async searchProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  /**
   * Get all visible product names
   * @returns {Promise<string[]>}
   */
  async getProductNames() {
    const names = [];
    const count = await this.productCards.count();
    for (let i = 0; i < count; i++) {
      const name = await this.productCards.nth(i).locator('.productinfo p').textContent();
      names.push(name.trim());
    }
    return names;
  }

  /**
   * View product details by index
   * @param {number} index
   */
  async viewProductByIndex(index) {
    await this.viewProductLinks.nth(index).click();
  }

  /**
   * Add product to cart by index with hover
   * @param {number} index
   */
  async addProductToCartByIndex(index) {
    const product = this.productCards.nth(index);
    await product.scrollIntoViewIfNeeded();
    await product.hover();
    await product.locator('.product-overlay .add-to-cart').click();
  }

  /**
   * Click Continue Shopping on modal
   */
  async clickContinueShopping() {
    await this.continueShoppingBtn.click();
    await this.addedModal.waitFor({ state: 'hidden' });
  }

  /**
   * Click View Cart on modal
   */
  async clickViewCartOnModal() {
    await this.viewCartModalBtn.click();
  }

  /**
   * Click on a brand filter
   * @param {string} brandName
   */
  async clickBrand(brandName) {
    await this.brandLinks.filter({ hasText: brandName }).click();
  }
}

module.exports = ProductsPage;
