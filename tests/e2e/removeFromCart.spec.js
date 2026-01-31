import { test } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { SearchResultPage } from '../../pages/SearchResultPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { getRandomProduct } from '../../utils/testData';

test('Remove product from cart', async ({ page }) => {
  const home = new HomePage(page);
  const search = new SearchResultPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);

  await home.goto();
  await home.searchProduct(getRandomProduct());
  await search.selectRandomProduct();
  await product.addToCart();

  await page.goto('/cart');
  await cart.removeProduct();
  await cart.verifyCartEmpty();
});
