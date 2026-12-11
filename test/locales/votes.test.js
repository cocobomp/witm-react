import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const LANGUAGES = ['en', 'fr', 'de'];
const NAMESPACES = ['common', 'home', 'legal', 'blog', 'join'];

/**
 * Secret votes (nobody ever sees who voted for whom) are a Premium setting:
 * in a free game the reveal shows every vote. The site says that everyone
 * votes on their own phone, never that the votes are secret.
 */
const SECRET_VOTE = /secret|geheim|heimlich/i;

function load(language, namespace) {
  const url = new URL(`../../src/locales/${language}/${namespace}.json`, import.meta.url);
  return JSON.parse(readFileSync(url, 'utf8'));
}

function entriesOf(object, prefix = '') {
  return Object.entries(object).flatMap(([key, value]) =>
    typeof value === 'object' ? entriesOf(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]],
  );
}

describe('vote wording in the translations', () => {
  it('never says the votes are secret', () => {
    for (const language of LANGUAGES) {
      for (const namespace of NAMESPACES) {
        for (const [key, text] of entriesOf(load(language, namespace))) {
          assert.doesNotMatch(String(text), SECRET_VOTE, `${language}/${namespace}:${key}`);
        }
      }
    }
  });
});
