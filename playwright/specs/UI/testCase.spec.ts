import { topMenuItems } from '@fixtures/constants';
import { test } from '@pages/testExtender';

test.describe('Test Case', { tag: ['@testCase'] }, () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goToPageByUrl('/');
    await homePage.verifyHeaderLogo();
    await homePage.clickMenuItem(topMenuItems.testCases);
    await homePage.verifyPageUrl('/test_cases');
  });
  test('Test Case 1: Verify Test Cases Page', { tag: ['@smoke'] }, async ({ testCasesPage }) => {
    await testCasesPage.verifyTestCasesHeading();
  });
});
