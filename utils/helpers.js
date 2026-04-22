/**
 * Helper utilities for Playwright tests
 */

/**
 * Wait for a specific duration
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise<void>}
 */
async function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Generate a random string
 * @param {number} length - Length of string
 * @returns {string}
 */
function randomString(length = 8) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate a random email
 * @returns {string}
 */
function randomEmail() {
  return `test_${randomString(10)}@yopmail.com`;
}

/**
 * Create a temporary file for upload tests
 * @param {import('@playwright/test').Page} page
 * @param {string} fileName
 * @param {string} content
 * @returns {string} Path to created file
 */
async function createTempFile(fileName = 'test_upload.txt', content = 'Test file for automation') {
  const fs = require('fs');
  const path = require('path');
  const filePath = path.join(__dirname, '..', 'test-data', fileName);

  // Ensure directory exists
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(filePath, content);
  return filePath;
}

/**
 * Take a full page screenshot with timestamp
 * @param {import('@playwright/test').Page} page
 * @param {string} name - Screenshot name
 */
async function takeScreenshot(page, name) {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  await page.screenshot({
    path: `screenshots/${name}_${timestamp}.png`,
    fullPage: true,
  });
}

/**
 * Retry an action with exponential backoff
 * @param {Function} action - Async function to retry
 * @param {number} maxRetries - Max retry attempts
 * @param {number} baseDelay - Base delay in ms
 */
async function retryAction(action, maxRetries = 3, baseDelay = 1000) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await action();
    } catch (error) {
      if (attempt === maxRetries) throw error;
      const waitTime = baseDelay * Math.pow(2, attempt - 1);
      console.log(`Attempt ${attempt} failed, retrying in ${waitTime}ms...`);
      await delay(waitTime);
    }
  }
}

module.exports = {
  delay,
  randomString,
  randomEmail,
  createTempFile,
  takeScreenshot,
  retryAction,
};
