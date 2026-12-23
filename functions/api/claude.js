/**
 * Cloudflare Pages Function for the admin AI tools (Groq): question generation,
 * simulated batches and translation. Served on the site's own origin.
 *
 * Every action except `health` requires `Authorization: Bearer <Firebase ID
 * token>` from a verified admin email; see server/claude-handler.js.
 * Pages secrets: GROQ_API_KEY (required), ADMIN_EMAILS (optional,
 * comma-separated; defaults to src/constants/adminEmails.js).
 */
import { createClaudeHandler } from '../../server/claude-handler.js';
import { runWithFetch } from '../../server/fetch-adapter.js';
import { createFirebaseIdTokenVerifier } from '../../server/firebase-id-token.js';

// Kept across requests so Google's signing keys stay cached.
const verifyIdToken = createFirebaseIdTokenVerifier();

export function onRequest({ request, env }) {
  const handler = createClaudeHandler({ verifyIdToken, fetchFn: (url, init) => fetch(url, init), env });
  return runWithFetch(handler, request);
}
