import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { buildAll, DRAFT_SITEMAP, DRAFTS_DIR, LANGUAGES, pagePath } from '../../scripts/seo/build-pages.js';

const ROOT = join(import.meta.dirname, '..', '..');
const QUESTIONS = JSON.parse(readFileSync(join(ROOT, 'scripts/seo/questions.json'), 'utf8'));
const files = buildAll();
const pages = files.map((file) => ({ file, html: readFileSync(file, 'utf8') }));

test('every listed question comes from the catalogue snapshot', () => {
  for (const copy of LANGUAGES) {
    for (const key of Object.keys(copy.pages)) {
      const html = readFileSync(join(DRAFTS_DIR, `${pagePath(copy, key)}.html`), 'utf8');
      const listed = [...html.matchAll(/<li value="\d+">([^<]*)<\/li>/g)].length;
      assert.equal(listed, QUESTIONS[key].length, `${key}: listed questions`);
      const counted = copy.questionsTitle(QUESTIONS[key].length);
      assert.ok(html.includes(counted), `${key}: heading gives the real count`);
    }
  }
});

test('no price, no other App Store id', () => {
  for (const { file, html } of pages) {
    assert.doesNotMatch(html, /CHF|francs|€|\$\s?\d|par mois|pro Monat|per month/i, file);
    for (const [id] of html.matchAll(/id\d{9,}/g)) assert.equal(id, 'id6740246093', file);
  }
});

test('numbers in the title are the numbers on the page', () => {
  for (const copy of LANGUAGES) {
    for (const [key, page] of Object.entries(copy.pages)) {
      const inTitle = page.title.match(/\d+/)?.[0];
      if (inTitle) assert.equal(Number(inTitle), QUESTIONS[key].length, key);
    }
  }
});

test('every page is in the sitemap and links to /download with its campaign', () => {
  const sitemap = readFileSync(DRAFT_SITEMAP, 'utf8');
  for (const copy of LANGUAGES) {
    for (const [key, page] of Object.entries(copy.pages)) {
      assert.ok(sitemap.includes(`https://whoisthemost.com${pagePath(copy, key)}<`), `${page.slug} in sitemap`);
      const html = readFileSync(join(DRAFTS_DIR, `${pagePath(copy, key)}.html`), 'utf8');
      assert.ok(html.includes(`/download?utm_source=seo&amp;utm_medium=organic&amp;utm_campaign=${key}`) ||
        html.includes(`/download?utm_source=seo&utm_medium=organic&utm_campaign=${key}`), key);
    }
  }
});

test('the FAQ structured data matches the visible FAQ', () => {
  for (const { file, html } of pages) {
    const faq = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
      .map(([, json]) => JSON.parse(json))
      .find((data) => data['@type'] === 'FAQPage');
    for (const entry of faq.mainEntity) assert.ok(html.includes(`<summary>${entry.name.replace(/'/g, '&#39;')}</summary>`), file);
  }
});

// The owner validates the pages before they go live: until then nothing of
// them is served, linked from the footer or listed in the served sitemap.
test('no situation page is served before the owner validates them', () => {
  const served = (path) => readFileSync(join(ROOT, path), 'utf8');
  const sitemap = served('public/sitemap.xml');
  const footers = ['fr', 'de', 'en'].map((lang) => served(`src/locales/${lang}/common.json`));
  assert.equal(existsSync(join(ROOT, 'public/seo/situation.css')), false, 'situation.css is served');
  for (const copy of LANGUAGES) {
    for (const key of Object.keys(copy.pages)) {
      const path = pagePath(copy, key);
      assert.equal(existsSync(join(ROOT, 'public', `${path}.html`)), false, `${path} is served`);
      assert.ok(!sitemap.includes(`https://whoisthemost.com${path}<`), `${path} in public/sitemap.xml`);
      for (const footer of footers) assert.ok(!footer.includes(`"${path}"`), `${path} linked from the footer`);
    }
  }
});
