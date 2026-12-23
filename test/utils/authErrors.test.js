import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { USERS_COLLECTION } from '../../src/constants/collections.js';
import { authErrorKey } from '../../src/utils/authErrors.js';

const LANGUAGES = ['en', 'fr', 'de'];
const CODES = ['auth/popup-blocked', 'auth/network-request-failed', 'auth/user-mismatch', 'permission-denied', undefined];

describe('account deletion page', () => {
  it('deletes the profile where the app keeps it', () => {
    assert.equal(USERS_COLLECTION, 'USERS');
  });

  it('explains every failure in the visitor\'s language', () => {
    for (const language of LANGUAGES) {
      const url = new URL(`../../src/locales/${language}/legal.json`, import.meta.url);
      const { deleteAccount } = JSON.parse(readFileSync(url, 'utf8'));
      for (const code of CODES) assert.ok(deleteAccount[authErrorKey({ code })], `${language} ${code}`);
    }
  });

  it('says nothing when the visitor closed the window', () => {
    assert.equal(authErrorKey({ code: 'auth/popup-closed-by-user' }), null);
  });
});
