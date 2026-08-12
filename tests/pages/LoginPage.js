import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('//input[@id="i0116"]');
    this.passwordInput = page.locator('//input[@id="i0118"]');
    this.signInButton = page.locator('//input[@id="idSIButton9"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username, password) {
    await expect(this.usernameInput).toBeVisible();

    await this.usernameInput.fill(username);
    await this.signInButton.click();

    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    await this.signInButton.click();
    
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(1000);
  }
}
