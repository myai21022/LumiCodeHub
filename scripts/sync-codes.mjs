import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  avgLatency,
  createHttpClient,
  deriveStatus,
  readJsonSafe,
} from './lib/http-cache.mjs';
import {
  isDatasetCompactFormatted,
  serializeCompactDataset,
} from './lib/json-format.mjs';
import {
  GAME_IDS,
  hasSubstantialChanges,
  mergeGameCodes,
} from './lib/merge-codes.mjs';
import {
  FANDOM_WIKI_SOURCES,
  GACHA_GG_CORE_SLUGS,
  GACHA_GG_SLUGS,
  PRYDWEN_SLUGS,
  parseFandomWikitext,
  parseGachaGgHtml,
  parsePrydwenPayload,
} from './lib/parse-sources.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const CODES_PATH = path.join(ROOT_DIR, 'public', 'data', 'codes.json');
const MANUAL_PATH = path.join(ROOT_DIR, 'data', 'manual-codes.json');

const GACHA_GG_ORIGIN = 'https://www.gacha.gg';
const PRYDWEN_ORIGIN = 'https://www.prydwen.gg';
const FANDOM_ENDPOINT = 'https://*.fandom.com/api.php';

async function readTextSafe(filePath) {
  try {
    return await readFile(filePath, 'utf8');
  } catch {
    return null;
  }
}

function parseJsonSafe(rawText, fallback) {
  if (typeof rawText !== 'string') return fallback;
  try {
    return JSON.parse(rawText);
  } catch {
    return fallback;
  }
}

async function fetchGachaGg(gameId, nowIso, client) {
  const slug = GACHA_GG_SLUGS[gameId];
  if (!slug) return null;
  const isOptional = !(gameId in GACHA_GG_CORE_SLUGS);
  const url = `${GACHA_GG_ORIGIN}/${slug}/codes`;
  try {
    const { text, latencyMs, fromCache } = await client.fetchText(url);
    const parsed = parseGachaGgHtml(text, gameId, nowIso);
    if (!parsed) throw new Error(`No codes section found on ${url}`);
    return { parsed, latencyMs, fromCache, optional: isOptional };
  } catch (err) {
    if (!isOptional) {
      console.warn(`[gacha-gg:${gameId}] unavailable: ${err.message}`);
    }
    return null;
  }
}

async function fetchPrydwen(gameId, nowIso, client) {
  const slug = PRYDWEN_SLUGS[gameId];
  if (!slug) return null;

  const htmlUrl = `${PRYDWEN_ORIGIN}/${slug}/codes`;
  const pageDataUrl = `${PRYDWEN_ORIGIN}/page-data/${slug}/codes/page-data.json`;

  try {
    const { text, latencyMs, fromCache } = await client.fetchText(htmlUrl);
    const parsed = parsePrydwenPayload(text, gameId, nowIso);
    if (parsed) {
      return { parsed, latencyMs, fromCache, endpoint: htmlUrl };
    }
  } catch (err) {
    // If blocked by an anti-bot challenge or 403, do not probe secondary Prydwen URLs.
    if (err?.challenge || err?.status === 403) {
      console.warn(`[prydwen:${gameId}] unavailable: ${err.message}`);
      return null;
    }
  }

  try {
    const { json, latencyMs, fromCache } = await client.fetchJson(pageDataUrl);
    const parsed = parsePrydwenPayload(json, gameId, nowIso);
    if (parsed) {
      return { parsed, latencyMs, fromCache, endpoint: pageDataUrl };
    }
    throw new Error(`No parseable codes found on ${pageDataUrl}`);
  } catch (err) {
    console.warn(`[prydwen:${gameId}] unavailable: ${err.message}`);
    return null;
  }
}

