import { utils } from '@helpers/utils';

class Fixtures {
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
