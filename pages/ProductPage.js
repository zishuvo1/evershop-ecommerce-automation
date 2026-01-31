export class ProductPage {
  constructor(page) {
    this.page = page;
    this.addToCartBtn = 'button:has-text("Add to cart")';
  }

  async addToCart() {
    await this.page.click(this.addToCartBtn);
  }
}
