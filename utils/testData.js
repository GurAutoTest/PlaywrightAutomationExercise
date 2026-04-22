/**
 * Test Data for AutomationExercise.com Tests
 * Contains all test data used across test suites
 */

const testData = {
  /** Valid user for login tests */
  validUser: {
    email: 'testautomation_pw@yopmail.com',
    password: 'Test@1234',
    name: 'TestAutomation',
  },

  /** User data for new registration */
  newUser: {
    title: 'Mr',
    name: `TestUser_${Date.now()}`,
    email: `testuser_${Date.now()}@yopmail.com`,
    password: 'SecurePass@123',
    day: '15',
    month: '6',
    year: '1995',
    newsletter: true,
    offers: true,
  },

  /** Address data for registration */
  addressData: {
    firstName: 'Test',
    lastName: 'Automation',
    company: 'QA Corp',
    address1: '123 Test Street',
    address2: 'Suite 456',
    country: 'United States',
    state: 'California',
    city: 'San Francisco',
    zipcode: '94105',
    mobileNumber: '9876543210',
  },

  /** Invalid login credentials */
  invalidUser: {
    email: 'invaliduser@fakeemail.com',
    password: 'WrongPassword123',
  },

  /** Contact form data */
  contactData: {
    name: 'Test User',
    email: 'testcontact@yopmail.com',
    subject: 'Test Subject - Automation',
    message: 'This is an automated test message sent via Playwright automation framework.',
  },

  /** Payment card data */
  paymentData: {
    nameOnCard: 'Test User',
    cardNumber: '4100000000000100',
    cvc: '123',
    expiryMonth: '12',
    expiryYear: '2030',
  },

  /** Product search terms */
  searchTerms: {
    validProduct: 'Top',
    invalidProduct: 'xyznonexistent123',
    specificProduct: 'Blue Top',
    tshirt: 'Tshirt',
    jeans: 'Jeans',
    dress: 'Dress',
    saree: 'Saree',
  },

  /** Review data */
  reviewData: {
    name: 'Test Reviewer',
    email: 'reviewer@yopmail.com',
    review: 'This is an excellent product! Great quality and fast delivery. Highly recommended for automation testers.',
  },

  /** Subscription data */
  subscriptionEmail: 'subscribe_test@yopmail.com',
};

/**
 * Generate unique user data for each test run
 * @returns {Object} Fresh user data with unique email
 */
function generateUniqueUser() {
  const timestamp = Date.now();
  return {
    ...testData.newUser,
    name: `TestUser_${timestamp}`,
    email: `testuser_${timestamp}@yopmail.com`,
  };
}

module.exports = { testData, generateUniqueUser };
