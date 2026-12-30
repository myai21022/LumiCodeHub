/**
 * Pure helper functions for normalizing, deduplicating, merging, and tracking
 * LumiCodeHub redemption codes across gacha.gg, prydwen.gg, Fandom wikis,
 * and manual overrides.
 * Zero external dependencies so GitHub Actions can run directly on Node 22.
 */

import { hydrateCodeEntry } from './json-format.mjs';
import { isRestrictedServerList, parseServerCell } from './parse-sources.mjs';

export const GAME_IDS = [
  'wuwa',
  'nikke',
  'ba',
  're1999',
  'endfield',
  'nikki',
  'bd2',
  'gfl2',
  'azpr',
  'nte',
  'silver-palace',
  'ananta',
];

const UNKNOWN_EPOCH_ISO = '1970-01-01T00:00:00.000Z';

const WORD_NUMBERS = {
  one: '1',
  two: '2',
  three: '3',
  four: '4',
  five: '5',
  six: '6',
  seven: '7',
  eight: '8',
  nine: '9',
  ten: '10',
};

/**
 * Normalize a reward string so formatting stays consistent across sources.
 * Example: "Astrite x50" or "50 Astrite" -> "Astrite ×50"
 * @param {string} raw
 * @returns {string}
 */
export function normalizeRewardItem(raw) {
  if (typeof raw !== 'string') return '';
  let text = raw.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  if (!text) return '';

  if (/^(?:Redeem code for free|Rewards? not listed|Not listed|No rewards?|Unknown|TBD|TBA|N\/A)\b/i.test(text)) {
    return '';
  }

  text = text.replace(/^and\s+/i, '');

  // Normalize "x60 Item", "60x Item", "Item x60", "60 Item", or "Item 60" into "Item ×60"
  const leadingX = text.match(/^[x×]\s*(\d[\d,]*)\s+(.+)$/i);
  const prefixQty = text.match(/^(\d[\d,]*)\s*[x×]\s+(.+)$/i);
  const suffixQty = text.match(/^(.+?)\s*[x×]\s*(\d[\d,]*)$/i);
  const plainPrefixNum = text.match(/^(\d[\d,]*)\s+([a-zA-Z].+)$/);
  const wordPrefixNum = text.match(/^(one|two|three|four|five|six|seven|eight|nine|ten)\s+(.+)$/i);
  const plainSuffixNum = text.match(/^([a-zA-Z][a-zA-Z0-9\s'’:-]+?)\s+(\d[\d,]*)$/);

  if (leadingX) {
    text = `${leadingX[2].trim()} ×${leadingX[1]}`;
  } else if (prefixQty) {
    text = `${prefixQty[2].trim()} ×${prefixQty[1]}`;
  } else if (suffixQty) {
    text = `${suffixQty[1].trim()} ×${suffixQty[2]}`;
  } else if (plainPrefixNum && !/^\d{1,2}(?:st|nd|rd|th)$/i.test(plainPrefixNum[1])) {
    text = `${plainPrefixNum[2].trim()} ×${plainPrefixNum[1]}`;
  } else if (wordPrefixNum) {
    const qty = WORD_NUMBERS[wordPrefixNum[1].toLowerCase()];
    if (qty) text = `${wordPrefixNum[2].trim()} ×${qty}`;
  } else if (
    plainSuffixNum &&
    !/\b(?:Type|Version|Part|Tier|Chapter|Level|Lv|Day|Rank|Volume|Vol\.?|Hour|Hrs?|H)$/i.test(
      plainSuffixNum[1].trim()
    ) &&
    !/^20\d{2}$/.test(plainSuffixNum[2])
  ) {
    text = `${plainSuffixNum[1].trim()} ×${plainSuffixNum[2]}`;
  }

  return text;
}

/**
 * Split a comma-, semicolon-, or newline-delimited reward string.
 * @param {string | string[] | null | undefined} raw
 * @returns {string[]}
 */
export function parseRewardString(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw.map(normalizeRewardItem).filter(Boolean);
  }
  if (typeof raw !== 'string') return [];

  return raw
    .split(/(?:\r?\n|;|,(?!\d{3}(?!\d)))/)
    .map(normalizeRewardItem)
    .filter(Boolean);
}

/**
 * Normalize canonical lookup key for case-insensitive deduplication.
 * @param {string} code
 * @returns {string}
 */
export function canonicalCode(code) {
  return String(code ?? '').trim().toUpperCase();
}

function pickRicherRewards(prevRewards, nextRewards) {
  const prev = Array.isArray(prevRewards) ? prevRewards.filter(Boolean) : [];
  const next = Array.isArray(nextRewards) ? nextRewards.filter(Boolean) : [];
  if (next.length === 0) return prev;
  if (prev.length === 0) return next;
  if (next.length > prev.length) return next;
  if (prev.length > next.length) return prev;
  return next.join('').length > prev.join('').length ? next : prev;
}

function pickEarliestIso(a, b) {
  const msA = a ? Date.parse(a) : Number.NaN;
  const msB = b ? Date.parse(b) : Number.NaN;
  const validA = Number.isFinite(msA) && a !== UNKNOWN_EPOCH_ISO;
  const validB = Number.isFinite(msB) && b !== UNKNOWN_EPOCH_ISO;
  if (validA && validB) return msA <= msB ? a : b;
  if (validA) return a;
  if (validB) return b;
  return a || b || null;
}

function mergeSources(current, extra) {
  return [...new Set([...(current || []), ...(extra || [])])].sort();
}

function getWikiInfo(wikiExpiry, key) {
  if (!wikiExpiry) return null;
  if (wikiExpiry instanceof Map) return wikiExpiry.get(key) || null;
  if (typeof wikiExpiry === 'object') {
    if (wikiExpiry.expiryByCode && typeof wikiExpiry.expiryByCode === 'object') {
      return wikiExpiry.expiryByCode[key] || null;
    }
    if (Object.prototype.hasOwnProperty.call(wikiExpiry, key)) {
      return wikiExpiry[key] || null;
    }
  }
  return null;
}

/**
 * Merge code data for a single game across existing archive, `gacha-gg`,
 * `prydwen`, `wiki-fandom` enrichment, and `manual-codes.json` overrides.
 */
export function mergeGameCodes({
  existing = [],
  gachaGg = null,
  prydwen = null,
  wikiFandom = null,
  manualAddOrOverride = [],
  manualForceExpire = [],
  nowIso = new Date().toISOString(),
  maxExpired = 60,
}) {
  const nowMs = Date.parse(nowIso);
  const anyPrimaryOk = gachaGg !== null || prydwen !== null;

  /** @type {Map<string, any>} */
  const map = new Map();
  const inactiveOrder = new Map();

  // 1. Seed with existing entries (hydrating omitted compact defaults)
  for (const item of existing || []) {
    if (!item || typeof item.code !== 'string') continue;
    const key = canonicalCode(item.code);
    if (!key) continue;
    const hydrated = hydrateCodeEntry(item);
    map.set(key, {
      code: item.code.trim(),
      status: hydrated.status,
      rewards: hydrated.rewards.map(normalizeRewardItem).filter(Boolean),
      sources: [...hydrated.sources],
      permanent: hydrated.permanent,
      regional: hydrated.regional,
      servers: [...hydrated.servers],
      firstSeenAt: hydrated.firstSeenAt,
      expiresAt: hydrated.expiresAt,
      expiredAt: hydrated.expiredAt,
      note: hydrated.note,
    });
  }

  const seenActive = new Set();
  const seenExpired = new Set();
  const manualOverrideKeys = new Set(
    (manualAddOrOverride || [])
      .filter((entry) => entry && typeof entry.code === 'string')
      .map((entry) => canonicalCode(entry.code))
  );

  const upsertActive = (item, sourceName) => {
    if (!item || typeof item.code !== 'string') return;
    const code = item.code.trim();
    const key = canonicalCode(code);
    if (!key) return;
    seenActive.add(key);

    const prev = map.get(key);
    const incomingRewards = parseRewardString(item.rewards);
    const incomingServers = Array.isArray(item.servers)
      ? item.servers.flatMap((s) => parseServerCell(String(s)))
      : [];
    const nextServers =
      incomingServers.length > 0 ? [...new Set(incomingServers)] : prev?.servers ? [...prev.servers] : [];

    const nextFirstSeen = pickEarliestIso(prev?.firstSeenAt, item.firstSeenAt) || nowIso;
    const nextPermanent = Boolean(item.permanent || prev?.permanent);
    const nextExpiresAt = nextPermanent ? null : item.expiresAt || prev?.expiresAt || null;

    map.set(key, {
      code: prev?.code || code,
      status: 'active',
      rewards: pickRicherRewards(prev?.rewards, incomingRewards),
      sources: mergeSources(prev?.sources, [sourceName]),
      permanent: nextPermanent,
      regional: Boolean(prev?.regional || isRestrictedServerList(nextServers)),
      servers: nextServers,
      firstSeenAt: nextFirstSeen,
      expiresAt: nextExpiresAt,
      expiredAt: null,
      note: prev?.note ?? item.note ?? null,
    });
  };

  const upsertExpired = (item, sourceName, idx) => {
    if (!item || typeof item.code !== 'string') return;
    const code = item.code.trim();
    const key = canonicalCode(code);
    if (!key) return;
    seenExpired.add(key);
    if (!inactiveOrder.has(key)) inactiveOrder.set(key, idx);

    const prev = map.get(key);
    const incomingRewards = parseRewardString(item.rewards);
    if (seenActive.has(key)) {
      // Active in another live source wins; only enrich missing rewards.
      if (prev) prev.rewards = pickRicherRewards(prev.rewards, incomingRewards);
      return;
    }

    const nextFirstSeen =
      pickEarliestIso(prev?.firstSeenAt, item.firstSeenAt) || UNKNOWN_EPOCH_ISO;
    const nextExpiresAt = item.expiresAt || prev?.expiresAt || null;
    const nextExpiredAt = prev?.expiredAt || item.expiresAt || null;

    map.set(key, {
      code: prev?.code || code,
      status: 'expired',
      rewards: pickRicherRewards(prev?.rewards, incomingRewards),
      sources: mergeSources(prev?.sources, [sourceName]),
      permanent: false,
      regional: Boolean(prev?.regional),
      servers: prev?.servers ? [...prev.servers] : [],
      firstSeenAt: nextFirstSeen,
      expiresAt: nextExpiresAt,
      expiredAt: nextExpiredAt,
      note: prev?.note ?? null,
    });
  };

  // 2. Apply `gacha-gg` active & expired lists
  if (gachaGg) {
    for (const item of gachaGg.active || []) upsertActive(item, 'gacha-gg');
    let expIdx = 0;
    for (const item of gachaGg.expired || []) {
      upsertExpired(item, 'gacha-gg', expIdx);
      expIdx += 1;
    }
  }

  // 3. Apply `prydwen` active & expired lists (richer expiry timestamps when available)
  if (prydwen) {
    for (const item of prydwen.active || []) {
      upsertActive(item, 'prydwen');
      const key = canonicalCode(item.code);
      const curr = map.get(key);
      if (curr && item.expiresAt && !curr.permanent) {
        curr.expiresAt = item.expiresAt;
      }
    }
    let expIdx = inactiveOrder.size;
    for (const item of prydwen.expired || []) {
      upsertExpired(item, 'prydwen', expIdx);
      expIdx += 1;
    }
  }

  // 4. Transition previously active upstream-only codes that disappeared from all live feeds
  if (anyPrimaryOk) {
    for (const [key, entry] of map.entries()) {
      if (entry.status !== 'active') continue;
      if (manualOverrideKeys.has(key) || entry.sources.includes('manual')) continue;
      const seenOnlyManual = entry.sources.length === 1 && entry.sources[0] === 'manual';
      if (seenOnlyManual) continue;
      if (!seenActive.has(key) || seenExpired.has(key)) {
        // Keep active only if explicitly seen active in a live feed and not marked expired
        if (!seenActive.has(key)) {
          entry.status = 'expired';
          entry.expiredAt = entry.expiredAt || nowIso;
        }
      }
    }
  }

  // 5. Enrich existing codes with Fandom wiki expiry/permanent/server/reward metadata
  //    (never injects unverified wiki rows or resurrects expired codes).
  if (wikiFandom) {
    for (const [key, entry] of map.entries()) {
      const info = getWikiInfo(wikiFandom, key);
      if (!info) continue;
      let enriched = false;

      if (info.permanent && entry.status === 'active') {
        entry.permanent = true;
        entry.expiresAt = null;
        enriched = true;
      } else if (info.expiresAt && !entry.permanent) {
        if (entry.status === 'active' && !entry.expiresAt) {
          entry.expiresAt = info.expiresAt;
          enriched = true;
        } else if (entry.status === 'expired' && !entry.expiresAt) {
          entry.expiresAt = info.expiresAt;
          entry.expiredAt = entry.expiredAt || info.expiresAt;
          enriched = true;
        }
      }

      if (Array.isArray(info.servers) && info.servers.length > 0 && entry.servers.length === 0) {
        entry.servers = [...info.servers];
        if (isRestrictedServerList(info.servers)) entry.regional = true;
        enriched = true;
      }

      if (Array.isArray(info.rewards) && info.rewards.length > 0 && entry.rewards.length === 0) {
        entry.rewards = parseRewardString(info.rewards);
        enriched = true;
      }

      if (enriched) {
        entry.sources = mergeSources(entry.sources, ['wiki-fandom']);
      }
    }
  }

  // 6. Apply manual overrides (highest priority)
  const forceExpireSet = new Set(
    (manualForceExpire || []).map((c) => canonicalCode(c)).filter(Boolean)
  );

  for (const rawOverride of manualAddOrOverride || []) {
    if (!rawOverride || typeof rawOverride.code !== 'string') continue;
    const key = canonicalCode(rawOverride.code);
    if (!key) continue;
    const prev = map.get(key);
    const nextRewards =
      Array.isArray(rawOverride.rewards) && rawOverride.rewards.length > 0
        ? parseRewardString(rawOverride.rewards)
        : prev?.rewards || [];
    const nextServers =
      rawOverride.servers !== undefined
        ? Array.isArray(rawOverride.servers)
          ? [...rawOverride.servers]
          : parseServerCell(String(rawOverride.servers))
        : prev?.servers
          ? [...prev.servers]
          : [];

    const nextEntry = {
      code: rawOverride.code.trim(),
      status: rawOverride.status === 'expired' ? 'expired' : 'active',
      rewards: nextRewards,
      sources: mergeSources(prev?.sources || [], ['manual']),
      permanent:
        rawOverride.permanent !== undefined
          ? Boolean(rawOverride.permanent)
          : Boolean(prev?.permanent),
      regional:
        rawOverride.regional !== undefined
          ? Boolean(rawOverride.regional)
          : Boolean(prev?.regional),
      servers: nextServers,
      firstSeenAt: rawOverride.firstSeenAt || prev?.firstSeenAt || nowIso,
      expiresAt:
        rawOverride.expiresAt !== undefined
          ? rawOverride.expiresAt
          : prev?.expiresAt || null,
      expiredAt:
        rawOverride.status === 'expired'
          ? rawOverride.expiredAt || prev?.expiredAt || nowIso
          : null,
      note: rawOverride.note !== undefined ? rawOverride.note : prev?.note || null,
    };

    if (rawOverride.regional === undefined && isRestrictedServerList(nextEntry.servers)) {
      nextEntry.regional = true;
    }

    map.set(key, nextEntry);
  }

  // 7. Apply forceExpire list and expiresAt wall-clock expiration
  for (const [key, entry] of map.entries()) {
    if (forceExpireSet.has(key)) {
      entry.status = 'expired';
      entry.expiredAt = entry.expiredAt || nowIso;
      continue;
    }
    if (entry.expiresAt && !entry.permanent && !Number.isNaN(nowMs)) {
      const expMs = Date.parse(entry.expiresAt);
      if (!Number.isNaN(expMs) && expMs <= nowMs && entry.status === 'active') {
        entry.status = 'expired';
        entry.expiredAt = entry.expiredAt || entry.expiresAt;
      }
    }
  }

  // 8. Split, sort, and cap expired history
  const active = [];
  const expired = [];
  for (const entry of map.values()) {
    if (entry.status === 'active') active.push(entry);
    else expired.push(entry);
  }

  active.sort((a, b) => {
    if (a.permanent !== b.permanent) return a.permanent ? 1 : -1;
    const expA = a.expiresAt ? Date.parse(a.expiresAt) : Number.NaN;
    const expB = b.expiresAt ? Date.parse(b.expiresAt) : Number.NaN;
    const hasExpA = Number.isFinite(expA);
    const hasExpB = Number.isFinite(expB);
    if (hasExpA !== hasExpB) return hasExpA ? -1 : 1;
    if (hasExpA && hasExpB && expA !== expB) return expA - expB;
    const tDiff = Date.parse(b.firstSeenAt || 0) - Date.parse(a.firstSeenAt || 0);
    if (tDiff !== 0) return tDiff;
    return a.code.localeCompare(b.code);
  });

  const parseFiniteMs = (value) => {
    const ms = value ? Date.parse(value) : Number.NaN;
    return Number.isFinite(ms) ? ms : Number.NaN;
  };

  expired.sort((a, b) => {
    const expA = parseFiniteMs(a.expiresAt);
    const expB = parseFiniteMs(b.expiresAt);
    const endA = parseFiniteMs(a.expiredAt);
    const endB = parseFiniteMs(b.expiredAt);
    const hasDateA = Number.isFinite(expA) || Number.isFinite(endA);
    const hasDateB = Number.isFinite(expB) || Number.isFinite(endB);
    if (hasDateA !== hasDateB) return hasDateA ? -1 : 1;
    if (hasDateA && hasDateB) {
      const tsA = Number.isFinite(endA) ? endA : expA;
      const tsB = Number.isFinite(endB) ? endB : expB;
      if (tsB !== tsA) return tsB - tsA;
      return a.code.localeCompare(b.code);
    }
    const orderA = inactiveOrder.get(canonicalCode(a.code));
    const orderB = inactiveOrder.get(canonicalCode(b.code));
    if (orderA !== undefined && orderB !== undefined && orderA !== orderB) {
      return orderA - orderB;
    }
    if (orderA !== undefined) return -1;
    if (orderB !== undefined) return 1;
    return a.code.localeCompare(b.code);
  });

  return [...active, ...expired.slice(0, maxExpired)];
}

/**
 * Compare two datasets ignoring `updatedAt` and latency jitter so no-op syncs
 * do not trigger spurious commits in GitHub Actions.
 */
export function hasSubstantialChanges(prevData, nextData) {
  if (!prevData || !prevData.games) return true;
  if (!prevData.sourceDetails && nextData?.sourceDetails) return true;
  const prevDetailKeys = Object.keys(prevData.sourceDetails || {}).sort().join(',');
  const nextDetailKeys = Object.keys(nextData?.sourceDetails || {}).sort().join(',');
  if (prevDetailKeys !== nextDetailKeys) return true;

  const normalize = (dataset) => {
    const obj = {};
    for (const gameId of GAME_IDS) {
      const list = Array.isArray(dataset.games?.[gameId]) ? dataset.games[gameId] : [];
      obj[gameId] = list.map((item) => {
        const hydrated = hydrateCodeEntry(item);
        return {
          code: hydrated.code,
          status: hydrated.status,
          rewards: hydrated.rewards,
          sources: [...hydrated.sources].sort(),
          permanent: hydrated.permanent,
          regional: hydrated.regional,
          servers: hydrated.servers,
          firstSeenAt: hydrated.firstSeenAt || null,
          expiresAt: hydrated.expiresAt || null,
          expiredAt: hydrated.expiredAt || null,
          note: hydrated.note || null,
        };
      });
    }
    return JSON.stringify(obj);
  };

  return normalize(prevData) !== normalize(nextData);
}
