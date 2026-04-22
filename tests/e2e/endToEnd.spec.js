const { test, expect } = require('@playwright/test');
const HomePage = require('../../pages/HomePage');
const ProductsPage = require('../../pages/ProductsPage');
const CartPage = require('../../pages/CartPage');
const LoginPage = require('../../pages/LoginPage');
const SignupPage = require('../../pages/SignupPage');
const CheckoutPage = require('../../pages/CheckoutPage');
const PaymentPage = require('../../pages/PaymentPage');
const { generateUniqueUser, testData } = require('../../utils/testData');

test.describe('End-to-End Checkout Flows', () => {
  let homePage;
  let productsPage;
  let cartPage;
  let loginPage;
  let signupPage;
  let checkoutPage;
  let paymentPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    loginPage = new LoginPage(page);
    signupPage = new SignupPage(page);
    checkoutPage = new CheckoutPage(page);
    paymentPage = new PaymentPage(page);
  });

  test('TC-E2E-001: Place Order: Register while Checkout', async ({ page }) => {
    await homePage.open();
    await homePage.addProductToCartByIndex(0);
    await homePage.clickViewCartOnModal();
    
    await cartPage.proceedToCheckout();
    await cartPage.clickRegisterLoginFromModal();

    const uniqueUser = generateUniqueUser();
    await loginPage.fillSignupForm(uniqueUser.name, uniqueUser.email);
    await signupPage.completeRegistration(uniqueUser, testData.addressData);
    await signupPage.clickContinue();

    await cartPage.open();
    await cartPage.proceedToCheckout();

    await expect(checkoutPage.deliveryAddressSection).toBeVisible();
    await checkoutPage.addComment('Please deliver between 9 AM to 5 PM');
    await checkoutPage.placeOrder();

    await paymentPage.completePayment(testData.paymentData);
    expect(await paymentPage.isOrderPlaced()).toBeTruthy();
    
    await signupPage.deleteAccount();
  });

  test('TC-E2E-002: Place Order: Login before Checkout', async ({ page }) => {
    await loginPage.open();
    await loginPage.login(testData.validUser.email, testData.validUser.password);
    
    await productsPage.open();
    await productsPage.addProductToCartByIndex(1);
    await productsPage.clickViewCartOnModal();

    await cartPage.proceedToCheckout();
    await checkoutPage.placeOrder();

    await paymentPage.completePayment(testData.paymentData);
    expect(await paymentPage.isOrderPlaced()).toBeTruthy();
  });

  test('TC-E2E-003: Place Order: Register before Checkout', async ({ page }) => {
    await loginPage.open();
    const uniqueUser = generateUniqueUser();
    await loginPage.fillSignupForm(uniqueUser.name, uniqueUser.email);
    await signupPage.completeRegistration(uniqueUser, testData.addressData);
    await signupPage.clickContinue();

    await productsPage.open();
    await productsPage.addProductToCartByIndex(2);
    await productsPage.clickViewCartOnModal();

    await cartPage.proceedToCheckout();
    await checkoutPage.placeOrder();

    await paymentPage.completePayment(testData.paymentData);
    expect(await paymentPage.isOrderPlaced()).toBeTruthy();

    await signupPage.deleteAccount();
  });
});
