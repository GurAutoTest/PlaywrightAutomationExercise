const BasePage = require('./BasePage');

/**
 * CheckoutPage - Order review and payment page
 */
class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);

    // Address details
    this.deliveryAddressSection = page.locator('#address_delivery');
    this.deliveryFirstLastName = page.locator('#address_delivery .address_firstname');
    this.deliveryCompany = page.locator('#address_delivery .address_address1').nth(0);
    this.deliveryAddress1 = page.locator('#address_delivery .address_address1').nth(1);
    this.deliveryAddress2 = page.locator('#address_delivery .address_address1').nth(2);
    this.deliveryCityStateZip = page.locator('#address_delivery .address_city');
    this.deliveryCountry = page.locator('#address_delivery .address_country_name');
    this.deliveryPhone = page.locator('#address_delivery .address_phone');

    this.billingAddressSection = page.locator('#address_invoice');

    // Order details
    this.orderTable = page.locator('#cart_info');
    this.orderProducts = page.locator('#cart_info tbody tr');
    this.totalAmount = page.locator('.cart_total_price');

    // Comment and Place Order
    this.commentTextArea = page.locator('textarea.form-control');
    this.placeOrderButton = page.locator('a.check_out');
  }

  /**
   * Check if checkout page is loaded
   * @returns {Promise<boolean>}
   */
  async isCheckoutPageVisible() {
    return await this.deliveryAddressSection.isVisible();
  }

  /**
   * Get delivery address name
   * @returns {Promise<string>}
   */
  async getDeliveryName() {
    return (await this.deliveryFirstLastName.textContent()).trim();
  }

  /**
   * Get number of products in order review
   * @returns {Promise<number>}
   */
  async getOrderProductCount() {
    return await this.orderProducts.count();
  }

  /**
   * Add order comment
   * @param {string} comment
   */
  async addComment(comment) {
    await this.commentTextArea.fill(comment);
  }

  /**
   * Place the order
   */
  async placeOrder() {
    await this.placeOrderButton.click();
  }

  /**
   * Verify delivery address details
   * @param {Object} expectedAddress
   * @returns {Promise<boolean>}
   */
  async verifyDeliveryAddress(expectedAddress) {
    const name = await this.getDeliveryName();
    return name.includes(expectedAddress.firstName);
  }
}

module.exports = CheckoutPage;
