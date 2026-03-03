import { topMenuItems } from '@fixtures/constants';
import { test } from '@pages/testExtender';
import { ContactFixtures } from '@fixtures/contact.fixtures';

const fixtures = new ContactFixtures();

test.describe('Contact Us', { tag: ['@contact'] }, () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goToPageByUrl('/');
    await homePage.verifyHeaderLogo();
    await homePage.clickMenuItem(topMenuItems.contactUs);
    await homePage.verifyPageUrl('/contact_us');
  });
  test('Test Case 1: Submit Contact Us form', { tag: ['@smoke'] }, async ({ contactUsPage }) => {
    const randomContact = fixtures.randomContact();
    await contactUsPage.verifyGetInTouchHeading();
    await contactUsPage.submitContactUsForm(randomContact);
    await contactUsPage.verifySuccessMessage();
    await contactUsPage.homePageButtonClick();
    await contactUsPage.verifyPageUrl('/');
  });
});
