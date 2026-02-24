import { Page } from '@playwright/test';

export default class RoutesPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async waitForGetLogin() {
    return await this.page.waitForResponse((response) => response.url().includes('/login') && response.request().method() === 'GET');
  }
}
