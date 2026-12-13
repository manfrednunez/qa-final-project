export class ToolshopLoginPage {
  constructor(page) {
    this.page = page;
    const baseURL = process.env.BASE_URL_UI || 'https://practicesoftwaretesting.com';
    this.url = new URL('/auth/login', baseURL).href;
    this.emailInput = page.locator('[data-test="email"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-submit"]');
    this.errorMessage = page.locator('[data-test="login-error"], .alert-danger, [role="alert"]');
  }

  async goto() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}