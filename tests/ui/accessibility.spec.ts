import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../src/fixtures/test-fixtures';

/**
 * Accessibility gate: axe-core scan on key pages.
 * Fails on critical violations; full results are attached to the report
 * so serious/moderate issues stay visible without blocking the build.
 */
test.describe('Accessibility', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('login page has no critical accessibility violations', async ({ page, loginPage }, testInfo) => {
    await loginPage.goto();
    const results = await new AxeBuilder({ page }).analyze();
    await testInfo.attach('axe-login', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });
    const critical = results.violations.filter((v) => v.impact === 'critical');
    expect(critical).toEqual([]);
  });
});

test.describe('Accessibility (authenticated)', () => {
  test('inventory page has no critical accessibility violations', async ({ page, loggedInInventory }, testInfo) => {
    await loggedInInventory.expectLoaded();
    const results = await new AxeBuilder({ page }).analyze();
    await testInfo.attach('axe-inventory', {
      body: JSON.stringify(results.violations, null, 2),
      contentType: 'application/json',
    });
    const critical = results.violations.filter((v) => v.impact === 'critical');
    expect(critical).toEqual([]);
  });
});
