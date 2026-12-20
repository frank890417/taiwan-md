import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/index.js';

const get = (accept) =>
  worker.fetch(
    new Request('https://mcp.example/', {
      headers: accept ? { Accept: accept } : {},
    }),
  );

test('GET asking for an SSE stream gets 405, so MCP clients stop reconnecting', async () => {
  for (const accept of [
    'text/event-stream',
    'application/json, text/event-stream',
  ]) {
    const res = await get(accept);
    assert.equal(res.status, 405);
    assert.match(res.headers.get('Allow'), /POST/);
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');
  }
});

test('GET from a browser still gets the info page', async () => {
  for (const accept of [undefined, '*/*', 'text/html,*/*;q=0.8']) {
    const res = await get(accept);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('Content-Type'), /text\/html/);
  }
});
