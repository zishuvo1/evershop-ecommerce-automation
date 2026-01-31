export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.firstName = '#firstName';
    this.lastName = '#lastName';
    this.email = '#email';
    this.password = '#password';
    this.registerBtn = 'button:has-text("Register")';
  }

  async goto() {
    await this.page.goto('/account/register');
  }

  async registerUser(user) {
    await this.page.fill(this.firstName, user.firstName);
    await this.page.fill(this.lastName, user.lastName);
    await this.page.fill(this.email, user.email);
    await this.page.fill(this.password, user.password);
    await this.page.click(this.registerBtn);
  }
}
