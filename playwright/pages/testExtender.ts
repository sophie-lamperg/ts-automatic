import { test as base } from '@playwright/test';

// Internal imports
import APIClient from '@helpers/api/apiClient';
import HomePage from '@pages/homePage';
import LoginPage from '@pages/loginPage';
import RoutesPage from '@pages/routes';
import SignupPage from '@pages/signupPage';
import AccountCreatedPage from '@pages/accountCreatedPage';

type Pages = {
  api: APIClient;
  homePage: HomePage;
  loginPage: LoginPage;
  routes: RoutesPage;
  signupPage: SignupPage;
  accountCreatedPage: AccountCreatedPage;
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
  }
});

export { expect } from '@playwright/test';
