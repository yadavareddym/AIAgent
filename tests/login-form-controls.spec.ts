import { test, expect } from '@playwright/test';

test.describe('Login form UI and keyboard behavior', () => {
  test.use({ trace: 'retain-on-failure' });

  test.beforeEach(async ({ page, baseURL }) => {
    test.skip(!baseURL, 'Set BASE_URL (or baseURL in config) to run this test.');
    await page.goto('/login.php');
  });

  test('TC_LOGIN_009: username and password fields and login button are visible', async ({ page }) => {
    const username = page.getByLabel('User Name', { exact: true });
    const password = page.getByLabel('Password', { exact: true });
    const login = page.getByRole('button', { name: 'Login', exact: true });

    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(password).toHaveAttribute('type', 'password');

    await expect(login).toBeVisible();
    await expect(login).toBeEnabled();
    await expect(login).toHaveAttribute('type', 'submit');
  });
});