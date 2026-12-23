/**
 * Runs a handler written for the Vercel Node.js helpers (req.headers/body,
 * res.status/json/setHeader/end) on a Fetch API Request and returns a Response,
 * so the same handler serves Cloudflare Pages Functions.
 */
function createResponseRecorder() {
  const headers = new Headers();
  let status = 200;
  let body = null;
  return {
    setHeader(name, value) {
      headers.set(name, value);
      return this;
    },
    status(code) {
      status = code;
      return this;
    },
    json(payload) {
      headers.set('Content-Type', 'application/json; charset=utf-8');
      body = JSON.stringify(payload);
      return this;
    },
    end() {
      return this;
    },
    toResponse: () => new Response(body, { status, headers }),
  };
}

async function readBody(request) {
  try {
    const text = await request.text();
    return { value: text === '' ? undefined : JSON.parse(text) };
  } catch (error) {
    return { error };
  }
}

export async function runWithFetch(handler, request) {
  const parsed = await readBody(request);
  const req = {
    method: request.method,
    headers: Object.fromEntries(request.headers),
    // Like Vercel, a malformed JSON body only throws once the handler reads it.
    get body() {
      if (parsed.error) {
        throw parsed.error;
      }
      return parsed.value;
    },
  };
  const res = createResponseRecorder();
  await handler(req, res);
  return res.toResponse();
}
