import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readJsonSafe } from './lib/http-cache.mjs';
import { GAME_IDS } from './lib/merge-codes.mjs';
import {
  GAME_ICON_SOURCES,
  ICON_SIZE,
  buildItunesBatchLookupUrls,
  computeSha256,
  extractCanonicalArtworkKey,
  extractHtmlIconUrl,
  inspectPngBuffer,
  pickBestItunesMatch,
  shortHash,
  toApplePngArtworkUrl,
} from './lib/sync-icons-core.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const USER_AGENT = 'LumiCodeHub-Sync/1.0 (+https://github.com/myai21022/LumiCodeHub)';
const REQUEST_TIMEOUT_MS = 15_000;

async function readFileSafe(filePath) {
  try {
    return await readFile(filePath);
  } catch {
    return null;
  }
}

async function fetchJsonDirect(url, fetchImpl) {
  const res = await fetchImpl(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': USER_AGENT,
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  return res.json();
}

async function fetchJson(url, httpClient, fetchImpl) {
  if (httpClient && typeof httpClient.fetchJson === 'function') {
    const { json } = await httpClient.fetchJson(url);
    return json;
  }
  return fetchJsonDirect(url, fetchImpl);
}

async function fetchText(url, httpClient, fetchImpl) {
  if (httpClient && typeof httpClient.fetchText === 'function') {
    const { text } = await httpClient.fetchText(url);
    return text;
  }
  const res = await fetchImpl(url, {
    headers: {
      Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
      'User-Agent': USER_AGENT,
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${url}`);
  }
  return res.text();
}

async function fetchBinaryPng(url, fetchImpl) {
  const res = await fetchImpl(url, {
    headers: {
      Accept: 'image/png,image/*;q=0.8',
      'User-Agent': USER_AGENT,
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading icon ${url}`);
  }
  const arrayBuffer = await res.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

function buildResolvedFromItunes(item, country, trackId) {
  const rawUrl = item.artworkUrl512 || item.artworkUrl100;
  const pngUrl = toApplePngArtworkUrl(rawUrl, ICON_SIZE);
  const artworkKey = extractCanonicalArtworkKey(rawUrl);
  if (!pngUrl || !artworkKey) return null;
  return {
    source: 'itunes',
    country,
    trackId: String(trackId),
    trackName: typeof item.trackName === 'string' ? item.trackName : null,
    appVersion: typeof item.version === 'string' ? item.version : null,
    artworkKey,
    pngUrl,
  };
}

function pickSearchMatch(results, term, sellerHint) {
  if (!Array.isArray(results)) return null;
  const hint = sellerHint ? sellerHint.toLowerCase() : null;
  if (hint) {
    const sellerMatched = results.find(
      (item) =>
        item &&
        (item.artworkUrl512 || item.artworkUrl100) &&
        String(item.sellerName || item.artistName || '').toLowerCase().includes(hint)
    );
    if (sellerMatched) return sellerMatched;
  }
  const normalizedTerm = String(term || '').trim().toLowerCase();
  const nameMatched = results.find(
    (item) =>
      item &&
      (item.artworkUrl512 || item.artworkUrl100) &&
      String(item.trackName || '').toLowerCase().includes(normalizedTerm)
  );
  if (nameMatched) return nameMatched;
  return results.find((item) => item && (item.artworkUrl512 || item.artworkUrl100)) ?? null;
}

async function resolveFallbackIcon(gameId, spec, httpClient, fetchImpl) {
  for (const fb of spec.fallbacks ?? []) {
    try {
      const url = `https://itunes.apple.com/lookup?id=${encodeURIComponent(fb.trackId)}&country=${encodeURIComponent(fb.country)}`;
      const payload = await fetchJson(url, httpClient, fetchImpl);
      const match = pickBestItunesMatch(payload?.results, fb.trackId);
      if (match) {
        const resolved = buildResolvedFromItunes(match, fb.country, fb.trackId);
        if (resolved) return resolved;
      }
    } catch (err) {
      console.warn(`[sync-icons] fallback lookup failed for ${gameId} (${fb.country}:${fb.trackId}): ${err.message}`);
    }
  }

  for (const search of spec.searchTerms ?? []) {
    try {
      const url = `https://itunes.apple.com/search?country=${encodeURIComponent(search.country)}&entity=software&limit=5&term=${encodeURIComponent(search.term)}`;
      const payload = await fetchJson(url, httpClient, fetchImpl);
      const match = pickSearchMatch(payload?.results, search.term, search.sellerHint);
      if (match && match.trackId != null) {
        const resolved = buildResolvedFromItunes(match, search.country, match.trackId);
        if (resolved) return resolved;
      }
    } catch (err) {
      console.warn(`[sync-icons] search fallback failed for ${gameId} (${search.country}): ${err.message}`);
    }
  }

  if (spec.siteUrl) {
    try {
      const html = await fetchText(spec.siteUrl, httpClient, fetchImpl);
      const iconUrl = extractHtmlIconUrl(html, spec.siteUrl);
      if (iconUrl) {
        return {
          source: 'web',
          country: null,
          trackId: null,
          trackName: null,
          appVersion: null,
          artworkKey: iconUrl,
          pngUrl: iconUrl,
        };
      }
    } catch (err) {
      console.warn(`[sync-icons] web icon fallback failed for ${gameId}: ${err.message}`);
    }
  }

  return null;
}

function stableManifestGamesJson(gamesMap) {
  /** @type {Record<string, any>} */
  const ordered = {};
  for (const gameId of GAME_IDS) {
    if (gamesMap && gamesMap[gameId]) {
      ordered[gameId] = gamesMap[gameId];
    }
  }
  return ordered;
}

function stableHashesJson(hashesMap) {
  /** @type {Record<string, string>} */
  const ordered = {};
  for (const gameId of GAME_IDS) {
    if (hashesMap && typeof hashesMap[gameId] === 'string' && hashesMap[gameId]) {
      ordered[gameId] = hashesMap[gameId];
    }
  }
  return ordered;
}

export async function runSyncIcons({
  dryRun = false,
  force = false,
  httpClient = null,
  fetchImpl = globalThis.fetch,
  rootDir = ROOT_DIR,
  sources = GAME_ICON_SOURCES,
} = {}) {
  const manifestPath = path.join(rootDir, 'data', 'icons-manifest.json');
  const hashesPath = path.join(rootDir, 'src', 'config', 'iconHashes.json');
  const imagesDir = path.join(rootDir, 'public', 'assets', 'images');
  const nowIso = new Date().toISOString();

  const [prevManifest, prevHashes] = await Promise.all([
    readJsonSafe(manifestPath, { schemaVersion: 1, updatedAt: null, games: {} }),
    readJsonSafe(hashesPath, {}),
  ]);

  const prevGames =
    prevManifest && prevManifest.games && typeof prevManifest.games === 'object'
      ? prevManifest.games
      : {};
  const existingHashes = prevHashes && typeof prevHashes === 'object' ? prevHashes : {};

  /** @type {Map<string, any>} */
  const resolvedMap = new Map();

  const targetGameIds = GAME_IDS.filter((id) => Boolean(sources[id]));

  // 1. Primary batched iTunes lookups (single HK request covers all 12 games)
  const primaryEntries = targetGameIds.filter((id) => sources[id]?.primary).map((gameId) => ({
    gameId,
    country: sources[gameId].primary.country,
    trackId: sources[gameId].primary.trackId,
  }));
  const batches = buildItunesBatchLookupUrls(primaryEntries);

  for (const batch of batches) {
    try {
      const payload = await fetchJson(batch.url, httpClient, fetchImpl);
      const results = Array.isArray(payload?.results) ? payload.results : [];
      for (const entry of batch.entries) {
        const match = pickBestItunesMatch(results, entry.trackId);
        if (match) {
          const resolved = buildResolvedFromItunes(match, entry.country, entry.trackId);
          if (resolved) {
            resolvedMap.set(entry.gameId, resolved);
          }
        }
      }
    } catch (err) {
      console.warn(`[sync-icons] batch lookup failed (${batch.country}): ${err.message}`);
    }
  }

  // 2. Fallback lookups only for games missing from the primary batch
  for (const gameId of targetGameIds) {
    if (resolvedMap.has(gameId)) continue;
    const fallback = await resolveFallbackIcon(gameId, sources[gameId], httpClient, fetchImpl);
    if (fallback) {
      resolvedMap.set(gameId, fallback);
    }
  }

  /** @type {Record<string, any>} */
  const nextGames = { ...prevGames };
  /** @type {Record<string, string>} */
  const nextHashes = { ...existingHashes };
  const updatedGames = [];
  const unchangedGames = [];
  const failedGames = [];

  for (const gameId of targetGameIds) {
    const iconPath = path.join(imagesDir, `game-${gameId}.png`);
    const localBuf = await readFileSafe(iconPath);
    const localSha256 = localBuf ? computeSha256(localBuf) : null;
    const localShort = localSha256 ? shortHash(localSha256) : null;
    const prevEntry = prevGames[gameId] ?? null;
    const resolved = resolvedMap.get(gameId) ?? null;

    if (!resolved) {
      failedGames.push({ gameId, reason: 'no-source-found' });
      console.warn(`[sync-icons] [${gameId}] no icon source resolved; preserving existing asset.`);
      continue;
    }

    const isFastPathHit =
      !force &&
      localSha256 !== null &&
      prevEntry !== null &&
      prevEntry.artworkKey === resolved.artworkKey &&
      prevEntry.sha256 === localSha256 &&
      existingHashes[gameId] === localShort;

    if (isFastPathHit) {
      unchangedGames.push(gameId);
      continue;
    }

    try {
      const pngBuf = await fetchBinaryPng(resolved.pngUrl, fetchImpl);
      const info = inspectPngBuffer(pngBuf);
      if (!info.valid) {
        throw new Error(`Invalid PNG (${info.reason})`);
      }

      const sha256 = computeSha256(pngBuf);
      const hash8 = shortHash(sha256);

      if (!dryRun && (sha256 !== localSha256 || force)) {
        await mkdir(imagesDir, { recursive: true });
        await writeFile(iconPath, pngBuf);
      }

      const entryChanged =
        !prevEntry ||
        prevEntry.source !== resolved.source ||
        prevEntry.country !== resolved.country ||
        prevEntry.trackId !== resolved.trackId ||
        prevEntry.appVersion !== resolved.appVersion ||
        prevEntry.artworkKey !== resolved.artworkKey ||
        prevEntry.sha256 !== sha256 ||
        prevEntry.width !== info.width ||
        prevEntry.height !== info.height;

      nextGames[gameId] = {
        source: resolved.source,
        country: resolved.country,
        trackId: resolved.trackId,
        ...(resolved.trackName ? { trackName: resolved.trackName } : {}),
        appVersion: resolved.appVersion,
        artworkKey: resolved.artworkKey,
        sha256,
        width: info.width,
        height: info.height,
        updatedAt: entryChanged ? nowIso : prevEntry.updatedAt,
      };
      nextHashes[gameId] = hash8;
      updatedGames.push({
        gameId,
        source: resolved.source,
        country: resolved.country,
        trackId: resolved.trackId,
        width: info.width,
        height: info.height,
        bytes: pngBuf.length,
        hash: hash8,
      });
      console.log(
        `[sync-icons] [${gameId}] ${dryRun ? '[dry-run] would update' : 'updated'} ` +
          `(${resolved.source}${resolved.country ? `:${resolved.country}:${resolved.trackId}` : ''}) ` +
          `${info.width}x${info.height} ${(pngBuf.length / 1024).toFixed(1)}KB v=${hash8}`
      );
    } catch (err) {
      failedGames.push({ gameId, reason: err.message });
      console.warn(`[sync-icons] [${gameId}] failed: ${err.message} (preserving existing asset)`);
    }
  }

  const orderedNextGames = stableManifestGamesJson(nextGames);
  const orderedPrevGames = stableManifestGamesJson(prevGames);
  const orderedNextHashes = stableHashesJson(nextHashes);
  const orderedPrevHashes = stableHashesJson(existingHashes);

  const manifestGamesChanged =
    JSON.stringify(orderedNextGames) !== JSON.stringify(orderedPrevGames);
  const hashesChanged =
    JSON.stringify(orderedNextHashes) !== JSON.stringify(orderedPrevHashes);
  const changed = manifestGamesChanged || hashesChanged || updatedGames.length > 0;

  if (!changed) {
    console.log(
      `[sync-icons] all ${unchangedGames.length} game icons up to date; leaving files untouched.`
    );
    return { changed: false, wrote: false, updatedGames, unchangedGames, failedGames };
  }

  if (dryRun) {
    console.log(
      `[sync-icons] [dry-run] ${updatedGames.length} updated, ${unchangedGames.length} unchanged, ${failedGames.length} failed; skipping writes.`
    );
    return { changed: true, wrote: false, updatedGames, unchangedGames, failedGames };
  }

  if (manifestGamesChanged || !prevManifest?.updatedAt) {
    const manifestPayload = {
      schemaVersion: 1,
      updatedAt: nowIso,
      games: orderedNextGames,
    };
    await mkdir(path.dirname(manifestPath), { recursive: true });
    await writeFile(manifestPath, `${JSON.stringify(manifestPayload, null, 2)}\n`, 'utf8');
  }

  if (hashesChanged) {
    await mkdir(path.dirname(hashesPath), { recursive: true });
    await writeFile(hashesPath, `${JSON.stringify(orderedNextHashes, null, 2)}\n`, 'utf8');
  }

  console.log(
    `[sync-icons] done: ${updatedGames.length} updated, ${unchangedGames.length} unchanged, ${failedGames.length} failed.`
  );
  return { changed: true, wrote: true, updatedGames, unchangedGames, failedGames };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runSyncIcons({
    dryRun: process.argv.includes('--dry-run'),
    force: process.argv.includes('--force'),
  })
    .then((result) => {
      if (result.failedGames.length > 0 && result.updatedGames.length === 0 && result.unchangedGames.length === 0) {
        process.exit(1);
      }
    })
    .catch((err) => {
      console.error('Icon sync script encountered an unexpected error:', err);
      process.exit(1);
    });
}