async function fetchFandomWiki(gameId, nowIso, client) {
  const spec = FANDOM_WIKI_SOURCES[gameId];
  if (!spec) return null;

  const mergedExpiry = {};
  const active = [];
  const expired = [];
  const latencies = [];
  let okPages = 0;
  let cacheHits = 0;

  for (const page of spec.pages) {
    const url = `${spec.api}?action=parse&page=${encodeURIComponent(page)}&prop=wikitext&format=json`;
    try {
      const { json, latencyMs, fromCache } = await client.fetchJson(url);
      if (json?.error) continue;
      const wikitext = json?.parse?.wikitext?.['*'];
      if (typeof wikitext !== 'string' || !wikitext.trim()) continue;
      const parsed = parseFandomWikitext(wikitext, gameId, nowIso);
      if (!parsed) continue;
      okPages += 1;
      latencies.push(latencyMs);
      if (fromCache) cacheHits += 1;
      Object.assign(mergedExpiry, parsed.expiryByCode);
      active.push(...parsed.active);
      expired.push(...parsed.expired);
    } catch (err) {
      console.warn(`[wiki-fandom:${gameId}:${page}] unavailable: ${err.message}`);
    }
  }

  if (okPages === 0) return null;
  return {
    parsed: { active, expired, expiryByCode: mergedExpiry },
    latencyMs: avgLatency(latencies) ?? 1,
    okPages,
    totalPages: spec.pages.length,
    cacheHits,
  };
}

