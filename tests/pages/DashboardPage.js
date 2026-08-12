import { expect } from '@playwright/test';

export class DashboardPage {
  constructor(page) {
    this.page = page;
    this.amsContent = page.locator('[class*="sp-"], div[data-testid]');
  }

  async waitForLoad() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(2000);
  }

  async goto() {
    await this.page.goto('/');
    await this.waitForLoad();
  }
}
