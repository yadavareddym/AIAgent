import { expect, type Locator, type Page } from '@playwright/test';

export class AdminLoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByRole('textbox', { name: 'User Name' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.logoutLink = page.locator('a[href="/logout.php"]');
  }

  async launchUrl(): Promise<void> {
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) {
      throw new Error('BASE_URL must be set to the ERP application URL.');
    }

    await this.page.goto(new URL('/login.php', baseUrl).toString());
  }

  async enterUsername(username: string): Promise<void> {
    await this.username.fill(username);
  }

  async enterPassword(password: string): Promise<void> {
    await this.password.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async verifyLoginSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(/\/dashboard\.php(?:[?#]|$)/);
    await expect(this.page).toHaveTitle(/Dashboard « Stock Accounting/);
  }

  async verifyLoginFailure(message: string): Promise<void> {
    await expect(this.page.getByText(message, { exact: true })).toBeVisible();
    await expect(this.page).toHaveURL(/\/login\.php(?:[?#]|$)/);
  }

  async verifyDashboardElements(): Promise<void> {
    await this.verifyLoginSuccess();
    await expect(this.page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Stock Items' })).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Suppliers' })).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Purchases' })).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Customers' })).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Sales' })).toBeVisible();
    await expect(this.page.getByText('Purchases Outstandings', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Sales Outstandings', { exact: true })).toBeVisible();
    await expect(this.logoutLink).toBeVisible();
  }

  async clearInputs(): Promise<void> {
    await this.username.fill('');
    await this.password.fill('');
  }

  async dismissAlert(): Promise<void> {
    await this.page.getByRole('button', { name: 'OK' }).click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
    await this.verifyLoginPage();
  }

  async verifyLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login\.php(?:[?#]|$)/);
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
  }

  async logoutIfAuthenticated(): Promise<void> {
    if (await this.logoutLink.isVisible()) {
      await this.logout();
    }
  }

  async openProtectedDashboard(): Promise<void> {
    const baseUrl = process.env.BASE_URL;
    if (!baseUrl) {
      throw new Error('BASE_URL must be set to the ERP application URL.');
    }

    await this.page.goto(new URL('/dashboard.php', baseUrl).toString());
  }
}
