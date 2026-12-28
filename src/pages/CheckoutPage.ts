import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly errorBanner: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly completeHeader: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.errorBanner = page.getByTestId('error');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  private async amount(label: Locator): Promise<number> {
    const text = await label.textContent();
    const match = text?.match(/\$([\d.]+)/);
    if (!match) throw new Error(`Could not parse amount from: ${text}`);
    return Number(match[1]);
  }

  /** Verifies subtotal + tax = total, the core money-math invariant. */
  async expectTotalsConsistent(): Promise<{ subtotal: number; tax: number; total: number }> {
    const subtotal = await this.amount(this.subtotalLabel);
    const tax = await this.amount(this.taxLabel);
    const total = await this.amount(this.totalLabel);
    expect(Math.round((subtotal + tax) * 100)).toBe(Math.round(total * 100));
    return { subtotal, tax, total };
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }
}
