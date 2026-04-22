const BasePage = require('./BasePage');

/**
 * HomePage - Represents the landing/home page
 */
class HomePage extends BasePage {
  constructor(page) {
    super(page);

    // Slider / Carousel
    this.carousel = page.locator('#slider-carousel');
    this.carouselIndicators = page.locator('.carousel-indicators li');

    // Featured Items section
    this.featuredItems = page.locator('.features_items');
    this.productCards = page.locator('.features_items .col-sm-4');
    this.viewProductLinks = page.locator('a[href^="/product_details/"]');
    this.addToCartButtons = page.locator('.features_items .add-to-cart');
    this.overlayAddToCart = page.locator('.product-overlay .add-to-cart');

    // Category sidebar
    this.categoryPanel = page.locator('.left-sidebar .panel-group#accordian');
    this.womenCategory = page.locator('a[href="#Women"]');
    this.menCategory = page.locator('a[href="#Men"]');
    this.kidsCategory = page.locator('a[href="#Kids"]');

    // Brands sidebar
    this.brandsPanel = page.locator('.brands_products');
    this.brandLinks = page.locator('.brands-name a');

    // Recommended items
    this.recommendedItems = page.locator('.recommended_items');

    // Modal after adding to cart
    this.addedModal = page.locator('#cartModal');
    this.continueShoppingBtn = page.locator('button.close-modal');
    this.viewCartModalBtn = page.locator('#cartModal a[href="/view_cart"]');
  }

  /**
   * Navigate to Home page
   */
  async open() {
    await this.navigate('/');
    await this.handleConsentPopup();
  }

  /**
   * Verify home page is visible
   * @returns {Promise<boolean>}
   */
  async isHomePageVisible() {
    return await this.carousel.isVisible();
  }

  /**
   * Get count of featured product cards
   * @returns {Promise<number>}
   */
  async getFeaturedProductsCount() {
    return await this.productCards.count();
  }

  /**
   * Add a product to cart by index (0-based)
   * @param {number} index
   */
  async addProductToCartByIndex(index) {
    const product = this.productCards.nth(index);
    await product.scrollIntoViewIfNeeded();
    await product.hover();
    await product.locator('.product-overlay .add-to-cart').click();
  }

  /**
   * Click Continue Shopping on modal
   */
  async clickContinueShopping() {
    await this.continueShoppingBtn.click();
    await this.addedModal.waitFor({ state: 'hidden' });
  }

  /**
   * Click View Cart on modal
   */
  async clickViewCartOnModal() {
    await this.viewCartModalBtn.click();
  }

  /**
   * View product details by index (0-based)
   * @param {number} index
   */
  async viewProductByIndex(index) {
    await this.viewProductLinks.nth(index).click();
  }

  /**
   * Click on a category (Women, Men, Kids)
   * @param {string} category - 'women' | 'men' | 'kids'
   */
  async clickCategory(category) {
    const categoryMap = {
      women: this.womenCategory,
      men: this.menCategory,
      kids: this.kidsCategory,
    };
    await categoryMap[category.toLowerCase()].click();
  }

  /**
   * Click on a sub-category
   * @param {string} subCategory - e.g., 'Dress', 'Tops', 'Tshirts'
   */
  async clickSubCategory(subCategory) {
    await this.page
      .locator(`.panel-body a[href*="category_products"]`)
      .filter({ hasText: subCategory })
      .click();
  }

  /**
   * Click on a brand
   * @param {string} brandName
   */
  async clickBrand(brandName) {
    await this.brandLinks.filter({ hasText: brandName }).click();
  }

  /**
   * Scroll to featured items
   */
  async scrollToFeaturedItems() {
    await this.featuredItems.scrollIntoViewIfNeeded();
  }
}

module.exports = HomePage;
