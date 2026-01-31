import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { SearchResultPage } from '../../pages/SearchResultPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { getRandomProduct } from '../../utils/testData';

test('Add product to cart and checkout', async ({ page }) => {
  const home = new HomePage(page);
  const search = new SearchResultPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await home.goto();
  await home.searchProduct(getRandomProduct());
  await search.selectRandomProduct();
  await product.addToCart();

  await page.goto('/cart');
  await cart.increaseQuantity();
  await cart.clickCheckout();

  await checkout.verifyCheckoutPageLoaded();
});
