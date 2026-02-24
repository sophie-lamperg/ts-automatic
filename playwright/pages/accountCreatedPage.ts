import { Locator, Page, test } from '@playwright/test';
import BasePage from '@pages/basePage';
import { expect } from '@pages/testExtender';
import { accountPageHeadings } from '@interfaces/data.interfaces';

export default class AccountCreatedPage extends BasePage {
  protected readonly accountCreated: {
    heading: (dataQaValue: string) => Locator;
    continueButton: Locator;
  };
  constructor(page: Page) {
    super(page);
    this.accountCreated = {
      heading: (dataQaValue: string) => this.page.locator(`h2[data-qa="${dataQaValue}"]`),
      continueButton: this.page.getByRole('link', { name: 'Continue' })
    };
  }
  /* Actions */
  async clickContinueButton() {
    await test.step('Click continue button', async () => {
      await this.accountCreated.continueButton.click({ noWaitAfter: true });
    });
  }
  /* Verifications */
  async verifyHeading(dataQaValue: string, accountPageHeadings: accountPageHeadings) {
    await test.step(`Verify account created heading`, async () => {
      await expect(this.accountCreated.heading(dataQaValue), `"${accountPageHeadings}" heading is visible`).toBeVisible();
    });
  }
}
