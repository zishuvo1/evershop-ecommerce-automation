export class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.checkoutTitle = 'text=Checkout';
  }

  async verifyCheckoutPageLoaded() {
    await this.page.waitForSelector(this.checkoutTitle);
  }
}
