import { Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heading;
  readonly userProfile;
  readonly logoutMenuItem;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', {
      name: 'Dashboard',
      exact: true,
    });
    this.userProfile = page.locator('.oxd-userdropdown-tab');
    this.logoutMenuItem = page.getByRole('menuitem', {
      name: 'Logout',
      exact: true,
    });
  }

  async logout() {
    await this.userProfile.click();
    await this.logoutMenuItem.click();
  }
}
