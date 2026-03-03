import { expect, Locator, Page } from '@playwright/test';
import BasePage from './basePage';

export class TestCasesPage extends BasePage {
  readonly testCasesHeading: Locator;
  constructor(page: Page) {
    super(page);
    this.testCasesHeading = this.page.getByRole('heading', { name: 'Test Cases', level: 2 });
  }

  /* Verifications */
  async verifyTestCasesHeading() {
    await expect(this.testCasesHeading).toBeVisible();
    await expect(this.testCasesHeading).toHaveText('Test Cases');
  }
}
