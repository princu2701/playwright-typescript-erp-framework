import { env } from '../utils/env';

export const users = {
  standard: { username: env.standardUser, password: env.password },
  locked: { username: env.lockedUser, password: env.password },
  invalid: { username: 'no_such_user', password: 'wrong_password' },
} as const;

export const checkoutInfo = {
  firstName: 'Prince',
  lastName: 'Raj',
  postalCode: '800014',
} as const;
