import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { buildAll, LANGUAGES } from '../../scripts/seo/build-pages.js';

const ROOT = join(import.meta.dirname, '..', '..');
const QUESTIONS = JSON.parse(readFileSync(join(ROOT, 'scripts/seo/questions.json'), 'utf8'));
const files = buildAll();
const pages = files.map((file) => ({ file, html: readFileSync(file, 'utf8') }));

test('every listed question comes from the catalogue snapshot', () => {
  for (const copy of LANGUAGES) {
    for (const key of Object.keys(copy.pages)) {
      const html = readFileSync(join(ROOT, 'public', copy.lang, `${copy.pages[key].slug}.html`), 'utf8');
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
  const sitemap = readFileSync(join(ROOT, 'public/sitemap.xml'), 'utf8');
  for (const copy of LANGUAGES) {
    for (const [key, page] of Object.entries(copy.pages)) {
      assert.ok(sitemap.includes(`https://whoisthemost.com/${copy.lang}/${page.slug}<`), `${page.slug} in sitemap`);
      const html = readFileSync(join(ROOT, 'public', copy.lang, `${page.slug}.html`), 'utf8');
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
