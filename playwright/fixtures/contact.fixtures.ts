import { utils } from '@helpers/utils';

export class ContactFixtures {
  randomContact() {
    return {
      name: utils.uniquify('random contact'),
      email: `random${Date.now()}@${utils.uniquify()}.com`,
      subject: 'Random Subject',
      message: 'This is a random message for testing purposes.'
      //filePath: 'playwright/fixtures/test-file.txt'
    };
  }
}

export const contactFixtures = new ContactFixtures();
