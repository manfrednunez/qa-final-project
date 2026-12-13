export class ToolshopHomePage {
  constructor(page) {
    this.page = page;
    this.url = process.env.BASE_URL_UI || 'https://practicesoftwaretesting.com';
    this.productCards = page.locator('[data-test="product-name"]').locator('xpath=ancestor::a[1]');
    this.productTitles = page.locator('[data-test="product-name"]');
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.resetSearchButton = page.locator('[data-test="search-reset"]');
  }

  async goto() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
  }

  async searchProduct(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async filterByCategory(categoryName) {
    const categoryCheckbox = this.page.getByLabel(categoryName, { exact: false }).first();
    await categoryCheckbox.check();
  }
}