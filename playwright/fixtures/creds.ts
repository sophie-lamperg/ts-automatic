import { User } from '@interfaces/data.interfaces';
export type Users = 'static';

export default {
  credentials: {
    static: {
      name: 'Static User',
      email: process.env.STATIC_USER_EMAIL,
      password: process.env.STATIC_USER_PASSWORD
    }
  },
  getUser(userName: Users): User {
    return this.credentials[userName] as User;
  }
};
