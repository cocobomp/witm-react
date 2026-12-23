/**
 * Writes public/sitemap.xml: every page of the site in its three languages,
 * and every blog article found in src/content/blog.
 *
 *   npm run sitemap
 */
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(import.meta.dirname, '..', '..');
const BLOG_DIR = join(ROOT, 'src/content/blog');
const SITE = 'https://whoisthemost.com';

export const SITEMAP_PATH = join(ROOT, 'public/sitemap.xml');

const PREFIXES = { en: '', fr: '/fr', de: '/de' };

const PAGES = [
  { path: '', priority: '1.0' },
  { path: '/blog', priority: '0.8' },
  { path: '/privacy-policy', priority: '0.3' },
  { path: '/terms', priority: '0.3' },
  { path: '/delete-account', priority: '0.2' },
];

/** The articles' slugs, newest first; a translation shares its slug. */
export function blogSlugs() {
  return readdirSync(BLOG_DIR)
    .filter((name) => name.endsWith('.md') && !/-(fr|de)\.md$/.test(name))
    .map((name) => name.replace(/\.md$/, ''))
    .sort()
    .reverse();
}

function urlOf(lang, path) {
  return `${SITE}${PREFIXES[lang]}${path}` === SITE ? `${SITE}/` : `${SITE}${PREFIXES[lang]}${path}`;
}

function entries({ path, priority, lastmod }) {
  const alternates = [
    ...Object.keys(PREFIXES).map((lang) => [lang, urlOf(lang, path)]),
    ['x-default', urlOf('en', path)],
  ].map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}" />`);

  return Object.keys(PREFIXES).map((lang) => [
    '  <url>',
    `    <loc>${urlOf(lang, path)}</loc>`,
    ...alternates,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n'));
}

export function buildSitemap() {
  const articles = blogSlugs().map((slug) => ({
    path: `/blog/${slug}`,
    priority: '0.7',
    lastmod: slug.slice(0, 'YYYY-MM-DD'.length),
  }));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...PAGES.flatMap(entries),
    // A static page, in French only.
    `  <url>\n    <loc>${SITE}/download</loc>\n    <priority>0.9</priority>\n  </url>`,
    ...articles.flatMap(entries),
    '</urlset>',
    '',
  ].join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(SITEMAP_PATH, buildSitemap());
  console.log(`${SITEMAP_PATH} written`);
}
