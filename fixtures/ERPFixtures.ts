import { test as base, expect } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';

interface ERPFixtures {
  adminLoginPage: AdminLoginPage;
}

export const test = base.extend<ERPFixtures>({
  adminLoginPage: async ({ page }, use) => {
    await use(new AdminLoginPage(page));
  },
});

export { expect };
