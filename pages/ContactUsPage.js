const BasePage = require('./BasePage');

/**
 * ContactUsPage - Contact form page
 */
class ContactUsPage extends BasePage {
  constructor(page) {
    super(page);

    // Contact form
    this.getInTouchHeading = page.locator('.contact-form h2.title');
    this.nameInput = page.locator('input[data-qa="name"]');
    this.emailInput = page.locator('input[data-qa="email"]');
    this.subjectInput = page.locator('input[data-qa="subject"]');
    this.messageTextArea = page.locator('#message');
    this.uploadFileInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('input[data-qa="submit-button"]');
    this.successMessage = page.locator('.contact-form .alert-success');
    this.homeButton = page.locator('.btn-success');
  }

  /**
   * Navigate to Contact Us page
   */
  async open() {
    await this.navigate('/contact_us');
    await this.handleConsentPopup();
  }

  /**
   * Check if contact form is visible
   * @returns {Promise<boolean>}
   */
  async isContactFormVisible() {
    return await this.getInTouchHeading.isVisible();
  }

  /**
   * Fill the contact form
   * @param {Object} contactData - { name, email, subject, message }
   */
  async fillContactForm(contactData) {
    await this.nameInput.fill(contactData.name);
    await this.emailInput.fill(contactData.email);
    await this.subjectInput.fill(contactData.subject);
    await this.messageTextArea.fill(contactData.message);
  }

  /**
   * Upload a file
   * @param {string} filePath - Absolute path to file
   */
  async uploadFile(filePath) {
    await this.uploadFileInput.setInputFiles(filePath);
  }

  /**
   * Submit the contact form (handles dialog)
   */
  async submitForm() {
    // Handle the confirmation dialog
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
    await this.submitButton.click();
  }

  /**
   * Fill and submit contact form
   * @param {Object} contactData
   * @param {string} [filePath]
   */
  async submitContactForm(contactData, filePath) {
    await this.fillContactForm(contactData);
    if (filePath) {
      await this.uploadFile(filePath);
    }
    await this.submitForm();
  }

  /**
   * Get success message text
   * @returns {Promise<string>}
   */
  async getSuccessMessage() {
    return (await this.successMessage.textContent()).trim();
  }

  /**
   * Click Home button after submission
   */
  async clickHomeButton() {
    await this.homeButton.click();
  }
}

module.exports = ContactUsPage;
