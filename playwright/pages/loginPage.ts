import { Locator, Page, test } from '@playwright/test';

import { User } from '@interfaces/data.interfaces';
import BasePage from '@pages/basePage';
import { expect } from '@pages/testExtender';

export default class LoginPage extends BasePage {
  protected readonly loginToYourAccount: {
    emailInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;
    loginHeading: Locator;
    errorMessage: Locator;
  };
  protected readonly newUserSignUp: {
    nameInput: Locator;
    emailInput: Locator;
    signupButton: Locator;
    signupHeading: Locator;
    errorMessage: Locator;
  };
  constructor(page: Page) {
    super(page);

    this.loginToYourAccount = {
      emailInput: this.page.locator('input[data-qa="login-email"]'),
      passwordInput: this.page.locator('input[data-qa="login-password"]'),
      loginButton: this.page.locator('button[data-qa="login-button"]'),
      loginHeading: this.page.locator('.login-form h2'),
      errorMessage: this.page.locator('.login-form p')
    };
    this.newUserSignUp = {
      nameInput: this.page.locator('input[data-qa="signup-name"]'),
      emailInput: this.page.locator('input[data-qa="signup-email"]'),
      signupButton: this.page.locator('button[data-qa="signup-button"]'),
      signupHeading: this.page.locator('.signup-form h2'),
      errorMessage: this.page.locator('.signup-form p')
    };
  }

  /* Actions */

  async login(user: User) {
    await test.step(`Login as a user`, async () => {
      await this.submitLoginForm(user);
    });
  }

  async submitLoginForm(form: { email: string; password: string }) {
    await test.step(`Submit login form with "${form.email}" email and "${form.password}" password`, async () => {
      await this.loginToYourAccount.emailInput.fill(form.email);
      await this.loginToYourAccount.passwordInput.fill(form.password);
      await this.loginToYourAccount.loginButton.click();
    });
  }
  async submitSignInForm(user: User) {
    await test.step(`Submit signup form with "${user.name}" email and "${user.name}" name`, async () => {
      await this.newUserSignUp.nameInput.fill(user.name);
      await this.newUserSignUp.emailInput.fill(user.email);
      await this.newUserSignUp.signupButton.click();
    });
  }
  /* Verifications */

  async verifyLoginForm() {
    await test.step(`Verify login form elements`, async () => {
      await expect.soft(this.loginToYourAccount.emailInput, '"email" input is visible').toBeVisible();
      await expect.soft(this.loginToYourAccount.passwordInput, '"password" input is visible').toBeVisible();
      await expect.soft(this.loginToYourAccount.loginButton, '"Sign In" button is visible').toBeVisible();

      expect(test.info().errors, `Some login form elements are not present.`).toHaveLength(0);
    });
  }
  async verifySignUpHeading() {
    await test.step(`Verify new user signup heading`, async () => {
      await expect.soft(this.newUserSignUp.signupHeading, '"New User Signup!" heading is visible').toBeVisible();
    });
  }
  async verifyLoginHeading() {
    await test.step(`Verify user login heading`, async () => {
      await expect.soft(this.loginToYourAccount.loginHeading, '"New User Signup!" heading is visible').toBeVisible();
    });
  }
  async verifyLoginErrorMessage() {
    await test.step(`Verify error message`, async () => {
      await expect
        .soft(this.loginToYourAccount.errorMessage, '"Your email or password is incorrect!" error is visible')
        .toHaveText('Your email or password is incorrect!');
    });
  }
  async verifySignupErrorMessage() {
    await test.step(`Verify error message`, async () => {
      await expect
        .soft(this.newUserSignUp.errorMessage, '"Email Address already exist!" error is visible')
        .toHaveText('Email Address already exist!');
    });
  }
}