export async function runSyncCodes({
  dryRun = false,
  rewriteCompact = false,
  httpClient = null,
} = {}) {
  const ownsClient = httpClient === null;
  const client = httpClient ?? createHttpClient();
  if (ownsClient) await client.loadCache();

  try {
    const nowIso = new Date().toISOString();
    const fallbackDataset = {
      schemaVersion: 1,
      updatedAt: nowIso,
      sourceStatus: {},
      games: {},
    };

    const [prevRawText, manual] = await Promise.all([
      readTextSafe(CODES_PATH),
      readJsonSafe(MANUAL_PATH, {
        addOrOverride: [],
        forceExpire: [],
      }),
    ]);
    const prevDataset = parseJsonSafe(prevRawText, fallbackDataset);

    const gameFetches = await Promise.all(
      GAME_IDS.map(async (gameId) => {
        const [gachaResult, prydwenResult, wikiResult] = await Promise.all([
          fetchGachaGg(gameId, nowIso, client),
          fetchPrydwen(gameId, nowIso, client),
          fetchFandomWiki(gameId, nowIso, client),
        ]);
        return { gameId, gachaResult, prydwenResult, wikiResult };
      })
    );

    const nextGames = {};
    let gachaCoreOkCount = 0;
    let prydwenOkCount = 0;
    let wikiOkGames = 0;
    let enrichedCount = 0;
    const gachaLatencies = [];
    const prydwenLatencies = [];
    const wikiLatencies = [];

    for (const { gameId, gachaResult, prydwenResult, wikiResult } of gameFetches) {
      if (gachaResult) {
        if (!gachaResult.optional) gachaCoreOkCount += 1;
        gachaLatencies.push(gachaResult.latencyMs);
      }
      if (prydwenResult) {
        prydwenOkCount += 1;
        prydwenLatencies.push(prydwenResult.latencyMs);
      }
      if (wikiResult) {
        wikiOkGames += 1;
        wikiLatencies.push(wikiResult.latencyMs);
      }

      const existing = Array.isArray(prevDataset.games?.[gameId])
        ? prevDataset.games[gameId]
        : [];
      const manualAddOrOverride = (manual.addOrOverride || []).filter(
        (entry) => entry && entry.game === gameId
      );
      const manualForceExpire = (manual.forceExpire || [])
        .filter((entry) => {
          if (typeof entry === 'string') return true;
          return entry && entry.game === gameId;
        })
        .map((entry) => (typeof entry === 'string' ? entry : entry.code));

      const merged = mergeGameCodes({
        existing,
        gachaGg: gachaResult ? gachaResult.parsed : null,
        prydwen: prydwenResult ? prydwenResult.parsed : null,
        wikiFandom: wikiResult ? wikiResult.parsed : null,
        manualAddOrOverride,
        manualForceExpire,
        nowIso,
      });

      nextGames[gameId] = merged;

      let activeCount = 0;
      let expiredCount = 0;
      let datedCount = 0;
      let permCount = 0;
      let unknownCount = 0;
      let regionalCount = 0;

      for (const c of merged) {
        if (Array.isArray(c.sources) && c.sources.includes('wiki-fandom')) {
          enrichedCount += 1;
        }
        if (c.regional) regionalCount += 1;
        if (c.status === 'active') {
          activeCount += 1;
          if (c.permanent) permCount += 1;
          else if (c.expiresAt) datedCount += 1;
          else unknownCount += 1;
        } else {
          expiredCount += 1;
        }
      }

      const gachaLabel = gachaResult
        ? `ok ${gachaResult.latencyMs}ms${gachaResult.fromCache ? ' 304' : ''} (${gachaResult.parsed.active.length}a/${gachaResult.parsed.expired.length}e)`
        : 'skip';
      const prydwenLabel = prydwenResult
        ? `ok ${prydwenResult.latencyMs}ms${prydwenResult.fromCache ? ' 304' : ''}`
        : 'skip';
      const wikiLabel = wikiResult
        ? `ok ${Object.keys(wikiResult.parsed.expiryByCode).length} rows ${wikiResult.latencyMs}ms`
        : 'skip';

      console.log(
        `[${gameId}] active=${activeCount} (dated=${datedCount} perm=${permCount} unknown=${unknownCount}) expired=${expiredCount} regional=${regionalCount} ` +
          `(gacha-gg=${gachaLabel}, prydwen=${prydwenLabel}, wiki-fandom=${wikiLabel})`
      );
    }

    const gachaTotal = Object.keys(GACHA_GG_CORE_SLUGS).length;
    const prydwenTotal = Object.keys(PRYDWEN_SLUGS).length;
    const wikiTotal = Object.keys(FANDOM_WIKI_SOURCES).length;
    const gachaStatus = deriveStatus(gachaCoreOkCount, gachaTotal);
    const prydwenStatus = deriveStatus(prydwenOkCount, prydwenTotal);
    const wikiStatus = deriveStatus(wikiOkGames, wikiTotal);

    const nextDataset = {
      schemaVersion: 1,
      updatedAt: nowIso,
      sourceStatus: {
        'gacha-gg': gachaStatus,
        prydwen: prydwenStatus,
        'wiki-fandom': wikiStatus,
      },
      sourceDetails: {
        'gacha-gg': {
          status: gachaStatus,
          endpoint: GACHA_GG_ORIGIN,
          okGames: gachaCoreOkCount,
          totalGames: gachaTotal,
          avgLatencyMs: avgLatency(gachaLatencies),
        },
        prydwen: {
          status: prydwenStatus,
          endpoint: PRYDWEN_ORIGIN,
          okGames: prydwenOkCount,
          totalGames: prydwenTotal,
          avgLatencyMs: avgLatency(prydwenLatencies),
        },
        'wiki-fandom': {
          status: wikiStatus,
          endpoint: FANDOM_ENDPOINT,
          okGames: wikiOkGames,
          totalGames: wikiTotal,
          avgLatencyMs: avgLatency(wikiLatencies),
          enrichedCount,
        },
        manual: {
          overrideCount: Array.isArray(manual.addOrOverride) ? manual.addOrOverride.length : 0,
          forceExpireCount: Array.isArray(manual.forceExpire) ? manual.forceExpire.length : 0,
        },
      },
      games: nextGames,
    };

    const changed = hasSubstantialChanges(prevDataset, nextDataset);
    const needsCompactRewrite =
      rewriteCompact && !isDatasetCompactFormatted(prevRawText ?? '', nextDataset);

    if (!changed && !needsCompactRewrite) {
      console.log('No substantial code changes detected; leaving public/data/codes.json untouched.');
      return { changed: false, wrote: false, rewrittenCompact: false };
    }

    if (dryRun) {
      const reason = changed ? 'Substantial changes' : 'Compact format rewrite';
      console.log(`[dry-run] ${reason} detected; skipping write to public/data/codes.json.`);
      return { changed, wrote: false, rewrittenCompact: false };
    }

    await mkdir(path.dirname(CODES_PATH), { recursive: true });
    await writeFile(CODES_PATH, serializeCompactDataset(nextDataset), 'utf8');
    if (changed) {
      console.log(`Updated ${path.relative(ROOT_DIR, CODES_PATH)} at ${nowIso}`);
    } else {
      console.log(`Rewrote ${path.relative(ROOT_DIR, CODES_PATH)} in compact format.`);
    }
    return { changed, wrote: true, rewrittenCompact: !changed && needsCompactRewrite };
  } finally {
    if (ownsClient && !dryRun) {
      await client.saveCache();
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runSyncCodes({
    dryRun: process.argv.includes('--dry-run'),
    rewriteCompact: process.argv.includes('--rewrite-compact'),
  }).catch((err) => {
    console.error('Code sync script encountered an unexpected error:', err);
    process.exit(1);
  });
}
