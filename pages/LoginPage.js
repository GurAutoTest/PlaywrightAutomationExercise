const BasePage = require('./BasePage');

/**
 * LoginPage - Handles Login and Signup form interactions
 */
class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // Login form
    this.loginHeading = page.locator('.login-form h2');
    this.loginEmailInput = page.locator('input[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.loginErrorMessage = page.locator('.login-form p[style*="color: red"]');

    // Signup form
    this.signupHeading = page.locator('.signup-form h2');
    this.signupNameInput = page.locator('input[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
    this.signupErrorMessage = page.locator('.signup-form p[style*="color: red"]');
  }

  /**
   * Navigate to Login page
   */
  async open() {
    await this.navigate('/login');
    await this.handleConsentPopup();
  }

  /**
   * Login with email and password
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Fill signup form and submit
   * @param {string} name
   * @param {string} email
   */
  async fillSignupForm(name, email) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  /**
   * Check if login form is visible
   * @returns {Promise<boolean>}
   */
  async isLoginFormVisible() {
    return await this.loginHeading.isVisible();
  }

  /**
   * Check if signup form is visible
   * @returns {Promise<boolean>}
   */
  async isSignupFormVisible() {
    return await this.signupHeading.isVisible();
  }

  /**
   * Get login error message text
   * @returns {Promise<string>}
   */
  async getLoginErrorMessage() {
    return await this.loginErrorMessage.textContent();
  }

  /**
   * Get signup error message text
   * @returns {Promise<string>}
   */
  async getSignupErrorMessage() {
    return await this.signupErrorMessage.textContent();
  }
}

module.exports = LoginPage;
