// Builds the static SEO situation pages into seo-drafts/<lang>/<slug>.html
// from the catalogue snapshot (questions.json) and the copy of each language,
// and their sitemap entries into seo-drafts/sitemap-situations.xml.
//
//   node scripts/seo/build-pages.js
//
// Static HTML, no script, no web font: readable by Google on the first
// request and fast on a phone. The pages wait outside the served public/
// folder until the owner validates them (seo-drafts/README.md).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { de } from './content-de.js';
import { en } from './content-en.js';
import { fr } from './content-fr.js';

const SITE = 'https://whoisthemost.com';
const X_DEFAULT_LANG = 'en';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const DRAFTS_DIR = join(ROOT, 'seo-drafts');
const QUESTIONS = JSON.parse(readFileSync(join(ROOT, 'scripts/seo/questions.json'), 'utf8'));
export const LANGUAGES = [fr, de, en];

const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const pagePath = (copy, key) => `${copy.prefix}/${copy.pages[key].slug}`;
const downloadHref = (key) => `/download?utm_source=seo&utm_medium=organic&utm_campaign=${key}`;

function groupByBlock(questions) {
  const groups = [];
  for (const question of questions) {
    const last = groups.at(-1);
    if (last && last.block === question.block) last.items.push(question);
    else groups.push({ block: question.block, items: [question] });
  }
  return groups;
}

function structuredData(copy, key, url) {
  const page = copy.pages[key];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faq.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: 'QELP : Qui est le plus ?',
      applicationCategory: 'GameApplication',
      operatingSystem: 'iOS, Android',
      inLanguage: ['fr', 'de', 'en'],
      description: copy.pages[key].meta,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      installUrl: `${SITE}/download`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: copy.home.label, item: `${SITE}${copy.home.href}` },
        { '@type': 'ListItem', position: 2, name: page.h1, item: url },
      ],
    },
  ];
}

function questionList(copy, questions) {
  let number = 0;
  return groupByBlock(questions)
    .map(({ block, items }) => {
      const rows = items.map((q) => `<li value="${++number}">${escapeHtml(q[copy.lang])}</li>`).join('\n');
      return `<h3>${escapeHtml(copy.blocks[block])}</h3>\n<ol>\n${rows}\n</ol>`;
    })
    .join('\n');
}

function alternateLinks(key) {
  const links = LANGUAGES.map(
    (other) => `<link rel="alternate" hreflang="${other.lang}" href="${SITE}${pagePath(other, key)}">`,
  );
  const fallback = LANGUAGES.find((other) => other.lang === X_DEFAULT_LANG);
  if (fallback) links.push(`<link rel="alternate" hreflang="x-default" href="${SITE}${pagePath(fallback, key)}">`);
  return links.join('\n');
}

function renderPage(copy, key) {
  const page = copy.pages[key];
  const questions = QUESTIONS[key];
  const url = `${SITE}${pagePath(copy, key)}`;
  const premium = page.mode.isPremium ? '<span class="tag">Premium</span>' : '';
  const related = page.related
    .map((other) => `<li><a href="${pagePath(copy, other)}">${escapeHtml(copy.pages[other].h1)}</a></li>`)
    .join('\n');
  const ld = structuredData(copy, key, url)
    .map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
  return `<!doctype html>
<html lang="${copy.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(page.title)}</title>
<meta name="description" content="${escapeHtml(page.meta)}">
<link rel="canonical" href="${url}">
${alternateLinks(key)}
<meta property="og:type" content="article">
<meta property="og:title" content="${escapeHtml(page.title)}">
<meta property="og:description" content="${escapeHtml(page.meta)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/img/logo.png">
<meta property="og:locale" content="${copy.locale}">
<meta name="theme-color" content="#6366f1">
<link rel="icon" type="image/png" sizes="32x32" href="/img/fav/favicon-32x32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/img/fav/apple-touch-icon.png">
<link rel="stylesheet" href="/seo/situation.css">
${ld}
</head>
<body>
<header class="top"><a href="${copy.home.href}" class="brand">QELP</a></header>
<main>
<nav class="crumbs"><a href="${copy.home.href}">${escapeHtml(copy.home.label)}</a> › <a href="${pagePath(copy, 'pillar')}">${escapeHtml(copy.ideasLabel)}</a></nav>
<h1>${escapeHtml(page.h1)}</h1>
<p class="intro">${escapeHtml(page.intro)}</p>
<a class="cta" href="${downloadHref(key)}">${escapeHtml(copy.download)}</a>
<p class="note">${escapeHtml(copy.storesNote)}</p>
<section>
<h2>${escapeHtml(copy.howToTitle)}</h2>
<ol class="steps">${copy.howTo.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
</section>
<section>
<h2>${escapeHtml(copy.questionsTitle(questions.length))}</h2>
${questionList(copy, questions)}
</section>
<aside class="mode">
<h2>${escapeHtml(page.mode.name)} ${premium}</h2>
<p>${escapeHtml(page.mode.text)}</p>
<a class="cta" href="${downloadHref(key)}">${escapeHtml(copy.download)}</a>
</aside>
<section>
<h2>${escapeHtml(copy.faqTitle)}</h2>
${page.faq.map(({ q, a }) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join('\n')}
</section>
<section>
<h2>${escapeHtml(copy.relatedTitle)}</h2>
<ul class="related">
${related}
</ul>
</section>
</main>
<footer><a href="${copy.home.href}">whoisthemost.com</a></footer>
</body>
</html>
`;
}

export const DRAFT_SITEMAP = join(DRAFTS_DIR, 'sitemap-situations.xml');

function sitemapEntry(copy, key) {
  const alternates = LANGUAGES.map(
    (other) => `    <xhtml:link rel="alternate" hreflang="${other.lang}" href="${SITE}${pagePath(other, key)}" />`,
  );
  const fallback = LANGUAGES.find((other) => other.lang === X_DEFAULT_LANG);
  if (fallback) {
    alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${pagePath(fallback, key)}" />`);
  }
  return [
    '  <url>',
    `    <loc>${SITE}${pagePath(copy, key)}</loc>`,
    ...alternates,
    '    <changefreq>monthly</changefreq>',
    '    <priority>0.7</priority>',
    '  </url>',
  ].join('\n');
}

// A sitemap of its own, ready to merge into public/sitemap.xml on publication.
function writeSitemap() {
  const entries = LANGUAGES.flatMap((copy) => Object.keys(copy.pages).map((key) => sitemapEntry(copy, key)));
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ];
  writeFileSync(DRAFT_SITEMAP, sitemap.join('\n'));
}

export function buildAll() {
  mkdirSync(DRAFTS_DIR, { recursive: true });
  writeSitemap();
  const written = [];
  for (const copy of LANGUAGES) {
    for (const key of Object.keys(copy.pages)) {
      const file = join(DRAFTS_DIR, `${pagePath(copy, key)}.html`);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, renderPage(copy, key));
      written.push(file);
    }
  }
  return written;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const file of buildAll()) console.log(file.replace(`${ROOT}/`, ''));
}
