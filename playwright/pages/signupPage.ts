import { Locator, Page, test } from '@playwright/test';

import { User } from '@interfaces/data.interfaces';
import BasePage from '@pages/basePage';

export default class SignupPage extends BasePage {
  protected readonly accountInformation: {
    title: (gender: string) => Locator;
    nameInput: Locator;
    passwordInput: Locator;
    dateOfBirth: (date: 'days' | 'months' | 'years') => Locator;
    checkbox: (checkboxName: string) => Locator;
  };
  protected readonly addressInformation: {
    firstNameInput: Locator;
    lastNameInput: Locator;
    companyInput: Locator;
    mainAddressInput: Locator;
    secondaryAddressInput: Locator;
    country: Locator;
    state: Locator;
    city: Locator;
    zipcode: Locator;
    mobileNumber: Locator;
    createAccountButton: Locator;
  };

  constructor(page: Page) {
    super(page);

    this.accountInformation = {
      title: (gender: string) => this.page.locator(`.clearfix div[id="uniform-id_${gender}"]`),
      nameInput: this.page.locator('input[data-qa="name"]'),
      passwordInput: this.page.locator('input[data-qa="password"]'),
      dateOfBirth: (date: 'days' | 'months' | 'years') => this.page.locator(`select[data-qa="${date}"]`),
      checkbox: (checkboxName: string) => this.page.getByRole('checkbox', { name: checkboxName })
    };
    this.addressInformation = {
      firstNameInput: this.page.locator('input[data-qa="first_name"]'),
      lastNameInput: this.page.locator('input[data-qa="last_name"]'),
      companyInput: this.page.locator('input[data-qa="company"]'),
      mainAddressInput: this.page.locator('input[data-qa="address"]'),
      secondaryAddressInput: this.page.locator('input[data-qa="address2"]'),
      country: this.page.locator('select[data-qa="country"]'),
      state: this.page.locator('input[data-qa="state"]'),
      city: this.page.locator('input[data-qa="city"]'),
      zipcode: this.page.locator('input[data-qa="zipcode"]'),
      mobileNumber: this.page.locator('input[data-qa="mobile_number"]'),
      createAccountButton: this.page.locator('button[data-qa="create-account"]')
    };
  }

  /* Actions */
  async checkTitleRadio(gender: string) {
    await test.step(`Check radio button ${gender}`, async () => {
      await this.accountInformation.title(gender).click();
    });
  }

  async fillAccountInformation(user: User) {
    await test.step('Fill account information', async () => {
      await this.accountInformation.nameInput.fill(user.name);
      await this.accountInformation.passwordInput.fill(user.password);
      await this.accountInformation.dateOfBirth('days').selectOption('10');
      await this.accountInformation.dateOfBirth('months').selectOption('October');
      await this.accountInformation.dateOfBirth('years').selectOption('1995');
      await this.accountInformation.checkbox('Sign up for our newsletter!').check();
      await this.accountInformation.checkbox('Receive special offers from our partners!').check();
    });
  }
  async fillAddressInformation(user: User) {
    await test.step('Fill address information', async () => {
      await this.addressInformation.firstNameInput.fill(user.name);
      await this.addressInformation.lastNameInput.fill('TestLastname');
      await this.addressInformation.companyInput.fill('Automation exercise');
      await this.addressInformation.mainAddressInput.fill('Longway str. 5');
      await this.addressInformation.secondaryAddressInput.fill('369 Box, 10 App.');
      await this.addressInformation.country.selectOption('Israel');
      await this.addressInformation.state.fill('Center');
      await this.addressInformation.city.fill('Tel Aviv');
      await this.addressInformation.zipcode.fill('6789141');
      await this.addressInformation.mobileNumber.fill('1234567890');
      await this.addressInformation.createAccountButton.click();
    });
  }

  /* Verifications */
}
