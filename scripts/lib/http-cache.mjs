/**
 * Shared HTTP client with ETag / Last-Modified conditional request caching,
 * concurrency limiting, exponential backoff retries, bot-challenge detection,
 * and filesystem helpers.
 * Zero external dependencies so GitHub Actions can run directly on Node 22.
 */

import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..', '..');

export const DEFAULT_CACHE_PATH = path.join(ROOT_DIR, '.cache', 'http-cache.json');
const CACHE_VERSION = 1;
const USER_AGENT = 'LumiCodeHub-Sync/1.0 (+https://github.com/myai21022/LumiCodeHub)';

const BOT_CHALLENGE_PATTERNS = [
  /<title>\s*Just a moment\.\.\.\s*<\/title>/i,
  /cf-browser-verification/i,
  /cdn-cgi\/challenge-platform/i,
  /Checking your connection\.\.\.\s*\|\s*Miraheze/i,
  /Our systems have detected unusual activity/i,
  /cf-turnstile/i,
  /g-recaptcha/i,
  /h-captcha/i,
  /verify you are human/i,
];

/**
 * Detect whether an HTTP response body is a CAPTCHA / anti-bot challenge page.
 * Callers must never attempt to solve or bypass a challenge — instead treat
 * that source as unavailable and fall back cleanly.
 * @param {string | null | undefined} body
 * @returns {boolean}
 */
export function isBotChallengeHtml(body) {
  if (typeof body !== 'string' || !body) return false;
  const sample = body.slice(0, 8192);
  return BOT_CHALLENGE_PATTERNS.some((re) => re.test(sample));
}

/**
 * Check whether a file exists and is accessible.
 * @param {string} filePath
 * @returns {Promise<boolean>}
 */
export async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Read and parse a JSON file, returning `fallback` on any read or parse error.
 * @param {string} filePath
 * @param {any} fallback
 * @returns {Promise<any>}
 */
export async function readJsonSafe(filePath, fallback) {
  try {
    const content = await readFile(filePath, 'utf8');
    return JSON.parse(content);
  } catch {
    return fallback;
  }
}

/**
 * Compute rounded average latency in milliseconds, or null when empty.
 * @param {number[]} latencies
 * @returns {number | null}
 */
export function avgLatency(latencies) {
  if (!Array.isArray(latencies) || latencies.length === 0) return null;
  const sum = latencies.reduce((acc, n) => acc + n, 0);
  return Math.round(sum / latencies.length);
}

/**
 * Derive source status ('ok' | 'partial' | 'unavailable') from success count.
 * @param {number} okCount
 * @param {number} total
 * @returns {'ok' | 'partial' | 'unavailable'}
 */
