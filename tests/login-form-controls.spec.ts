import { test, expect } from '@playwright/test';

test.describe('Login form UI and keyboard behavior', () => {
  test.use({ trace: 'off' });

  test('Verify username and password labels, names and visibility', async ({ page }) => {
    const baseUrl = process.env.BASE_URL;
    test.skip(!baseUrl, 'Set BASE_URL to the ERP login URL to run this test.');
    if (!baseUrl) return;

    // 1. Open the live login page for TC_LOGIN_009 and inspect its actual controls.
    await page.goto(new URL('/login.php', baseUrl).toString());

    const username = page.getByRole('textbox', { name: 'User Name' });
    const password = page.getByRole('textbox', { name: 'Password' });
    const login = page.getByRole('button', { name: 'Login' });

    // 2. Verify the User Name textbox is visible and has the accessible name observed in the live page.
    await expect(username).toBeVisible();

    // 3. Verify the Password textbox is visible and has the accessible name observed in the live page.
    await expect(password).toBeVisible();

    // 4. Verify Login is a visible enabled submit button.
    await expect(login).toBeVisible();
    await expect(login).toBeEnabled();
    await expect(login).toHaveAttribute('type', 'submit');
  });
});
