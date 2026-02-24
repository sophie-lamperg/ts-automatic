import { expect, Locator, Page, test } from '@playwright/test';

// Internal imports
import BasePage from '@pages/basePage';

export default class HomePage extends BasePage {
  protected readonly activeImageInCarousel: Locator;

  constructor(page: Page) {
    super(page);
    this.activeImageInCarousel = this.page.locator('.#slider-carousel .carousel-inner .item.active');
  }

  /* Actions */

  async verifyActiveImage() {
    await test.step(`Verify active image in carousel`, async () => {
      //TODO: Is not implemented yet
      await expect(this.activeImageInCarousel).toBeVisible();
    });
  }
  async verifyHeaderLogo() {
    await this.verifyVisualElement(this.generalElements.headerLogo, 'Verify logo');
  }

  /* Verifications */
}
