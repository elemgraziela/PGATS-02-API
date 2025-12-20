import { check } from 'k6';
import faker from 'k6/x/faker';

export function randomUsername() {
  try {
    return faker.internet.userName();
  } catch (e) {
    return `user_${Math.random().toString(36).substring(2, 10)}`;
  }
}

export function randomPassword() {
  try {
    return faker.internet.password(10);
  } catch (e) {
    return `P@ss${Math.random().toString(36).substring(2, 8)}`;
  }
}

export function getBaseUrl() {
  return __ENV.BASE_URL || 'http://localhost:3000';
}

export function ensureStatus(response, expectedStatus) {
  return check(response, {
    [`status is ${expectedStatus}`]: (r) => r && r.status === expectedStatus
  });
}
