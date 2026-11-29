import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { fetchJson, fetchWithTimeout, HttpError } from './http.ts';

const originalFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = originalFetch;
});

test('fetchJson liefert das geparste JSON', async () => {
  globalThis.fetch = (async () => new Response(JSON.stringify({ ok: 1 }), { status: 200 })) as typeof fetch;
  assert.deepEqual(await fetchJson<{ ok: number }>('https://example.test'), { ok: 1 });
});

test('fetchJson wirft HttpError mit Status bei Fehlerantwort', async () => {
  globalThis.fetch = (async () => new Response('nope', { status: 503 })) as typeof fetch;
  await assert.rejects(fetchJson('https://example.test'), (e: unknown) => {
    assert.ok(e instanceof HttpError);
    assert.equal(e.status, 503);
    assert.equal(e.message, 'Serverfehler (503)');
    return true;
  });
});

test('fetchWithTimeout meldet Zeitüberschreitung', async () => {
  globalThis.fetch = ((_url: string, init?: RequestInit) =>
    new Promise((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => reject(new Error('aborted')));
    })) as typeof fetch;
  await assert.rejects(fetchWithTimeout('https://example.test', {}, 20), /Zeitüberschreitung/);
});

test('fetchWithTimeout reicht andere Fehler unverändert weiter', async () => {
  globalThis.fetch = (async () => {
    throw new Error('Network request failed');
  }) as typeof fetch;
  await assert.rejects(fetchWithTimeout('https://example.test'), /Network request failed/);
});
