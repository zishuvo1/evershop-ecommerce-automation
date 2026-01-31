import { test } from '@playwright/test';
import { RegisterPage } from '../../pages/RegisterPage';
import { HomePage } from '../../pages/HomePage';
import { SearchResultPage } from '../../pages/SearchResultPage';
import { ProductPage } from '../../pages/ProductPage';
import { getRandomUser, getRandomProduct } from '../../utils/testData';

test('Register and shop', async ({ page }) => {
  const register = new RegisterPage(page);
  const home = new HomePage(page);
  const search = new SearchResultPage(page);
  const product = new ProductPage(page);

  await register.goto();
  await register.registerUser(getRandomUser());

  await home.searchProduct(getRandomProduct());
  await search.selectRandomProduct();
  await product.addToCart();
});
