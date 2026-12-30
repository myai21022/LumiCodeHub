/**
 * Pure zero-dependency helpers for resolving, normalizing, and validating
 * official game app icons from the Apple App Store iTunes Lookup/Search API
 * and official game website HTML fallback metadata.
 */

import { createHash } from 'node:crypto';
import { GAME_IDS } from './merge-codes.mjs';

export const ICON_SIZE = 256;
export const MIN_ICON_DIMENSION = 128;

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/**
 * Verified Apple App Store sources (Hong Kong storefront first for Traditional
 * Chinese / HK-aligned official icons, with cross-region and website fallbacks)
 * for all 12 LumiCodeHub titles.
 * @type {Record<string, {
 *   primary: { country: string, trackId: string },
 *   fallbacks: Array<{ country: string, trackId: string }>,
 *   searchTerms: Array<{ country: string, term: string, sellerHint?: string }>,
 *   siteUrl: string
 * }>}
 */
export const GAME_ICON_SOURCES = Object.freeze({
  wuwa: {
    primary: { country: 'hk', trackId: '6475033368' },
    fallbacks: [
      { country: 'us', trackId: '6475033368' },
      { country: 'jp', trackId: '6475033368' },
    ],
    searchTerms: [
      { country: 'hk', term: '鳴潮', sellerHint: 'KURO' },
      { country: 'us', term: 'Wuthering Waves', sellerHint: 'KURO' },
    ],
    siteUrl: 'https://wutheringwaves.kurogames.com/zh-tw/',
  },
  nikke: {
    primary: { country: 'hk', trackId: '1630883882' },
    fallbacks: [
      { country: 'us', trackId: '1585915174' },
      { country: 'jp', trackId: '1585915174' },
    ],
    searchTerms: [
      { country: 'hk', term: '勝利女神：妮姬' },
      { country: 'us', term: 'GODDESS OF VICTORY: NIKKE', sellerHint: 'Level Infinite' },
    ],
    siteUrl: 'https://nikke-en.com/',
  },
  ba: {
    primary: { country: 'hk', trackId: '1571873795' },
    fallbacks: [
      { country: 'us', trackId: '1571873795' },
      { country: 'jp', trackId: '1515877221' },
    ],
    searchTerms: [
      { country: 'hk', term: '蔚藍檔案', sellerHint: 'NEXON' },
      { country: 'us', term: 'Blue Archive', sellerHint: 'NEXON' },
    ],
    siteUrl: 'https://bluearchive.nexon.com/',
  },
  re1999: {
    primary: { country: 'hk', trackId: '6448025123' },
    fallbacks: [
      { country: 'us', trackId: '1672933190' },
      { country: 'jp', trackId: '1672933190' },
    ],
    searchTerms: [
      { country: 'hk', term: '重返未來：1999' },
      { country: 'us', term: 'Reverse: 1999', sellerHint: 'BLUEPOCH' },
    ],
    siteUrl: 'https://re1999.bluepoch.com/',
  },
  endfield: {
    primary: { country: 'hk', trackId: '6752642477' },
    fallbacks: [
      { country: 'us', trackId: '6752642477' },
      { country: 'jp', trackId: '6752642477' },
    ],
    searchTerms: [
      { country: 'hk', term: '明日方舟：終末地', sellerHint: 'GRYPH' },
      { country: 'us', term: 'Arknights: Endfield', sellerHint: 'GRYPH' },
    ],
    siteUrl: 'https://endfield.gryphline.com/',
  },
  nikki: {
    primary: { country: 'hk', trackId: '6502623070' },
    fallbacks: [
      { country: 'us', trackId: '6502622570' },
      { country: 'jp', trackId: '6502622570' },
    ],
    searchTerms: [
      { country: 'hk', term: '無限暖暖', sellerHint: 'INFOLD' },
      { country: 'us', term: 'Infinity Nikki', sellerHint: 'INFOLD' },
    ],
    siteUrl: 'https://infinitynikki.infoldgames.com/',
  },
  bd2: {
    primary: { country: 'hk', trackId: '6450099588' },
    fallbacks: [
      { country: 'us', trackId: '6450099588' },
      { country: 'jp', trackId: '6450099588' },
    ],
    searchTerms: [
      { country: 'hk', term: '棕色塵埃2', sellerHint: 'NEOWIZ' },
      { country: 'us', term: 'BrownDust2', sellerHint: 'NEOWIZ' },
    ],
    siteUrl: 'https://www.browndust2.com/',
  },
  gfl2: {
    primary: { country: 'hk', trackId: '6499011827' },
    fallbacks: [
      { country: 'sg', trackId: '6499011827' },
      { country: 'us', trackId: '6502505286' },
    ],
    searchTerms: [
      { country: 'hk', term: '少女前線2：追放' },
      { country: 'us', term: "GIRLS' FRONTLINE 2: EXILIUM" },
    ],
    siteUrl: 'https://gf2exilium.sunborngame.com/',
  },
  azpr: {
    primary: { country: 'hk', trackId: '6789139052' },
    fallbacks: [
      { country: 'tw', trackId: '6789139052' },
      { country: 'jp', trackId: '6787982572' },
    ],
    searchTerms: [
      { country: 'hk', term: '藍色星原：旅謠' },
      { country: 'jp', term: 'アズールプロミリア' },
    ],
    siteUrl: 'https://azurpromilia.com/',
  },
  nte: {
    primary: { country: 'hk', trackId: '6751030003' },
    fallbacks: [
      { country: 'us', trackId: '6754593077' },
      { country: 'jp', trackId: '6754593077' },
    ],
    searchTerms: [
      { country: 'hk', term: '異環' },
      { country: 'us', term: 'Neverness to Everness' },
    ],
    siteUrl: 'https://nte.perfectworld.com/',
  },
  'silver-palace': {
    primary: { country: 'hk', trackId: '6758292278' },
    fallbacks: [
      { country: 'tw', trackId: '6758292278' },
      { country: 'us', trackId: '6758292278' },
    ],
    searchTerms: [
      { country: 'hk', term: '白銀之城', sellerHint: 'ELEMENTA' },
      { country: 'us', term: 'Silver Palace', sellerHint: 'ELEMENTA' },
    ],
    siteUrl: 'https://silverpalace.elementagames.com/zh-tw/',
  },
  ananta: {
    primary: { country: 'hk', trackId: '6780335064' },
    fallbacks: [
      { country: 'mo', trackId: '6780335064' },
      { country: 'us', trackId: '6776533126' },
      { country: 'jp', trackId: '6776533126' },
    ],
    searchTerms: [
      { country: 'hk', term: '無限大' },
      { country: 'us', term: 'ANANTA', sellerHint: 'NetEase' },
    ],
    siteUrl: 'https://www.anantagame.com/zh-cht/m/',
  },
});

