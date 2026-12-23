import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const LANGUAGES = ['en', 'fr', 'de'];
const NAMESPACES = ['common', 'home', 'legal'];

/** What the site used to promise and the app never had. */
const NOT_IN_THE_APP = [
  /classement mondial|global leaderboard|globale rangliste/i,
  /avance automatiquement|automatically advances|geht automatisch/i,
  /milliers de groupes|thousands of|tausende/i,
  /recommandations d'amis|friend recommendations|freundesempfehlungen/i,
  /automatiquement annulés|automatically cancel|automatisch gekündigt/i,
];

function textsOf(object) {
  return Object.values(object).flatMap((value) => (typeof value === 'object' ? textsOf(value) : [value]));
}

describe('promises of the site', () => {
  it('only describe what the app does', () => {
    for (const language of LANGUAGES) {
      for (const namespace of NAMESPACES) {
        const url = new URL(`../../src/locales/${language}/${namespace}.json`, import.meta.url);
        for (const text of textsOf(JSON.parse(readFileSync(url, 'utf8')))) {
          for (const promise of NOT_IN_THE_APP) assert.doesNotMatch(text, promise, `${language}/${namespace}`);
        }
      }
    }
  });
});
