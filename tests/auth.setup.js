const { test: setup } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const { testData } = require('../utils/testData');
const fs = require('fs');
const path = require('path');

const authDir = path.join(__dirname, '..', 'auth');
const authFile = path.join(authDir, 'storageState.json');

/**
 * Authentication Setup
 * Runs before all test projects to create an authenticated session
 * Saves storage state (cookies/localStorage) for reuse across tests
 */
setup('authenticate', async ({ page }) => {
  // Ensure auth directory exists
  if (!fs.existsSync(authDir)) {
    fs.mkdirSync(authDir, { recursive: true });
  }

  const loginPage = new LoginPage(page);
  await loginPage.open();

  // Login with valid credentials
  await loginPage.login(testData.validUser.email, testData.validUser.password);

  // Wait for login to complete - check if logged in
  try {
    await page.waitForSelector('a:has-text("Logged in as")', { timeout: 10000 });
  } catch {
    // If login fails, save empty state so tests that don't need auth can still run
    console.warn('⚠️ Authentication setup: Login failed. Tests requiring auth may fail.');
  }

  // Save storage state
  await page.context().storageState({ path: authFile });
});
