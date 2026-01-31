export class SearchResultPage {
  constructor(page) {
    this.page = page;
    this.products = '.product-item a';
  }

  async selectRandomProduct() {
    const items = await this.page.locator(this.products);
    const count = await items.count();
    const randomIndex = Math.floor(Math.random() * count);
    await items.nth(randomIndex).click();
  }
}
