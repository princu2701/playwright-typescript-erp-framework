import { test, expect } from '../../src/fixtures/test-fixtures';
import { checkoutInfo } from '../../src/data/users';

test.describe('Checkout', () => {
  test('end-to-end purchase: totals are consistent and order completes', async ({
    loggedInInventory,
    cartPage,
    checkoutPage,
  }) => {
    await loggedInInventory.addItemToCart('Sauce Labs Backpack');
    await loggedInInventory.addItemToCart('Sauce Labs Fleece Jacket');
    await loggedInInventory.openCart();

    await cartPage.expectLoaded();
    await cartPage.expectItemPresent('Sauce Labs Backpack');
    await cartPage.expectItemPresent('Sauce Labs Fleece Jacket');
    await cartPage.proceedToCheckout();

    await checkoutPage.fillInfo(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);
    const { subtotal } = await checkoutPage.expectTotalsConsistent();
    // Backpack $29.99 + Fleece Jacket $49.99
    expect(subtotal).toBeCloseTo(79.98, 2);

    await checkoutPage.finish();
  });

  test('checkout without first name shows a validation error', async ({
    loggedInInventory,
    cartPage,
    checkoutPage,
  }) => {
    await loggedInInventory.addItemToCart('Sauce Labs Onesie');
    await loggedInInventory.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInfo('', checkoutInfo.lastName, checkoutInfo.postalCode);
    await expect(checkoutPage.errorBanner).toContainText('First Name is required');
  });
});
