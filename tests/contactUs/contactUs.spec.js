const { test, expect } = require('@playwright/test');
const ContactUsPage = require('../../pages/ContactUsPage');
const { testData } = require('../../utils/testData');
const { createTempFile } = require('../../utils/helpers');

test.describe('Contact Us Page Tests', () => {
  let contactPage;

  test.beforeEach(async ({ page }) => {
    contactPage = new ContactUsPage(page);
    await contactPage.open();
  });

  test('TC-CONTACT-001: Verify Contact Us page loads', async ({ page }) => {
    await expect(page).toHaveURL(/contact_us/);
    expect(await contactPage.isContactFormVisible()).toBeTruthy();
  });

  test('TC-CONTACT-002: Verify "Get In Touch" heading', async () => {
    await expect(contactPage.getInTouchHeading).toHaveText('Get In Touch');
  });

  test('TC-CONTACT-003: Verify all form fields are present', async () => {
    await expect(contactPage.nameInput).toBeVisible();
    await expect(contactPage.emailInput).toBeVisible();
    await expect(contactPage.subjectInput).toBeVisible();
    await expect(contactPage.messageTextArea).toBeVisible();
    await expect(contactPage.uploadFileInput).toBeAttached();
    await expect(contactPage.submitButton).toBeVisible();
  });

  test('TC-CONTACT-004: Submit contact form successfully', async () => {
    await contactPage.fillContactForm(testData.contactData);
    await contactPage.submitForm();
    const successMsg = await contactPage.getSuccessMessage();
    expect(successMsg).toContain('Success');
  });

  test('TC-CONTACT-005: Submit contact form with file upload', async () => {
    const filePath = await createTempFile('test_contact_upload.txt', 'Automation test file');
    await contactPage.submitContactForm(testData.contactData, filePath);
    const successMsg = await contactPage.getSuccessMessage();
    expect(successMsg).toContain('Success');
  });

  test('TC-CONTACT-006: Navigate home after contact form submission', async ({ page }) => {
    await contactPage.fillContactForm(testData.contactData);
    await contactPage.submitForm();
    await contactPage.clickHomeButton();
    await expect(page).toHaveURL(/automationexercise\.com\/?$/);
  });

  test('TC-CONTACT-007: Navigate to Contact Us from home page', async ({ page }) => {
    await page.goto('/');
    const contactLink = page.locator('a[href="/contact_us"]');
    await contactLink.click();
    await expect(page).toHaveURL(/contact_us/);
    expect(await contactPage.isContactFormVisible()).toBeTruthy();
  });
});
