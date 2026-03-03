import { topMenuItems } from '@fixtures/constants';
import { test } from '@pages/testExtender';
import { fixtures } from '@fixtures/user.fixtures';

test.describe('Login', { tag: ['@depositing'] }, () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goToPageByUrl('/');
    await homePage.verifyHeaderLogo();
    await homePage.clickMenuItem(topMenuItems.loginSignUp);
    await homePage.verifyPageUrl('/login');
  });
  test('Test Case 1: Register User', { tag: ['@smoke'] }, async ({ loginPage, signupPage, accountCreatedPage, homePage }) => {
    const randomUser = fixtures.randomUser();
    await loginPage.verifySignUpHeading();
    await loginPage.submitSignInForm(randomUser);
    await signupPage.checkTitleRadio('gender2');
    await signupPage.fillAccountInformation(randomUser);
    await signupPage.fillAddressInformation(randomUser);
    await accountCreatedPage.verifyHeading('account-created', 'Account Created!');
    await accountCreatedPage.clickContinueButton();
    await loginPage.verifyLoggedInItem(randomUser.name);
    await homePage.clickMenuItem(topMenuItems.deleteAccount);
    await accountCreatedPage.verifyHeading('account-deleted', 'Account Deleted!');
  });
  test(
    'Test Case 2: Login User with correct email and password',
    { tag: ['@smoke'] },
    async ({ loginPage, homePage, signupPage, accountCreatedPage }) => {
      const randomUser = fixtures.randomUser();
      await loginPage.submitSignInForm(randomUser);
      await signupPage.checkTitleRadio('gender2');
      await signupPage.fillAccountInformation(randomUser);
      await signupPage.fillAddressInformation(randomUser);
      await accountCreatedPage.verifyHeading('account-created', 'Account Created!');
      await accountCreatedPage.clickContinueButton();
      await homePage.clickMenuItem(topMenuItems.logout);
      await homePage.clickMenuItem(topMenuItems.loginSignUp);
      await loginPage.verifyLoginHeading();
      await loginPage.login(randomUser);
      await loginPage.verifyLoggedInItem(randomUser.name);
      await homePage.clickMenuItem(topMenuItems.deleteAccount);
      await accountCreatedPage.verifyHeading('account-deleted', 'Account Deleted!');
    }
  );
  test('Test Case 3: Login User with incorrect email and password', { tag: ['@smoke'] }, async ({ loginPage, homePage }) => {
    const randomUser = fixtures.randomUser();
    await homePage.clickMenuItem(topMenuItems.loginSignUp);
    await loginPage.verifyLoginHeading();
    await loginPage.login(randomUser);
    await loginPage.verifyLoginErrorMessage();
  });
  test('Test Case 4: Logout User', { tag: ['@smoke'] }, async ({ loginPage, homePage, signupPage, accountCreatedPage }) => {
    const randomUser = fixtures.randomUser();
    await loginPage.submitSignInForm(randomUser);
    await signupPage.checkTitleRadio('gender2');
    await signupPage.fillAccountInformation(randomUser);
    await signupPage.fillAddressInformation(randomUser);
    await accountCreatedPage.verifyHeading('account-created', 'Account Created!');
    await accountCreatedPage.clickContinueButton();
    await homePage.clickMenuItem(topMenuItems.logout);
    await homePage.clickMenuItem(topMenuItems.loginSignUp);
    await loginPage.verifyLoginHeading();
    await loginPage.login(randomUser);
    await loginPage.verifyLoggedInItem(randomUser.name);
    await homePage.clickMenuItem(topMenuItems.logout);
    await homePage.verifyPageUrl('/login');
  });
  test('Test Case 5: Register User with existing email', { tag: ['@smoke'] }, async ({ loginPage, homePage, signupPage, accountCreatedPage }) => {
    const randomUser = fixtures.randomUser();
    await loginPage.submitSignInForm(randomUser);
    await signupPage.checkTitleRadio('gender2');
    await signupPage.fillAccountInformation(randomUser);
    await signupPage.fillAddressInformation(randomUser);
    await accountCreatedPage.verifyHeading('account-created', 'Account Created!');
    await accountCreatedPage.clickContinueButton();
    await homePage.clickMenuItem(topMenuItems.logout);
    await homePage.clickMenuItem(topMenuItems.loginSignUp);
    await loginPage.submitSignInForm(randomUser);
    await loginPage.verifySignupErrorMessage();
  });
});
