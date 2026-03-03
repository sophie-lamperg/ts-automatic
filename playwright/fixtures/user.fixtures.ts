import { utils } from '@helpers/utils';

class Fixtures {
  randomContact() {
    throw new Error("Method not implemented.");
  }
  /* API Payload */
  /* UI Data */
  randomUser() {
    return {
      name: utils.uniquify('random user'),
      email: `random${Date.now()}@${utils.uniquify()}.com`,
      password: 'random123'
    };
  }
}

export const fixtures = new Fixtures();
