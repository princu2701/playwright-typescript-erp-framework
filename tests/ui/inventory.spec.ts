import { test, expect } from '../../src/fixtures/test-fixtures';

test.describe('Inventory', () => {
  test('adding and removing items updates the cart badge', async ({ loggedInInventory }) => {
    await loggedInInventory.addItemToCart('Sauce Labs Backpack');
    await loggedInInventory.expectCartCount(1);
    await loggedInInventory.addItemToCart('Sauce Labs Bike Light');
    await loggedInInventory.expectCartCount(2);
    await loggedInInventory.removeItemFromCart('Sauce Labs Backpack');
    await loggedInInventory.expectCartCount(1);
  });

  test('sorting by price low-to-high orders prices ascending', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('lohi');
    const prices = await loggedInInventory.itemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('sorting by price high-to-low orders prices descending', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('hilo');
    const prices = await loggedInInventory.itemPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });
});