export function getOrderedGameIds() {
  return [...GAME_IDS];
}

/**
 * Convert an Apple App Store `artworkUrl` (e.g. `.../512x512bb.jpg`) into the
 * lossless square PNG variant (`.../${size}x${size}bb.png`).
 * @param {string | null | undefined} artworkUrl
 * @param {number} [size]
 * @returns {string | null}
 */
export function toApplePngArtworkUrl(artworkUrl, size = ICON_SIZE) {
  if (typeof artworkUrl !== 'string' || !artworkUrl.trim()) return null;
  let parsed;
  try {
    parsed = new URL(artworkUrl.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:') return null;
  const safeSize = Math.max(MIN_ICON_DIMENSION, Math.floor(size) || ICON_SIZE);
  const replaced = parsed.pathname.replace(/\/\d+x\d+bb\.[a-z0-9]+$/i, `/${safeSize}x${safeSize}bb.png`);
  if (replaced === parsed.pathname) {
    return null;
  }
  parsed.pathname = replaced;
  parsed.search = '';
  parsed.hash = '';
  return parsed.toString();
}

/**
 * Strip CDN shard host and size/extension suffix so the same icon uploaded
 * across Apple CDN shards produces a deterministic canonical key.
 * @param {string | null | undefined} artworkUrl
 * @returns {string | null}
 */
export function extractCanonicalArtworkKey(artworkUrl) {
  if (typeof artworkUrl !== 'string' || !artworkUrl.trim()) return null;
  let parsed;
  try {
    parsed = new URL(artworkUrl.trim());
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:') return null;
  return parsed.pathname.replace(/\/\d+x\d+bb\.[a-z0-9]+$/i, '') || parsed.pathname;
}

/**
 * Validate that a buffer is a square PNG meeting the minimum dimension threshold.
 * @param {Buffer | Uint8Array | null | undefined} input
 * @param {number} [minDimension]
 * @returns {{ valid: boolean, width: number, height: number, bitDepth: number, colorType: number, reason?: string }}
 */
export function inspectPngBuffer(input, minDimension = MIN_ICON_DIMENSION) {
  const empty = { valid: false, width: 0, height: 0, bitDepth: 0, colorType: 0 };
  if (!input || input.length < 29) {
    return { ...empty, reason: 'buffer-too-short' };
  }
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input);
  if (!buf.subarray(0, 8).equals(PNG_SIGNATURE)) {
    return { ...empty, reason: 'invalid-png-signature' };
  }
  const ihdrTag = buf.subarray(12, 16).toString('ascii');
  if (ihdrTag !== 'IHDR') {
    return { ...empty, reason: 'missing-ihdr-chunk' };
  }
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  const bitDepth = buf[24];
  const colorType = buf[25];

  if (width < minDimension || height < minDimension) {
    return {
      valid: false,
      width,
      height,
      bitDepth,
      colorType,
      reason: `dimension-too-small:${width}x${height}`,
    };
  }
  if (width !== height) {
    return {
      valid: false,
      width,
      height,
      bitDepth,
      colorType,
      reason: `not-square:${width}x${height}`,
    };
  }
  return { valid: true, width, height, bitDepth, colorType };
}

/**
 * Compute full lowercase SHA-256 hex digest of a buffer.
 * @param {Buffer | Uint8Array} buffer
 * @returns {string}
 */
export function computeSha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

/**
 * Return the 8-character cache-busting hash prefix.
 * @param {string} sha256
 * @returns {string}
 */
export function shortHash(sha256) {
  return String(sha256 || '').toLowerCase().slice(0, 8);
}

/**
 * Group `{ gameId, country, trackId }` lookup targets by storefront country
 * and construct deterministic batched iTunes Lookup URLs.
 * @param {Array<{ gameId: string, country: string, trackId: string }>} entries
 * @returns {Array<{ country: string, url: string, entries: Array<{ gameId: string, country: string, trackId: string }> }>}
 */
export function buildItunesBatchLookupUrls(entries) {
  /** @type {Map<string, Array<{ gameId: string, country: string, trackId: string }>>} */
  const groups = new Map();
  for (const entry of entries) {
    const cc = String(entry.country || '').trim().toLowerCase();
    const trackId = String(entry.trackId || '').trim();
    if (!cc || !trackId) continue;
    const list = groups.get(cc) ?? [];
    list.push({ gameId: entry.gameId, country: cc, trackId });
    groups.set(cc, list);
  }

  const out = [];
  for (const country of [...groups.keys()].sort()) {
    const list = groups.get(country) ?? [];
    const uniqueIds = [...new Set(list.map((e) => e.trackId))].sort();
    out.push({
      country,
      url: `https://itunes.apple.com/lookup?id=${uniqueIds.join(',')}&country=${encodeURIComponent(country)}`,
      entries: list,
    });
  }
  return out;
}

/**
 * Pick the exact iTunes result matching `trackId` that includes artwork metadata.
 * @param {any[]} results
 * @param {string | number} trackId
 * @returns {any | null}
 */
export function pickBestItunesMatch(results, trackId) {
  if (!Array.isArray(results)) return null;
  const target = String(trackId).trim();
  for (const item of results) {
    if (!item || typeof item !== 'object') continue;
    if (String(item.trackId ?? '').trim() !== target) continue;
    if (item.artworkUrl512 || item.artworkUrl100) {
      return item;
    }
  }
  return null;
}

function parseLinkAttributes(tag) {
  /** @type {Record<string, string>} */
  const attrs = {};
  const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let match;
  while ((match = attrRe.exec(tag)) !== null) {
    const name = match[1].toLowerCase();
    attrs[name] = (match[2] ?? match[3] ?? match[4] ?? '').trim();
  }
  return attrs;
}

function parseMaxIconSize(sizesAttr) {
  if (!sizesAttr) return 0;
  let max = 0;
  for (const token of sizesAttr.split(/\s+/)) {
    const m = token.match(/^(\d+)x(\d+)$/i);
    if (m) {
      max = Math.max(max, Number(m[1]), Number(m[2]));
    }
  }
  return max;
}

/**
 * Extract the best HTTPS PNG icon candidate from website HTML metadata,
 * prioritizing `apple-touch-icon` (largest `sizes` first), then PNG `icon`.
 * @param {string | null | undefined} html
 * @param {string} baseUrl
 * @returns {string | null}
 */
export function extractHtmlIconUrl(html, baseUrl) {
  if (typeof html !== 'string' || !html.trim()) return null;
  /** @type {Array<{ priority: number, size: number, url: string }>} */
  const candidates = [];
  const linkRe = /<link\b[^>]*>/gi;
  let match;
  while ((match = linkRe.exec(html)) !== null) {
    const attrs = parseLinkAttributes(match[0]);
    const rel = (attrs.rel || '').toLowerCase();
    const href = attrs.href || '';
    if (!rel || !href) continue;

    let priority = 0;
    if (/\bapple-touch-icon(?:-precomposed)?\b/.test(rel)) {
      priority = 3;
    } else if (/\bicon\b/.test(rel) || /\bshortcut\s+icon\b/.test(rel)) {
      priority = 1;
    } else {
      continue;
    }

    let resolved;
    try {
      resolved = new URL(href, baseUrl);
    } catch {
      continue;
    }
    if (resolved.protocol !== 'https:') continue;

    const isPng =
      (attrs.type || '').toLowerCase().includes('png') || /\.png(?:[?#].*)?$/i.test(resolved.pathname);
    if (priority === 1 && !isPng) continue;
    if (isPng) priority += 1;

    candidates.push({
      priority,
      size: parseMaxIconSize(attrs.sizes),
      url: resolved.toString(),
    });
  }

  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.priority - a.priority || b.size - a.size);
  return candidates[0].url;
}
