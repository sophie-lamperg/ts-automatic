import { test as base } from '@playwright/test';

// Internal imports
import APIClient from '@helpers/api/apiClient';
import HomePage from '@pages/homePage';
import LoginPage from '@pages/loginPage';
import RoutesPage from '@pages/routes';
import SignupPage from '@pages/signupPage';
import AccountCreatedPage from '@pages/accountCreatedPage';
import { ContactUsPage } from './contactUsPage';
import { TestCasesPage } from './testCasePage';

type Pages = {
  api: APIClient;
  homePage: HomePage;
  loginPage: LoginPage;
  routes: RoutesPage;
  signupPage: SignupPage;
  accountCreatedPage: AccountCreatedPage;
  contactUsPage: ContactUsPage;
  testCasesPage: TestCasesPage;
};

export const test = base.extend<Pages>({
  api: async ({ page }, use) => {
    await use(new APIClient(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  routes: async ({ page }, use) => {
    await use(new RoutesPage(page));
  },
  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  accountCreatedPage: async ({ page }, use) => {
    await use(new AccountCreatedPage(page));
  },
  contactUsPage: async ({ page }, use) => {
    await use(new ContactUsPage(page));
  },
  testCasesPage: async ({ page }, use) => {
    await use(new TestCasesPage(page));
  }
});

export { expect } from '@playwright/test';