export function deriveStatus(okCount, total) {
  if (total <= 0) return 'unavailable';
  if (okCount >= total) return 'ok';
  if (okCount > 0) return 'partial';
  return 'unavailable';
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createSemaphore(maxConcurrency) {
  const limit = Math.max(1, Math.floor(maxConcurrency) || 1);
  let active = 0;
  /** @type {Array<() => void>} */
  const queue = [];

  return {
    async acquire() {
      if (active < limit) {
        active += 1;
        return;
      }
      await new Promise((resolve) => {
        queue.push(resolve);
      });
      active += 1;
    },
    release() {
      active -= 1;
      const next = queue.shift();
      if (next) next();
    },
  };
}

/**
 * Determine whether an HTTP status code should be retried.
 * Retries 429 and 5xx; never retries 400, 403, 404, or other 4xx responses.
 * @param {number} status
 * @returns {boolean}
 */
function isRetryableStatus(status) {
  return status === 429 || (status >= 500 && status <= 599);
}

/**
 * Create a shared HTTP client with ETag / Last-Modified conditional request
 * caching, bounded concurrency, and retry with exponential backoff.
 */
export function createHttpClient({
  cachePath = DEFAULT_CACHE_PATH,
  enabled = true,
  timeoutMs = 15_000,
  maxConcurrency = 8,
  retries = 1,
  retryBaseDelayMs = 350,
  fetchImpl = globalThis.fetch,
} = {}) {
  const semaphore = createSemaphore(maxConcurrency);
  const maxRetries = Math.max(0, Math.floor(retries) || 0);

  /** @type {{ version: number, entries: Record<string, { etag: string | null, lastModified: string | null, updatedAt: string, body: any, kind?: 'json' | 'text' }> }} */
  let cache = { version: CACHE_VERSION, entries: {} };
  let dirty = false;
  const stats = {
    requests: 0,
    cacheHits: 0,
    networkOk: 0,
    retries: 0,
    failures: 0,
  };

  async function loadCache() {
    if (!enabled) return;
    try {
      const raw = await readFile(cachePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        parsed.version === CACHE_VERSION &&
        parsed.entries &&
        typeof parsed.entries === 'object' &&
        !Array.isArray(parsed.entries)
      ) {
        cache = { version: CACHE_VERSION, entries: parsed.entries };
      }
    } catch {
      cache = { version: CACHE_VERSION, entries: {} };
    }
    dirty = false;
  }

  async function saveCache() {
    if (!enabled || !dirty) return;
    try {
      await mkdir(path.dirname(cachePath), { recursive: true });
      await writeFile(cachePath, `${JSON.stringify(cache)}\n`, 'utf8');
      dirty = false;
    } catch {
      // Gracefully ignore cache write errors (e.g., read-only filesystem)
    }
  }

  async function performFetch(url, { accept, kind }) {
    await semaphore.acquire();
    try {
      const start = performance.now();
      const cached = enabled ? cache.entries[url] : null;
      const canUseCached =
        cached && cached.body !== undefined && (cached.kind ?? 'json') === kind;
      /** @type {Record<string, string>} */
      const headers = {
        Accept: accept,
        'User-Agent': USER_AGENT,
      };
      if (canUseCached) {
        if (cached.etag) headers['If-None-Match'] = cached.etag;
        if (cached.lastModified) headers['If-Modified-Since'] = cached.lastModified;
      }

      stats.requests += 1;
      let lastError = null;

      for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
        if (attempt > 0) {
          stats.retries += 1;
          const delayMs = retryBaseDelayMs * 2 ** (attempt - 1);
          if (delayMs > 0) await sleep(delayMs);
        }

        try {
          const res = await fetchImpl(url, {
            headers,
            signal: AbortSignal.timeout(timeoutMs),
          });

          if (res.status === 304) {
            if (canUseCached) {
              const latencyMs = Math.max(1, Math.round(performance.now() - start));
              stats.cacheHits += 1;
              return kind === 'json'
                ? { json: cached.body, latencyMs, fromCache: true, status: 304 }
                : { text: cached.body, latencyMs, fromCache: true, status: 304 };
            }
            const err = new Error(`HTTP 304 without cached body from ${url}`);
            err.retryable = false;
            throw err;
          }

          if (!res.ok) {
            const err = new Error(`HTTP ${res.status} from ${url}`);
            err.status = res.status;
            err.retryable = isRetryableStatus(res.status);
            throw err;
          }

          const rawText = await res.text();
          if (isBotChallengeHtml(rawText)) {
            const err = new Error(`Bot challenge detected from ${url}`);
            err.status = res.status;
            err.challenge = true;
            err.retryable = false;
            throw err;
          }

          const body = kind === 'json' ? JSON.parse(rawText) : rawText;
          const latencyMs = Math.max(1, Math.round(performance.now() - start));
          const etag = res.headers?.get?.('etag') || null;
          const lastModified = res.headers?.get?.('last-modified') || null;
          if (enabled && (etag || lastModified)) {
            cache.entries[url] = {
              etag,
              lastModified,
              updatedAt: new Date().toISOString(),
              kind,
              body,
            };
            dirty = true;
          }
          stats.networkOk += 1;
          return kind === 'json'
            ? { json: body, latencyMs, fromCache: false, status: res.status }
            : { text: body, latencyMs, fromCache: false, status: res.status };
        } catch (err) {
          lastError = err;
          if (err && err.retryable === false) {
            break;
          }
        }
      }

      stats.failures += 1;
      throw lastError ?? new Error(`Request failed for ${url}`);
    } finally {
      semaphore.release();
    }
  }

  async function fetchJson(url) {
    return performFetch(url, {
      accept: 'application/json',
      kind: 'json',
    });
  }

  async function fetchText(url, { accept = 'text/html,application/xhtml+xml,*/*;q=0.8' } = {}) {
    return performFetch(url, {
      accept,
      kind: 'text',
    });
  }

  return {
    cachePath,
    enabled,
    loadCache,
    saveCache,
    fetchJson,
    fetchText,
    getStats: () => ({ ...stats }),
  };
}
