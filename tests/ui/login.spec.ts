import { test } from '../../src/fixtures/test-fixtures';
import { users } from '../../src/data/users';

test.describe('Login', () => {
  // Login specs must start unauthenticated, ignoring the saved session.
  test.use({ storageState: { cookies: [], origins: [] } });

  test('standard user can log in and sees the product list', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked-out user is rejected with a clear error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.locked.username, users.locked.password);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('invalid credentials are rejected', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectError('Username and password do not match');
  });

  test('empty username shows a validation error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', users.standard.password);
    await loginPage.expectError('Username is required');
  });
});
