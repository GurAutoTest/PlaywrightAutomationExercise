const BasePage = require('./BasePage');

/**
 * PaymentPage - Payment and order confirmation
 */
class PaymentPage extends BasePage {
  constructor(page) {
    super(page);

    // Payment form
    this.nameOnCardInput = page.locator('input[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('input[data-qa="card-number"]');
    this.cvcInput = page.locator('input[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('input[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('input[data-qa="expiry-year"]');
    this.payAndConfirmButton = page.locator('button[data-qa="pay-button"]');

    // Order confirmation
    this.orderPlacedHeading = page.locator('h2[data-qa="order-placed"]');
    this.orderConfirmationMessage = page.locator('.col-sm-9 p');
    this.downloadInvoiceLink = page.locator('.btn-default.check_out');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  /**
   * Fill payment details
   * @param {Object} paymentData
   */
  async fillPaymentDetails(paymentData) {
    await this.nameOnCardInput.fill(paymentData.nameOnCard);
    await this.cardNumberInput.fill(paymentData.cardNumber);
    await this.cvcInput.fill(paymentData.cvc);
    await this.expiryMonthInput.fill(paymentData.expiryMonth);
    await this.expiryYearInput.fill(paymentData.expiryYear);
  }

  /**
   * Click Pay and Confirm Order
   */
  async payAndConfirm() {
    await this.payAndConfirmButton.click();
  }

  /**
   * Complete payment flow
   * @param {Object} paymentData
   */
  async completePayment(paymentData) {
    await this.fillPaymentDetails(paymentData);
    await this.payAndConfirm();
  }

  /**
   * Check if order was placed successfully
   * @returns {Promise<boolean>}
   */
  async isOrderPlaced() {
    return await this.orderPlacedHeading.isVisible();
  }

  /**
   * Download invoice
   */
  async downloadInvoice() {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.downloadInvoiceLink.click(),
    ]);
    return download;
  }

  /**
   * Click Continue after order
   */
  async clickContinue() {
    await this.continueButton.click();
  }
}

module.exports = PaymentPage;
