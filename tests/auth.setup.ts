import { test as setup } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { users } from '../src/data/users';

export const AUTH_FILE = 'playwright/.auth/user.json';

/**
 * Runs once before the UI project: logs in through the real UI and saves
 * the session (cookies/local storage) so every UI spec starts authenticated
 * instead of repeating the login flow. Login specs opt out with an empty
 * storageState override.
 */
setup('authenticate as standard user', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await inventoryPage.expectLoaded();

  await page.context().storageState({ path: AUTH_FILE });
});
