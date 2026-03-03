import { expect, Locator, Page } from '@playwright/test';
import BasePage from './basePage';

export class ContactUsPage extends BasePage {
  readonly getInTouchHeading: Locator;
  readonly contactUsForm: {
    nameInput: Locator;
    emailInput: Locator;
    subjectInput: Locator;
    messageInput: Locator;
    fileUploadInput: Locator;
    submitButton: Locator;
    successMessage: Locator;
    homePageButton: Locator;
  };
  constructor(page: Page) {
    super(page);
    this.getInTouchHeading = this.page.getByRole('heading', { name: 'GET IN TOUCH' });
    this.contactUsForm = {
      nameInput: this.page.locator('input[data-qa="name"]'),
      emailInput: this.page.locator('input[data-qa="email"]'),
      subjectInput: this.page.locator('input[data-qa="subject"]'),
      messageInput: this.page.locator('textarea[data-qa="message"]'),
      fileUploadInput: this.page.locator('input[type="file"].form-control'),
      submitButton: this.page.locator('input[data-qa="submit-button"]'),
      successMessage: this.page.locator('.status.alert.alert-success'),
      homePageButton: this.page.locator('#form-section .btn.btn-success')
    };
  }

  /* Actions */
  async submitContactUsForm(form: { name: string; email: string; subject: string; message: string }) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    await this.contactUsForm.nameInput.fill(form.name);
    await this.contactUsForm.emailInput.fill(form.email);
    await this.contactUsForm.subjectInput.fill(form.subject);
    await this.contactUsForm.messageInput.fill(form.message);
    await this.contactUsForm.fileUploadInput.setInputFiles('playwright/fixtures/test-file.txt');
    await new Promise((resolve) => setTimeout(resolve, 1000));
    this.page.on('dialog', async (dialog) => {
      await dialog.accept();
    });

    await this.contactUsForm.submitButton.click();
  }
  async homePageButtonClick() {
    await this.contactUsForm.homePageButton.click();
  }
  /* Verifications */
  async verifySuccessMessage() {
    await expect(this.contactUsForm.successMessage).toHaveText('Success! Your details have been submitted successfully.');
  }
  async verifyGetInTouchHeading() {
    await expect(this.getInTouchHeading).toBeVisible();
    await expect(this.getInTouchHeading).toHaveText('Get In Touch');
  }
  async verifyErrorMessage() {
    await this.contactUsForm.successMessage.waitFor({ state: 'visible' });
    await this.contactUsForm.successMessage.innerText().then((text) => {
      expect(text.trim()).toBe('Please fill out this field.');
    });
  }
}
