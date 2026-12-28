import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.title).toHaveText('Your Cart');
  }

  async expectItemPresent(itemName: string): Promise<void> {
    await expect(this.items.filter({ hasText: itemName })).toHaveCount(1);
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
