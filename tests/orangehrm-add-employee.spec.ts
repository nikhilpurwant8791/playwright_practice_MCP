import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

test.describe('OrangeHRM PIM', () => {
  test('add employee and verify the employee profile', async ({ page }) => {
    test.setTimeout(60_000);
    const loginPage = new LoginPage(page);
    const pimPage = new PimPage(page);

    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');
    await expect(page).toHaveURL(/\/dashboard\/index$/);

    await pimPage.navigateToPim();
    await expect(page).toHaveURL(/\/pim\/viewEmployeeList$/);

    await pimPage.openAddEmployee();
    await expect(page).toHaveURL(/\/pim\/addEmployee$/);

    const employeeId = `990${Date.now().toString().slice(-6)}`;
    await pimPage.addEmployee('John123', 'Doe456', employeeId);

    await expect(page).toHaveURL(
      /\/pim\/viewPersonalDetails\/empNumber\/\d+$/,
      { timeout: 15_000 },
    );
    await expect(pimPage.personalDetailsHeading).toBeVisible();
    await expect(pimPage.firstNameInput).toHaveValue('John123');
    await expect(pimPage.lastNameInput).toHaveValue('Doe456');
  });
});
