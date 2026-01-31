export class CartPage {
  constructor(page) {
    this.page = page;
    this.quantityPlusBtn = 'button.qty-plus';
    this.checkoutBtn = 'a:has-text("Checkout")';
    this.removeBtn = 'button.remove';
    this.emptyCartText = 'text=Your cart is empty';
  }

  async increaseQuantity() {
    await this.page.click(this.quantityPlusBtn);
  }

  async clickCheckout() {
    await this.page.click(this.checkoutBtn);
  }

  async removeProduct() {
    await this.page.click(this.removeBtn);
  }

  async verifyCartEmpty() {
    await this.page.waitForSelector(this.emptyCartText);
  }
}
