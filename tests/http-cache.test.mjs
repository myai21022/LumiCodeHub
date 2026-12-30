import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  avgLatency,
  createHttpClient,
  deriveStatus,
  fileExists,
  isBotChallengeHtml,
  readJsonSafe,
} from '../scripts/lib/http-cache.mjs';

const tempDirs = [];

async function makeTempDir() {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'lumicodehub-http-cache-'));
  tempDirs.push(dir);
  return dir;
}

function makeResponse(body, { status = 200, headers = {} } = {}) {
  const headerMap = new Map(
    Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])
  );
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: {
      get(name) {
        return headerMap.get(name.toLowerCase()) ?? null;
      },
    },
    async text() {
      return typeof body === 'string' ? body : JSON.stringify(body);
    },
  };
}

afterEach(async () => {
  await Promise.all(
    tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true }))
  );
});

describe('http-cache helpers', () => {
  it('computes rounded average latency and derives source status', () => {
    expect(avgLatency([])).toBeNull();
    expect(avgLatency([120, 180, 151])).toBe(150);

    expect(deriveStatus(0, 0)).toBe('unavailable');
    expect(deriveStatus(0, 3)).toBe('unavailable');
    expect(deriveStatus(2, 3)).toBe('partial');
    expect(deriveStatus(3, 3)).toBe('ok');
  });

  it('detects common anti-bot / CAPTCHA challenge HTML without false positives', () => {
    expect(isBotChallengeHtml('<title>Just a moment...</title>')).toBe(true);
    expect(isBotChallengeHtml('<div class="cf-turnstile"></div>')).toBe(true);
    expect(isBotChallengeHtml('<div class="g-recaptcha"></div>')).toBe(true);
    expect(isBotChallengeHtml('<p>Please verify you are human</p>')).toBe(true);
    expect(isBotChallengeHtml('<html><body><h1>Wuthering Waves Codes</h1></body></html>')).toBe(false);
    expect(isBotChallengeHtml('')).toBe(false);
    expect(isBotChallengeHtml(null)).toBe(false);
  });

  it('reads JSON safely and checks file existence', async () => {
    const dir = await makeTempDir();
    const jsonPath = path.join(dir, 'sample.json');
    const badPath = path.join(dir, 'bad.json');
    const missingPath = path.join(dir, 'missing.json');

    await writeFile(jsonPath, '{"ok":true}', 'utf8');
    await writeFile(badPath, '{not json', 'utf8');

    expect(await fileExists(jsonPath)).toBe(true);
    expect(await fileExists(missingPath)).toBe(false);
    expect(await readJsonSafe(jsonPath, { ok: false })).toEqual({ ok: true });
    expect(await readJsonSafe(badPath, { fallback: 1 })).toEqual({ fallback: 1 });
    expect(await readJsonSafe(missingPath, { fallback: 2 })).toEqual({ fallback: 2 });
  });
});

describe('createHttpClient', () => {
  it('caches JSON with ETag and Last-Modified and returns cached body on 304', async () => {
    const dir = await makeTempDir();
    const cachePath = path.join(dir, 'http-cache.json');
    const seenHeaders = [];
    const responses = [
      makeResponse({ codes: ['ABC'] }, {
        status: 200,
        headers: {
          ETag: '"v1"',
          'Last-Modified': 'Wed, 30 Dec 2026 00:00:00 GMT',
        },
      }),
      makeResponse('', { status: 304 }),
    ];

    const fetchImpl = async (_url, init) => {
      seenHeaders.push(init.headers);
      return responses.shift();
    };

    const client1 = createHttpClient({ cachePath, fetchImpl, retryBaseDelayMs: 0 });
    await client1.loadCache();
    const first = await client1.fetchJson('https://example.com/codes.json');
    expect(first.json).toEqual({ codes: ['ABC'] });
    expect(first.fromCache).toBe(false);
    expect(first.status).toBe(200);
    expect(seenHeaders[0]['User-Agent']).toContain('LumiCodeHub-Sync');
    await client1.saveCache();

    const saved = JSON.parse(await readFile(cachePath, 'utf8'));
    expect(saved.entries['https://example.com/codes.json'].etag).toBe('"v1"');

    const client2 = createHttpClient({ cachePath, fetchImpl, retryBaseDelayMs: 0 });
    await client2.loadCache();
    const second = await client2.fetchJson('https://example.com/codes.json');
    expect(seenHeaders[1]['If-None-Match']).toBe('"v1"');
    expect(seenHeaders[1]['If-Modified-Since']).toBe('Wed, 30 Dec 2026 00:00:00 GMT');
    expect(second.json).toEqual({ codes: ['ABC'] });
    expect(second.fromCache).toBe(true);
    expect(second.status).toBe(304);
    expect(client2.getStats().cacheHits).toBe(1);
  });

  it('caches text responses separately by kind and does not cross-serve json vs text', async () => {
    const dir = await makeTempDir();
    const cachePath = path.join(dir, 'http-cache.json');
    const seenHeaders = [];
    const responses = [
      makeResponse('<html>codes</html>', { status: 200, headers: { ETag: '"html-v1"' } }),
      makeResponse('', { status: 304 }),
    ];

    const client = createHttpClient({
      cachePath,
      retryBaseDelayMs: 0,
      fetchImpl: async (_url, init) => {
        seenHeaders.push(init.headers);
        return responses.shift();
      },
    });

    const first = await client.fetchText('https://example.com/page');
    expect(first.text).toBe('<html>codes</html>');
    expect(first.fromCache).toBe(false);

    const second = await client.fetchText('https://example.com/page');
    expect(seenHeaders[1]['If-None-Match']).toBe('"html-v1"');
    expect(second.text).toBe('<html>codes</html>');
    expect(second.fromCache).toBe(true);
  });

  it('retries 429/5xx errors, does not retry 404 or bot challenges', async () => {
    let attempts = 0;
    const client = createHttpClient({
      enabled: false,
      retries: 2,
      retryBaseDelayMs: 0,
      fetchImpl: async (url) => {
        attempts += 1;
        if (url.endsWith('/flaky')) {
          return attempts === 1
            ? makeResponse('busy', { status: 429 })
            : makeResponse({ ok: true }, { status: 200 });
        }
        if (url.endsWith('/missing')) {
          return makeResponse('not found', { status: 404 });
        }
        return makeResponse('<title>Just a moment...</title>', { status: 200 });
      },
    });

    const res = await client.fetchJson('https://example.com/flaky');
    expect(res.json).toEqual({ ok: true });
    expect(attempts).toBe(2);

    attempts = 0;
    await expect(client.fetchJson('https://example.com/missing')).rejects.toThrow('HTTP 404');
    expect(attempts).toBe(1);

    attempts = 0;
    await expect(client.fetchText('https://example.com/challenge')).rejects.toMatchObject({
      challenge: true,
    });
    expect(attempts).toBe(1);
  });
});
