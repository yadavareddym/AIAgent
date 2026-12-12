import { test, expect } from '@playwright/test';

test.describe('ERP Login Test Suite', () => {

  test('Verify ERP Login with valid credentials', async ({ page }) => {

    // Open application
    await page.goto('http://webapp.qedgetech.com/');

    // Enter username
    await page.locator('#username').fill('admin');

    // Enter password
    await page.locator('#password').fill('master');

    // Click login button
    await page.locator('#btnsubmit').click();

    // Verify successful login
    await expect(page.locator('#mi_a_stock_items')).toBeVisible();

  });

});