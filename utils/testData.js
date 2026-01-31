export function getRandomProduct() {
  const products = ['Ceramic Candy Bowl', 'Desk Pen Holder', 'Ceramic Coffee Cup'];
  return products[Math.floor(Math.random() * products.length)];
}

export function getRandomUser() {
  const random = Math.floor(Math.random() * 10000);
  return {
    firstName: 'Test',
    lastName: 'User',
    email: `testuser${random}@gmail.com`,
    password: 'Test@1234'
  };
}
