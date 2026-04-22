const BasePage = require('./BasePage');

/**
 * CartPage - Shopping cart page
 */
class CartPage extends BasePage {
  constructor(page) {
    super(page);

    // Cart table
    this.cartInfoTable = page.locator('#cart_info_table');
    this.cartItems = page.locator('#cart_info_table tbody tr');
    this.emptyCartMessage = page.locator('#empty_cart');

    // Checkout
    this.proceedToCheckoutBtn = page.locator('.check_out');
    this.registerLoginLink = page.locator('#checkoutModal a[href="/login"]');

    // Individual cart item elements (use with .nth(index))
    this.cartProductNames = page.locator('.cart_description h4 a');
    this.cartProductPrices = page.locator('.cart_price p');
    this.cartProductQuantities = page.locator('.cart_quantity button');
    this.cartProductTotals = page.locator('.cart_total_price');
    this.cartDeleteButtons = page.locator('.cart_quantity_delete .cart_quantity_delete');
  }

  /**
   * Navigate to Cart page
   */
  async open() {
    await this.navigate('/view_cart');
    await this.handleConsentPopup();
  }

  /**
   * Check if cart has items
   * @returns {Promise<boolean>}
   */
  async hasItems() {
    return (await this.cartItems.count()) > 0;
  }

  /**
   * Get number of items in cart
   * @returns {Promise<number>}
   */
  async getCartItemCount() {
    return await this.cartItems.count();
  }

  /**
   * Get all product names in cart
   * @returns {Promise<string[]>}
   */
  async getProductNames() {
    const names = [];
    const count = await this.cartProductNames.count();
    for (let i = 0; i < count; i++) {
      names.push((await this.cartProductNames.nth(i).textContent()).trim());
    }
    return names;
  }

  /**
   * Get product price by index
   * @param {number} index
   * @returns {Promise<string>}
   */
  async getProductPrice(index) {
    return (await this.cartProductPrices.nth(index).textContent()).trim();
  }

  /**
   * Get product quantity by index
   * @param {number} index
   * @returns {Promise<string>}
   */
  async getProductQuantity(index) {
    return (await this.cartProductQuantities.nth(index).textContent()).trim();
  }

  /**
   * Get product total by index
   * @param {number} index
   * @returns {Promise<string>}
   */
  async getProductTotal(index) {
    return (await this.cartProductTotals.nth(index).textContent()).trim();
  }

  /**
   * Remove product from cart by index
   * @param {number} index
   */
  async removeProduct(index) {
    await this.cartItems.nth(index).locator('.cart_quantity_delete a').click();
    await this.page.waitForTimeout(1000);
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout() {
    await this.proceedToCheckoutBtn.click();
  }

  /**
   * Click Register/Login from checkout modal
   */
  async clickRegisterLoginFromModal() {
    await this.registerLoginLink.click();
  }

  /**
   * Check if cart is empty
   * @returns {Promise<boolean>}
   */
  async isCartEmpty() {
    return await this.emptyCartMessage.isVisible();
  }

  /**
   * Verify specific product exists in cart
   * @param {string} productName
   * @returns {Promise<boolean>}
   */
  async isProductInCart(productName) {
    const names = await this.getProductNames();
    return names.includes(productName);
  }
}

module.exports = CartPage;
