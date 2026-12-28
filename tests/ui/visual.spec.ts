import { test, expect } from '../../src/fixtures/test-fixtures';

/**
 * Visual regression: full-page screenshots compared against baselines.
 * Baselines live next to this spec (*-snapshots/). In CI, missing baselines
 * are generated on first run (updateSnapshots: 'missing' in config) and
 * uploaded with the report; commit them to lock the baseline.
 */
test.describe('Visual regression', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('login page matches visual baseline', async ({ page, loginPage }) => {
    await loginPage.goto();
    await expect(page).toHaveScreenshot('login.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.02,
    });
  });
});

test.describe('Visual regression (authenticated)', () => {
  test('inventory page matches visual baseline', async ({ page, loggedInInventory }) => {
    await loggedInInventory.expectLoaded();
    await expect(page).toHaveScreenshot('inventory.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.02,
    });
  });
});
