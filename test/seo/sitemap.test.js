import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { blogSlugs, buildSitemap, SITEMAP_PATH } from '../../scripts/seo/build-sitemap.js';

describe('served sitemap', () => {
  it('is the one the script writes: run « npm run sitemap » after adding an article', () => {
    assert.equal(readFileSync(SITEMAP_PATH, 'utf8'), buildSitemap());
  });

  it('lists every article in its three languages', () => {
    const sitemap = buildSitemap();
    const slugs = blogSlugs();
    assert.ok(slugs.length > 0);
    for (const slug of slugs) {
      for (const prefix of ['', '/fr', '/de']) {
        assert.ok(sitemap.includes(`<loc>https://whoisthemost.com${prefix}/blog/${slug}</loc>`), `${prefix}/${slug}`);
      }
    }
  });
});
