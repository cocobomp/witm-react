import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, it } from 'node:test';

import { onRequestGet } from '../../functions/j/[[path]].js';

const INVITE_URL = 'https://whoisthemost.com/j/123';
const TITLE = "Une partie de QELP t'attend";
const DESCRIPTION = 'Une question, chacun vote sur son téléphone, le verdict tombe. Rejoins la table.';
const IMAGE = 'https://whoisthemost.com/img/og-invitation.jpg';
const WHATSAPP_MAX_IMAGE_BYTES = 600 * 1024;

/** JPEG start-of-frame markers, the segments that hold the image size. */
const SOF_MARKERS = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);

/** What each selector of the rewriter received, keyed by selector. */
let tags = {};

/** Stands in for the Workers HTMLRewriter and records what each tag gets. */
class RecordingRewriter {
  on(selector, handlers) {
    const tag = { attributes: {}, inner: null, appended: '' };
    handlers.element({
      setAttribute: (name, value) => { tag.attributes[name] = value; },
      setInnerContent: (content) => { tag.inner = content; },
      append: (content) => { tag.appended += content; },
    });
    tags[selector] = tag;
    return this;
  }

  transform(response) {
    return { transformed: response };
  }
}

function assetsServing(response) {
  const requested = [];
  const fetch = async (url) => {
    requested.push(String(url));
    return response;
  };
  return { requested, env: { ASSETS: { fetch } } };
}

const htmlPage = () =>
  new Response('<!doctype html><html><head></head><body></body></html>', {
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });

const announced = (property) => Number(tags.head.appended.match(new RegExp(`${property}" content="(\\d+)"`))?.[1]);

/** Width and height from the first start-of-frame segment of a JPEG. */
function jpegSize(bytes) {
  // Each segment: 0xFF, marker, 2-byte length, then for a frame:
  // precision (1 byte), height (2 bytes), width (2 bytes).
  for (let offset = 2; offset < bytes.length; offset += 2 + bytes.readUInt16BE(offset + 2)) {
    if (SOF_MARKERS.has(bytes[offset + 1])) {
      return { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) };
    }
  }
  throw new Error('no start-of-frame segment');
}

describe('preview card of invite links', () => {
  beforeEach(() => {
    tags = {};
    globalThis.HTMLRewriter = RecordingRewriter;
  });

  afterEach(() => {
    delete globalThis.HTMLRewriter;
  });

  it('asks the assets for / and not /index.html, which Pages redirects', async () => {
    const { env, requested } = assetsServing(htmlPage());
    await onRequestGet({ request: new Request(INVITE_URL), env });
    assert.deepEqual(requested, ['https://whoisthemost.com/']);
  });

  it('passes a redirect, an error or anything but HTML through untouched', async () => {
    const responses = [
      new Response(null, { status: 308, headers: { location: '/' } }),
      new Response('Not found', { status: 404 }),
      new Response('{}', { headers: { 'content-type': 'application/json' } }),
    ];
    for (const response of responses) {
      const { env } = assetsServing(response);
      assert.equal(await onRequestGet({ request: new Request(INVITE_URL), env }), response);
    }
  });

  it('gives the page the French invite card', async () => {
    const { env } = assetsServing(htmlPage());
    const result = await onRequestGet({ request: new Request(INVITE_URL), env });
    assert.ok(result.transformed, 'the page goes through the rewriter');
    assert.equal(tags.html.attributes.lang, 'fr');
    assert.equal(tags.title.inner, TITLE);
    assert.equal(tags['meta[name="description"]'].attributes.content, DESCRIPTION);
    assert.equal(tags['meta[property="og:title"]'].attributes.content, TITLE);
    assert.equal(tags['meta[property="og:description"]'].attributes.content, DESCRIPTION);
    assert.equal(tags['meta[property="og:image"]'].attributes.content, IMAGE);
    assert.match(tags.head.appended, /<meta property="og:locale" content="fr_FR" \/>/);
  });

  it('points at an image of the announced size, light enough for WhatsApp', async () => {
    const { env } = assetsServing(htmlPage());
    await onRequestGet({ request: new Request(INVITE_URL), env });
    const image = readFileSync(new URL(`../../public${new URL(IMAGE).pathname}`, import.meta.url));
    assert.ok(image.length < WHATSAPP_MAX_IMAGE_BYTES, `${image.length} bytes`);
    assert.deepEqual(jpegSize(image), { width: announced('og:image:width'), height: announced('og:image:height') });
  });
});
