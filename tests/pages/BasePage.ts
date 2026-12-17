import { expect, Locator, Page } from '@playwright/test';
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected async checkAriaSnapshot(locator: Locator, ariaName: string) {
    await expect(locator).toMatchAriaSnapshot({ name: ariaName });
  }
  async closeCookieAlert() {
    const cookieBanner = this.page.locator('[class*="cookie-snackbar-module"]');

    try {
      await cookieBanner.waitFor({ state: 'attached', timeout: 5000 });

      await cookieBanner.evaluate((el) => el.remove());
    } catch (e) {
      // Если баннера нет - просто идем дальше
    }
  }
  protected async checkLayoutByScreenshot(locator: Locator, screenshotName: string) {
    await expect(locator).toHaveScreenshot(screenshotName, {
      maxDiffPixelRatio: 0.02,
      timeout: 15000,
    });
  }

  protected async hideElement(selector: string) {
    await this.page.evaluate((selector) => {
      const header = document.querySelector(selector);
      if (header) {
        (header as HTMLElement).style.display = 'none';
      }
    }, selector);
  }
}
