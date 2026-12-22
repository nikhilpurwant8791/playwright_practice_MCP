import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

const loginScenarios = [
  {
    username: 'Admin',
    password: 'admin123',
    expected: 'Dashboard',
  },
  {
    username: 'fakeuser',
    password: 'fakepass',
    expected: 'Invalid credentials',
  },
  {
    username: 'ESSUser1',
    password: 'ess123',
    expected: 'Invalid credentials',
  },
] as const;

test.describe('OrangeHRM login (data-driven)', () => {
  for (const scenario of loginScenarios) {
    test(`${scenario.username} login shows ${scenario.expected}`, async ({
      page,
    }) => {
      const loginPage = new LoginPage(page);
      const dashboardPage = new DashboardPage(page);

      await loginPage.goto();
      await loginPage.login(scenario.username, scenario.password);

      if (scenario.expected === 'Dashboard') {
        await expect(page).toHaveURL(/\/dashboard\/index$/);
        await expect(dashboardPage.heading).toBeVisible();

        await dashboardPage.logout();

        await expect(page).toHaveURL(/\/auth\/login$/);
        await expect(loginPage.usernameInput).toBeVisible();
      } else {
        await expect(loginPage.invalidCredentialsMessage).toBeVisible();
      }
    });
  }
});
