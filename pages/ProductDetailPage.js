const BasePage = require('./BasePage');

/**
 * ProductDetailPage - Individual product detail page
 */
class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page);

    // Product information
    this.productName = page.locator('.product-information h2');
    this.productCategory = page.locator('.product-information p:has-text("Category:")');
    this.productPrice = page.locator('.product-information span span');
    this.productAvailability = page.locator('.product-information p:has-text("Availability:")');
    this.productCondition = page.locator('.product-information p:has-text("Condition:")');
    this.productBrand = page.locator('.product-information p:has-text("Brand:")');
    this.productImage = page.locator('.view-product img');

    // Quantity & Cart
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.locator('button.cart');

    // Modal
    this.addedModal = page.locator('#cartModal');
    this.continueShoppingBtn = page.locator('button.close-modal');
    this.viewCartModalBtn = page.locator('#cartModal a[href="/view_cart"]');

    // Review section
    this.writeReviewHeading = page.locator('a[href="#reviews"]');
    this.reviewNameInput = page.locator('#name');
    this.reviewEmailInput = page.locator('#email');
    this.reviewTextArea = page.locator('#review');
    this.reviewSubmitButton = page.locator('#button-review');
    this.reviewSuccessMessage = page.locator('.alert-success span');
  }

  /**
   * Navigate to a specific product detail page
   * @param {number} productId
   */
  async open(productId) {
    await this.navigate(`/product_details/${productId}`);
    await this.handleConsentPopup();
  }

  /**
   * Get product name
   * @returns {Promise<string>}
   */
  async getProductName() {
    return (await this.productName.textContent()).trim();
  }

  /**
   * Get product price
   * @returns {Promise<string>}
   */
  async getProductPrice() {
    return (await this.productPrice.textContent()).trim();
  }

  /**
   * Get product category
   * @returns {Promise<string>}
   */
  async getProductCategory() {
    return (await this.productCategory.textContent()).trim();
  }

  /**
   * Get product availability
   * @returns {Promise<string>}
   */
  async getProductAvailability() {
    return (await this.productAvailability.textContent()).trim();
  }

  /**
   * Get product condition
   * @returns {Promise<string>}
   */
  async getProductCondition() {
    return (await this.productCondition.textContent()).trim();
  }

  /**
   * Get product brand
   * @returns {Promise<string>}
   */
  async getProductBrand() {
    return (await this.productBrand.textContent()).trim();
  }

  /**
   * Check if all product details are visible
   * @returns {Promise<boolean>}
   */
  async areDetailsVisible() {
    const nameVisible = await this.productName.isVisible();
    const priceVisible = await this.productPrice.isVisible();
    const categoryVisible = await this.productCategory.isVisible();
    return nameVisible && priceVisible && categoryVisible;
  }

  /**
   * Set product quantity
   * @param {number|string} quantity
   */
  async setQuantity(quantity) {
    await this.quantityInput.clear();
    await this.quantityInput.fill(String(quantity));
  }

  /**
   * Add product to cart
   */
  async addToCart() {
    await this.addToCartButton.click();
  }

  /**
   * Add product with specific quantity
   * @param {number} quantity
   */
  async addToCartWithQuantity(quantity) {
    await this.setQuantity(quantity);
    await this.addToCart();
  }

  /**
   * Click Continue Shopping on modal
   */
  async clickContinueShopping() {
    await this.continueShoppingBtn.click();
  }

  /**
   * Click View Cart on modal
   */
  async clickViewCartOnModal() {
    await this.viewCartModalBtn.click();
  }

  /**
   * Write a product review
   * @param {string} name
   * @param {string} email
   * @param {string} reviewText
   */
  async writeReview(name, email, reviewText) {
    await this.reviewNameInput.fill(name);
    await this.reviewEmailInput.fill(email);
    await this.reviewTextArea.fill(reviewText);
    await this.reviewSubmitButton.click();
  }
}

module.exports = ProductDetailPage;
