export class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = 'input[name="q"]';
  }

  async goto() {
    await this.page.goto('/');
  }

  async searchProduct(productName) {
    await this.page.fill(this.searchInput, productName);
    await this.page.keyboard.press('Enter');
  }
}
