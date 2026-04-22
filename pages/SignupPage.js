const BasePage = require('./BasePage');

/**
 * SignupPage - Handles the account registration form
 */
class SignupPage extends BasePage {
  constructor(page) {
    super(page);

    // Account Information section
    this.accountInfoHeading = page.locator('h2.title:has-text("Enter Account Information")');
    this.titleMr = page.locator('#id_gender1');
    this.titleMrs = page.locator('#id_gender2');
    this.nameInput = page.locator('#name');
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.daysDropdown = page.locator('#days');
    this.monthsDropdown = page.locator('#months');
    this.yearsDropdown = page.locator('#years');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.offersCheckbox = page.locator('#optin');

    // Address Information section
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.companyInput = page.locator('#company');
    this.address1Input = page.locator('#address1');
    this.address2Input = page.locator('#address2');
    this.countryDropdown = page.locator('#country');
    this.stateInput = page.locator('#state');
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileNumberInput = page.locator('#mobile_number');

    // Submit
    this.createAccountButton = page.locator('button[data-qa="create-account"]');
    this.accountCreatedHeading = page.locator('h2[data-qa="account-created"]');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  /**
   * Check if account info form is visible
   * @returns {Promise<boolean>}
   */
  async isAccountInfoFormVisible() {
    return await this.accountInfoHeading.isVisible();
  }

  /**
   * Fill the complete signup form
   * @param {Object} userData - User registration data
   */
  async fillAccountInformation(userData) {
    // Title
    if (userData.title === 'Mr') {
      await this.titleMr.check();
    } else {
      await this.titleMrs.check();
    }

    // Password
    await this.passwordInput.fill(userData.password);

    // Date of Birth
    if (userData.day) await this.daysDropdown.selectOption(userData.day);
    if (userData.month) await this.monthsDropdown.selectOption(userData.month);
    if (userData.year) await this.yearsDropdown.selectOption(userData.year);

    // Newsletter & Offers
    if (userData.newsletter) await this.newsletterCheckbox.check();
    if (userData.offers) await this.offersCheckbox.check();
  }

  /**
   * Fill address information
   * @param {Object} addressData
   */
  async fillAddressInformation(addressData) {
    await this.firstNameInput.fill(addressData.firstName);
    await this.lastNameInput.fill(addressData.lastName);
    if (addressData.company) await this.companyInput.fill(addressData.company);
    await this.address1Input.fill(addressData.address1);
    if (addressData.address2) await this.address2Input.fill(addressData.address2);
    await this.countryDropdown.selectOption(addressData.country);
    await this.stateInput.fill(addressData.state);
    await this.cityInput.fill(addressData.city);
    await this.zipcodeInput.fill(addressData.zipcode);
    await this.mobileNumberInput.fill(addressData.mobileNumber);
  }

  /**
   * Submit the registration form
   */
  async submitRegistration() {
    await this.createAccountButton.click();
  }

  /**
   * Complete full registration with all data
   * @param {Object} userData
   * @param {Object} addressData
   */
  async completeRegistration(userData, addressData) {
    await this.fillAccountInformation(userData);
    await this.fillAddressInformation(addressData);
    await this.submitRegistration();
  }

  /**
   * Check if account was created successfully
   * @returns {Promise<boolean>}
   */
  async isAccountCreated() {
    return await this.accountCreatedHeading.isVisible();
  }

  /**
   * Click continue after account creation
   */
  async clickContinue() {
    await this.continueButton.click();
  }
}

module.exports = SignupPage;
