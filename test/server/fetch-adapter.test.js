import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createClaudeHandler } from '../../server/claude-handler.js';
import { runWithFetch } from '../../server/fetch-adapter.js';
import { createFakeFetch } from '../helpers/mock-http.js';

const URL_UNDER_TEST = 'https://whoisthemost.com/api/claude';

function buildHandler(fetchFn = createFakeFetch()) {
  return createClaudeHandler({
    verifyIdToken: async () => ({ sub: 'admin', email: 'admin@example.com', email_verified: true }),
    fetchFn,
    env: { GROQ_API_KEY: 'test-key', ADMIN_EMAILS: 'admin@example.com' },
  });
}

function post(body, headers = {}) {
  return new Request(URL_UNDER_TEST, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body });
}

test('answers the public health check', async () => {
  const response = await runWithFetch(buildHandler(), post('{"action":"health"}'));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('rejects a paid action without a token and never calls Groq', async () => {
  const fetchFn = createFakeFetch();
  const response = await runWithFetch(buildHandler(fetchFn), post('{"action":"generate","category":"x","count":1}'));
  assert.equal(response.status, 401);
  assert.equal(response.headers.get('WWW-Authenticate'), 'Bearer');
  assert.equal(fetchFn.calls.length, 0);
});

test('passes the authorization header and body through to the handler', async () => {
  const questions = [{ fr: 'Qui est le plus…', en: 'Who…', de: 'Wer…' }];
  const fetchFn = createFakeFetch({ json: { choices: [{ message: { content: JSON.stringify(questions) } }] } });
  const response = await runWithFetch(
    buildHandler(fetchFn),
    post('{"action":"generate","category":"soirée","count":1,"language":"fr"}', { Authorization: 'Bearer token' }),
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { questions });
});

test('reports malformed JSON as a 400', async () => {
  const response = await runWithFetch(buildHandler(), post('{oops'));
  assert.equal(response.status, 400);
});

test('refuses other methods and answers preflight without a body', async () => {
  assert.equal((await runWithFetch(buildHandler(), new Request(URL_UNDER_TEST))).status, 405);
  const preflight = await runWithFetch(buildHandler(), new Request(URL_UNDER_TEST, { method: 'OPTIONS' }));
  assert.equal(preflight.status, 204);
  assert.equal(await preflight.text(), '');
});
