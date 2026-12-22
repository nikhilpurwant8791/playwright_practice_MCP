import { Page } from '@playwright/test';

export class PimPage {
  readonly page: Page;
  readonly pimLink;
  readonly addEmployeeButton;
  readonly firstNameInput;
  readonly lastNameInput;
  readonly employeeIdInput;
  readonly saveButton;
  readonly personalDetailsHeading;

  constructor(page: Page) {
    this.page = page;
    this.pimLink = page.getByRole('link', { name: 'PIM', exact: true });
    this.addEmployeeButton = page.getByRole('button', {
      name: 'Add',
    });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.employeeIdInput = page
      .locator('.oxd-grid-item')
      .filter({ hasText: 'Employee Id' })
      .getByRole('textbox');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    this.personalDetailsHeading = page.getByRole('heading', {
      name: 'Personal Details',
      exact: true,
    });
  }

  async navigateToPim() {
    await this.pimLink.click();
  }

  async openAddEmployee() {
    await this.addEmployeeButton.click();
  }

  async addEmployee(
    firstName: string,
    lastName: string,
    employeeId: string,
  ) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.employeeIdInput.fill(employeeId);
    await this.saveButton.click();
  }
}
