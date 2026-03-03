import * as path from 'path';
import { constants, promises } from 'fs';

import { Locator, Page, test } from '@playwright/test';

import { expect } from '@pages/testExtender';
import { menuItems } from '@interfaces/data.interfaces';

import RoutesPage from './routes';

export default class BasePage {
  protected readonly page: Page;

  routes: RoutesPage;

  protected readonly generalElements: {
    images: Locator;
    topMenuItems: Locator;
    headerLogo: Locator;
  };

  protected readonly cookies: {
    consentButton: Locator;
  };

  constructor(page: Page) {
    this.page = page;
    this.routes = new RoutesPage(page);

    this.generalElements = {
      images: this.page.locator('img'),
      topMenuItems: this.page.locator('.navbar-nav a'),
      headerLogo: this.page.locator('#header div.logo img')
    };

    this.cookies = {
      consentButton: this.page.locator('button[aria-label="Consent"]')
    };
  }

  downloadsDirectory = path.join(process.cwd(), 'playwright', 'downloads');

  /* Actions */

  async goToPageByUrl(url: string) {
    await test.step(`Navigate to the "${url}" url`, async () => {
      await this.blockExternalResources();
      await this.page.goto(url);

      if (await this.cookies.consentButton.isVisible()) {
        await this.cookies.consentButton.click();
      }

      await this.page.waitForLoadState();
    });
  }

  async blockExternalResources(): Promise<void> {
    await this.page.route('**/*', async (route) => {
      const url = route.request().url();
      if (url.includes('ads')) {
        await route.abort();
      } else {
        await route.continue();
      }
    });
  }

  async getTextContent(selector: Locator) {
    return selector.first().textContent();
  }

  async verifyDirectoryExists(directoryPath: string = this.downloadsDirectory): Promise<void> {
    try {
      await promises.access(directoryPath, constants.F_OK);
    } catch (error) {
      console.log(error);
      await promises.mkdir(directoryPath, { recursive: true });
    }
  }

  async clickMenuItem(menuItem: menuItems) {
    await test.step(`Click on the "${menuItem}" top menuitem`, async () => {
      await this.generalElements.topMenuItems.filter({ hasText: menuItem }).click({ noWaitAfter: true });
    });
  }

  /* Verifications */

  async verifyPageUrl(url: string) {
    await test.step(`Verify current url is ${url}`, async () => {
      const urlPart = new RegExp(`.*${url}`);
      await expect(this.page, `Verify "${url}" page url is displayed`).toHaveURL(urlPart);
    });
  }

  async verifyImagesAreNotBroken() {
    await test.step(`Make sure we do not have broken images on the page`, async () => {
      await this.page.waitForLoadState('domcontentloaded');
      const images = await this.generalElements.images.all();

      for (const img of images) {
        const imgAlt = await img.getAttribute('alt');
        await test.step(`Make sure "${imgAlt}" image is not broken`, async () => {
          const src = (await img.getAttribute('src')) as string;
          expect.soft(src.length, `Verify "${src}" src is not empty for image with "${imgAlt}" alt`).toBeGreaterThan(1);
          if (src.length > 1) {
            const urlToHit = src.startsWith('http') ? src : process.env.baseURL + src;
            const resp = await this.page.request.get(urlToHit);
            expect.soft(resp.status(), { message: `Verify image with "${urlToHit}" src and "${imgAlt}" alt could be opened` }).toBe(200);
          }
        });
      }
    });
  }

  async verifyVisualElement(locator: Locator, snapshotName: string) {
    await test.step(`Verify header logo is displayed`, async () => {
      await this.page.waitForLoadState('domcontentloaded');
      const screenshot = await locator.screenshot();
      expect(screenshot).toMatchSnapshot(`${snapshotName}-${test.info().project.name}-${process.platform}.png`);
    });
  }

  async verifyMenuItem(menuItem: menuItems) {
    await test.step(`Verify "${menuItem}" top menuitem is displayed`, async () => {
      await expect(this.generalElements.topMenuItems.filter({ hasText: menuItem }), `Verify that "${menuItem}" is visible`).toBeVisible();
    });
  }
  async verifyLoggedInItem(userName: string) {
    await test.step(`Verify "Logged in as ${userName}" top menuitem is displayed`, async () => {
      await expect(
        this.generalElements.topMenuItems.filter({ hasText: ' Logged in as' }),
        `Verify that "Logged in as ${userName}" is visible`
      ).toBeVisible();
    });
  }
}
