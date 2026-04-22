/**
 * BasePage - Parent class for all Page Objects
 * Contains common methods shared across all pages
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Common header elements
    this.logo = page.locator('img[alt="Website for automation practice"]');
    this.homeLink = page.locator('a[href="/"]').filter({ hasText: 'Home' });
    this.productsLink = page.locator('a[href="/products"]');
    this.cartLink = page.locator('a[href="/view_cart"]').first();
    this.loginLink = page.locator('a[href="/login"]');
    this.contactUsLink = page.locator('a[href="/contact_us"]');
    this.testCasesLink = page.locator('a[href="/test_cases"]');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
    this.loggedInUser = page.locator('a:has-text(" Logged in as ")');

    // Footer elements
    this.subscriptionHeading = page.locator('#footer h2');
    this.subscriptionEmail = page.locator('#susbscribe_email');
    this.subscriptionButton = page.locator('#subscribe');
    this.subscriptionSuccess = page.locator('#success-subscribe .alert-success');
  }

  /**
   * Navigate to a page by path
   * @param {string} path - URL path (e.g., '/login')
   */
  async navigate(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Get the page title
   * @returns {Promise<string>}
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Check if user is logged in
   * @returns {Promise<boolean>}
   */
  async isLoggedIn() {
    return await this.loggedInUser.isVisible();
  }

  /**
   * Get logged in username
   * @returns {Promise<string>}
   */
  async getLoggedInUsername() {
    const text = await this.loggedInUser.textContent();
    return text.replace('Logged in as', '').trim();
  }

  /**
   * Navigate to Home page
   */
  async goToHome() {
    await this.homeLink.click();
  }

  /**
   * Navigate to Products page
   */
  async goToProducts() {
    await this.productsLink.click();
  }

  /**
   * Navigate to Cart page
   */
  async goToCart() {
    await this.cartLink.click();
  }

  /**
   * Navigate to Login/Signup page
   */
  async goToLogin() {
    await this.loginLink.click();
  }

  /**
   * Navigate to Contact Us page
   */
  async goToContactUs() {
    await this.contactUsLink.click();
  }

  /**
   * Navigate to Test Cases page
   */
  async goToTestCases() {
    await this.testCasesLink.click();
  }

  /**
   * Logout user
   */
  async logout() {
    await this.logoutLink.click();
  }

  /**
   * Delete account
   */
  async deleteAccount() {
    await this.deleteAccountLink.click();
  }

  /**
   * Subscribe with email in footer
   * @param {string} email
   */
  async subscribeWithEmail(email) {
    await this.subscriptionEmail.scrollIntoViewIfNeeded();
    await this.subscriptionEmail.fill(email);
    await this.subscriptionButton.click();
  }

  /**
   * Scroll to bottom of page
   */
  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  /**
   * Scroll to top of page
   */
  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  /**
   * Wait for page to fully load
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Handle consent/ad popups if they appear
   */
  async handleConsentPopup() {
    try {
      const consentBtn = this.page.locator('button:has-text("Consent"), .fc-cta-consent');
      if (await consentBtn.isVisible({ timeout: 3000 })) {
        await consentBtn.click();
      }
    } catch {
      // No consent popup - continue
    }
  }
}

module.exports = BasePage;
