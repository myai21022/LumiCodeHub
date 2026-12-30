/**
 * Zero-dependency HTML / Gatsby JSON / MediaWiki wikitext parsers for
 * LumiCodeHub's multi-source redemption code pipeline:
 * - gacha.gg HTML (`https://www.gacha.gg/<slug>/codes`)
 * - prydwen.gg Gatsby page-data JSON or HTML fallback
 * - Fandom MediaWiki API wikitext (`reverse1999`, `bluearchive`, `wutheringwaves`)
 */

import { isBotChallengeHtml } from './http-cache.mjs';

export const GACHA_GG_CORE_SLUGS = {
  wuwa: 'wuthering-waves',
  nikke: 'nikke',
  ba: 'blue-archive',
  re1999: 'reverse-1999',
  endfield: 'arknights-endfield',
  nikki: 'infinity-nikki',
  bd2: 'brown-dust-2',
  nte: 'neverness-to-everness',
  'silver-palace': 'silver-palace',
};

export const GACHA_GG_OPTIONAL_SLUGS = {
  azpr: 'azur-promilia',
  ananta: 'ananta',
};

export const GACHA_GG_SLUGS = {
  ...GACHA_GG_CORE_SLUGS,
  ...GACHA_GG_OPTIONAL_SLUGS,
};

export const PRYDWEN_SLUGS = {
  wuwa: 'wuthering-waves',
  nikke: 'nikke',
  endfield: 'arknights-endfield',
};

export const FANDOM_WIKI_SOURCES = {
  re1999: {
    api: 'https://reverse1999.fandom.com/api.php',
    pages: ['Promotional_Code'],
  },
  ba: {
    api: 'https://bluearchive.fandom.com/api.php',
    pages: ['Coupon', 'Redemption_Code'],
  },
  wuwa: {
    api: 'https://wutheringwaves.fandom.com/api.php',
    pages: ['Redemption_Code'],
  },
};

const MONTH_MAP = {
  jan: 1,
  january: 1,
  feb: 2,
  february: 2,
  mar: 3,
  march: 3,
  apr: 4,
  april: 4,
  may: 5,
  jun: 6,
  june: 6,
  jul: 7,
  july: 7,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  dec: 12,
  december: 12,
};

const NAMED_TZ_OFFSETS = {
  UTC: 0,
  GMT: 0,
  Z: 0,
  PT: -8 * 60,
  PST: -8 * 60,
  PDT: -7 * 60,
  ET: -5 * 60,
  EST: -5 * 60,
  EDT: -4 * 60,
  CT: -6 * 60,
  CST: 8 * 60, // China / Taiwan standard in gacha game announcements
  HKT: 8 * 60,
  SGT: 8 * 60,
  JST: 9 * 60,
  KST: 9 * 60,
  CET: 1 * 60,
  CEST: 2 * 60,
};

const SERVER_ORDER = ['GLOBAL', 'SEA', 'SAR', 'NA', 'EU', 'CN'];

const SERVER_TOKEN_MAP = {
  all: ['ALL'],
  any: ['ALL'],
  every: ['ALL'],
  global: ['GLOBAL'],
  glb: ['GLOBAL'],
  int: ['GLOBAL'],
  international: ['GLOBAL'],
  sea: ['SEA'],
  asia: ['SEA'],
  sar: ['SAR'],
  tw: ['SAR'],
  hk: ['SAR'],
  mo: ['SAR'],
  twhkmo: ['SAR'],
  'tw/hk/mo': ['SAR'],
  na: ['NA'],
  america: ['NA'],
  americas: ['NA'],
  us: ['NA'],
  eu: ['EU'],
  europe: ['EU'],
  cn: ['CN'],
  china: ['CN'],
  mainland: ['CN'],
};

const PLACEHOLDER_REWARD_RE = /^(?:rewards?\s+not\s+listed|not\s+listed|no\s+rewards?|unknown|tbd|tba|n\/a|none|-+)$/i;

const CJK_RE = /[\u3400-\u9fff\uf900-\ufaff]/;

/**
 * Decode common HTML entities without external packages.
 * @param {string} value
 * @returns {string}
 */
export function decodeHtmlEntities(value) {
  if (typeof value !== 'string' || !value) return '';
  return value
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;|&#x27;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/&times;/gi, '×')
    .replace(/&ndash;/gi, '-')
    .replace(/&mdash;/gi, '—')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    });
}

function stripTags(html) {
  return decodeHtmlEntities(
    String(html ?? '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<svg[\s\S]*?<\/svg>/gi, '')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function formatRewardPair(name, qty) {
  const cleanName = String(name ?? '').replace(/\s+/g, ' ').trim();
  const cleanQty = String(qty ?? '').replace(/\s+/g, '').trim();
  if (!cleanName || PLACEHOLDER_REWARD_RE.test(cleanName)) return '';
  if (!cleanQty) return cleanName;
  return `${cleanName} ×${cleanQty}`;
}

function isValidCodeToken(code) {
  if (typeof code !== 'string') return false;
  const trimmed = code.trim();
  if (trimmed.length < 3 || trimmed.length > 48) return false;
  if (/\s/.test(trimmed)) return false;
  if (/https?:\/\/|www\./i.test(trimmed)) return false;
  if (/[[\]{}<>/:;=,"'`]/.test(trimmed)) return false;
  if (!/[A-Za-z0-9]/.test(trimmed)) return false;
  if (/^(?:code|copy|redeem|redeemed|working|expired|active|new|rewards?|unknown|none|n\/a|tbd|tba)$/i.test(trimmed)) {
    return false;
  }
  return true;
}

/**
 * Return true iff the server list restricts a code to specific regional servers.
 * @param {string[] | null | undefined} servers
 * @returns {boolean}
 */
export function isRestrictedServerList(servers) {
  return (
    Array.isArray(servers) &&
    servers.length > 0 &&
    !servers.includes('ALL') &&
    !servers.includes('GLOBAL')
  );
}

/**
 * Parse a raw server cell string into canonical ServerRegion tags.
 * @param {string | null | undefined} rawServer
 * @returns {string[]}
 */
export function parseServerCell(rawServer) {
  if (typeof rawServer !== 'string') return [];
  const cleaned = stripTags(rawServer)
    .replace(/\[\[[^|\]]*\|([^\]]+)\]\]/g, '$1')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .trim();
  if (!cleaned || cleaned.length > 48 || CJK_RE.test(cleaned)) return [];
  if (/\b(?:except|excluding)\b/i.test(cleaned)) return [];

  const normalized = cleaned.replace(/\btw\s*\/\s*hk\s*\/\s*(?:mo|macao|macau)\b/gi, 'SAR');
  const tokens = normalized
    .split(/[,;/&+\s()]+/)
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) return [];

  const found = new Set();
  let unmatched = 0;
  for (const token of tokens) {
    const mapped = SERVER_TOKEN_MAP[token];
    if (mapped) {
      for (const s of mapped) found.add(s);
    } else {
      unmatched += 1;
    }
  }
  if (found.size === 0 || unmatched > found.size) return [];
  if (found.has('ALL')) return ['ALL'];
  return SERVER_ORDER.filter((s) => found.has(s));
}

function parseTzOffsetMinutes(rawTz) {
  if (!rawTz) return 0;
  const trimmed = String(rawTz).trim().toUpperCase().replace(/[()]/g, '');
  const numeric = trimmed.match(/^(?:UTC|GMT)?\s*([+-])\s*(\d{1,2})(?::?(\d{2}))?$/i);
  if (numeric) {
    const sign = numeric[1] === '-' ? -1 : 1;
    const hours = Number(numeric[2]);
    const mins = Number(numeric[3] || 0);
    if (hours <= 14 && mins < 60) return sign * (hours * 60 + mins);
  }
  if (Object.prototype.hasOwnProperty.call(NAMED_TZ_OFFSETS, trimmed)) {
    return NAMED_TZ_OFFSETS[trimmed];
  }
  return 0;
}

function buildIsoFromParts(year, month, day, rawTime, rawTz) {
  if (!Number.isInteger(year) || year < 2020 || year > 2100) return null;
  if (!Number.isInteger(month) || month < 1 || month > 12) return null;
  if (!Number.isInteger(day) || day < 1 || day > 31) return null;

  let hour = 23;
  let minute = 59;
  let second = 0;

  if (rawTime) {
    const tm = String(rawTime).trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i);
    if (tm) {
      hour = Number(tm[1]);
      minute = Number(tm[2]);
      second = Number(tm[3] || 0);
      const meridiem = tm[4]?.toUpperCase();
      if (meridiem === 'PM' && hour < 12) hour += 12;
      if (meridiem === 'AM' && hour === 12) hour = 0;
    }
  }

  if (hour > 23 || minute > 59 || second > 59) return null;
  const offsetMin = parseTzOffsetMinutes(rawTz);
  const utcMs = Date.UTC(year, month - 1, day, hour, minute, second) - offsetMin * 60_000;
  const date = new Date(utcMs);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

/**
 * Parse a flexible date/time string (ISO, "December 13, 2026 08:00 (PT)",
 * "2027-01-15 23:59 UTC+8", "26 Dec 2026", "01/25/2027") into UTC ISO string.
 * Returns `{ expiresAt, permanent }`.
 * @param {string | null | undefined} raw
 * @param {string} [nowIso]
 * @returns {{ expiresAt: string | null, permanent: boolean }}
 */
export function parseFlexibleTimestamp(raw, nowIso = new Date().toISOString()) {
  if (typeof raw !== 'string') return { expiresAt: null, permanent: false };
  const cleaned = stripTags(raw)
    .replace(/^(?:valid\s+until|expires?\s*(?:on|at)?|expiry|until|ends?\s*(?:on|at)?)\s*:?\s*/i, '')
    .trim();
  if (!cleaned) return { expiresAt: null, permanent: false };

  if (/^(?:permanent|indefinite|never|no\s+expir(?:y|ation)|none\s*\(permanent\))$/i.test(cleaned)) {
    return { expiresAt: null, permanent: true };
  }
  if (/^(?:unknown|tbd|tba|n\/a|\?+|\?+\/\?+\/\?+|-+|until\s+further\s+notice)$/i.test(cleaned)) {
    return { expiresAt: null, permanent: false };
  }

  // Direct ISO 8601
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(cleaned)) {
    const ms = Date.parse(cleaned);
    if (!Number.isNaN(ms)) {
      return { expiresAt: new Date(ms).toISOString(), permanent: false };
    }
  }

  // YYYY-MM-DD or YYYY/MM/DD with optional time and tz
  const isoLike = cleaned.match(
    /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[\s,T]+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*(?:AM|PM))?))?(?:\s*\(?((?:UTC|GMT)(?:[+-]\d{1,2}(?::?\d{2})?)?|[A-Z]{2,4})\)?)?/i
  );
  if (isoLike) {
    return {
      expiresAt: buildIsoFromParts(
        Number(isoLike[1]),
        Number(isoLike[2]),
        Number(isoLike[3]),
        isoLike[4],
        isoLike[5]
      ),
      permanent: false,
    };
  }

  // Month DD, YYYY with optional time and tz
  const mdy = cleaned.match(
    /^([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})(?:[\s,]+(?:at\s+)?(\d{1,2}:\d{2}(?::\d{2})?(?:\s*(?:AM|PM))?))?(?:\s*\(?((?:UTC|GMT)(?:[+-]\d{1,2}(?::?\d{2})?)?|[A-Z]{2,4})\)?)?/i
  );
  if (mdy) {
    const month = MONTH_MAP[mdy[1].toLowerCase()];
    if (month) {
      return {
        expiresAt: buildIsoFromParts(Number(mdy[3]), month, Number(mdy[2]), mdy[4], mdy[5]),
        permanent: false,
      };
    }
  }

  // DD Month YYYY with optional time and tz
  const dmy = cleaned.match(
    /^(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+),?\s+(\d{4})(?:[\s,]+(?:at\s+)?(\d{1,2}:\d{2}(?::\d{2})?(?:\s*(?:AM|PM))?))?(?:\s*\(?((?:UTC|GMT)(?:[+-]\d{1,2}(?::?\d{2})?)?|[A-Z]{2,4})\)?)?/i
  );
  if (dmy) {
    const month = MONTH_MAP[dmy[2].toLowerCase()];
    if (month) {
      return {
        expiresAt: buildIsoFromParts(Number(dmy[3]), month, Number(dmy[1]), dmy[4], dmy[5]),
        permanent: false,
      };
    }
  }

  // DD Month (infer year relative to nowIso)
  const dmNoYear = cleaned.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})$/i);
  if (dmNoYear) {
    const month = MONTH_MAP[dmNoYear[2].toLowerCase()];
    const nowDate = new Date(Date.parse(nowIso) || Date.now());
    if (month) {
      const candidateYear = nowDate.getUTCFullYear();
      return {
        expiresAt: buildIsoFromParts(candidateYear, month, Number(dmNoYear[1]), null, 'UTC'),
        permanent: false,
      };
    }
  }

  // Unambiguous slash date DD/MM/YYYY or MM/DD/YYYY (skip ambiguous where both <= 12)
  const slash = cleaned.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (slash) {
    const a = Number(slash[1]);
    const b = Number(slash[2]);
    const year = Number(slash[3]);
    if (a > 12 && b <= 12) {
      return { expiresAt: buildIsoFromParts(year, b, a, null, 'UTC'), permanent: false };
    }
    if (b > 12 && a <= 12) {
      return { expiresAt: buildIsoFromParts(year, a, b, null, 'UTC'), permanent: false };
    }
  }

  return { expiresAt: null, permanent: false };
}

function parseAddedDate(raw, refIso) {
  const m = String(raw ?? '').match(/\bAdded\s+(\d{1,2})\s+([A-Za-z]{3,9})(?:\s+(\d{4}))?/i);
  if (!m) return null;
  const day = Number(m[1]);
  const month = MONTH_MAP[m[2].toLowerCase()];
  if (!month || day < 1 || day > 31) return null;

  const refMs = Date.parse(refIso);
  const refDate = new Date(Number.isNaN(refMs) ? Date.now() : refMs);
  let year = m[3] ? Number(m[3]) : refDate.getUTCFullYear();

  let candidateMs = Date.UTC(year, month - 1, day, 0, 0, 0);
  // If no explicit year and the candidate is more than 2 days in the future, it belongs to the previous year.
  if (!m[3] && candidateMs > refDate.getTime() + 2 * 86_400_000) {
    year -= 1;
    candidateMs = Date.UTC(year, month - 1, day, 0, 0, 0);
  }
  const d = new Date(candidateMs);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

function extractGachaGgRewards(liHtml) {
  const rewards = [];
  const seen = new Set();

  const pushReward = (value) => {
    const cleaned = String(value ?? '').replace(/\s+/g, ' ').trim();
    if (!cleaned || PLACEHOLDER_REWARD_RE.test(cleaned)) return;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    rewards.push(cleaned);
  };

  // Structured gacha.gg quantity + name pairs:
  // <span class="whitespace-nowrap"><span class="font-bold text-text">50<!-- --> </span><span class="text-semi">Astrite</span></span>
  const pairRe =
    /<span[^>]*class="[^"]*whitespace-nowrap[^"]*"[^>]*>\s*<span[^>]*class="[^"]*font-bold[^"]*"[^>]*>([\s\S]*?)<\/span>\s*<span[^>]*class="[^"]*text-semi[^"]*"[^>]*>([\s\S]*?)<\/span>\s*<\/span>/gi;
  let match;
  while ((match = pairRe.exec(liHtml)) !== null) {
    const qty = stripTags(match[1]).replace(/\s+/g, '');
    const item = stripTags(match[2]);
    if (/^\d[\d,]*$/.test(qty) && item) {
      pushReward(formatRewardPair(item, qty));
    }
  }

  if (rewards.length > 0) return rewards;

  // Fallback for non-numeric rewards:
  // 1) Real gacha.gg DOM: <span class="whitespace-nowrap"><span class="text-semi">Headwear: Flavorful Moments</span></span>
  const rewardSpansRe =
    /<span[^>]*class="[^"]*whitespace-nowrap[^"]*"[^>]*>\s*<span[^>]*class="[^"]*text-semi[^"]*"[^>]*>([\s\S]*?)<\/span>\s*<\/span>/gi;
  let rMatch;
  while ((rMatch = rewardSpansRe.exec(liHtml)) !== null) {
    const item = stripTags(rMatch[1]);
    if (item && !PLACEHOLDER_REWARD_RE.test(item)) {
      pushReward(item);
    }
  }
  if (rewards.length > 0) return rewards;

  // 2) Simplified DOM inside flex-wrap: <span class="flex flex-wrap"><span class="whitespace-nowrap">Headwear: Flavorful Moments</span></span>
  const flexIdx = liHtml.search(/<span[^>]*class="[^"]*flex\s+flex-wrap[^"]*"[^>]*>/i);
  if (flexIdx !== -1) {
    const plainSpanRe = /<span[^>]*class="[^"]*whitespace-nowrap[^"]*"[^>]*>([^<]+)<\/span>/gi;
    const flexTail = liHtml.slice(flexIdx);
    let pMatch;
    while ((pMatch = plainSpanRe.exec(flexTail)) !== null) {
      const item = stripTags(pMatch[1]);
      if (item && !PLACEHOLDER_REWARD_RE.test(item)) {
        pushReward(item);
      }
    }
  }

  return rewards;
}

function extractGachaGgReferenceIso(html, nowIso) {
  const modMatch = html.match(/"dateModified"\s*:\s*\\?"([^"\\]+)\\?"/i);
  if (modMatch) {
    const ms = Date.parse(modMatch[1]);
    if (!Number.isNaN(ms)) return new Date(ms).toISOString();
  }
  return nowIso;
}

function extractFirstUlItems(sectionHtml) {
  const ulMatch = sectionHtml.match(/<ul\b[^>]*>([\s\S]*?)<\/ul>/i);
  if (!ulMatch) return [];
  return [...ulMatch[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => m[1]);
}

function extractGachaGgCode(liHtml, { expired = false } = {}) {
  const preferred = expired
    ? liHtml.match(/<span[^>]*class="[^"]*line-through[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
    : liHtml.match(/<span[^>]*class="[^"]*select-all[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
  if (preferred) {
    const token = stripTags(preferred[1]);
    if (isValidCodeToken(token)) return token;
  }

  const codeTag = liHtml.match(/<code[^>]*>([\s\S]*?)<\/code>/i);
  if (codeTag) {
    const token = stripTags(codeTag[1]);
    if (isValidCodeToken(token)) return token;
  }

  const firstSpan = liHtml.match(/<span[^>]*>([\s\S]*?)<\/span>/i);
  if (firstSpan) {
    const token = stripTags(firstSpan[1]);
    if (isValidCodeToken(token)) return token;
  }

  return null;
}

/**
 * Parse a `https://www.gacha.gg/<slug>/codes` HTML page into active and expired codes.
 * Returns `null` if the page is empty, a bot challenge, or lacks a codes section.
 * @param {string} html
 * @param {string} gameId
 * @param {string} [nowIso]
 * @returns {{ active: any[], expired: any[], sourceModifiedAt: string | null } | null}
 */
export function parseGachaGgHtml(html, gameId, nowIso = new Date().toISOString()) {
  if (typeof html !== 'string' || !html.trim()) return null;
  if (isBotChallengeHtml(html)) return null;
  if (!gameId) return null;

  const workingHeadingIdx = html.search(/<h[23][^>]*>[^<]*Working codes[^<]*<\/h[23]>/i);
  const expiredHeadingIdx = html.search(/<h[23][^>]*>[^<]*Expired codes[^<]*<\/h[23]>/i);
  if (workingHeadingIdx === -1 && expiredHeadingIdx === -1) return null;

  const refIso = extractGachaGgReferenceIso(html, nowIso);
  const sourceModifiedAt = refIso !== nowIso ? refIso : null;

  const active = [];
  const expired = [];
  const activeKeys = new Set();
  const expiredKeys = new Set();

  if (workingHeadingIdx !== -1) {
    const tail = html.slice(workingHeadingIdx);
    const nextSectionRel = tail.slice(20).search(/<h[23][^>]*>[^<]*(?:Latest changes|How to redeem|Expired codes|tier list)[^<]*<\/h[23]>/i);
    const workingSlice = nextSectionRel !== -1 ? tail.slice(0, nextSectionRel + 20) : tail;
    const lis = extractFirstUlItems(workingSlice);

    for (const li of lis) {
      const code = extractGachaGgCode(li, { expired: false });
      if (!code) continue;
      const key = code.toUpperCase();
      if (activeKeys.has(key)) continue;
      activeKeys.add(key);

      const plainText = stripTags(li.replace(/<button[\s\S]*?<\/button>/gi, ''));
      const rewards = extractGachaGgRewards(li);
      const addedAt = parseAddedDate(plainText, refIso);

      let expiresAt = null;
      let permanent = false;
      const expMatch = plainText.match(/\b(?:Expires?|Valid\s+until)\s*:?\s*([A-Za-z0-9,:/+\-\s()]+?)(?:\s+(?:Added|Copy|Redeemed)|$)/i);
      if (expMatch) {
        const parsedExp = parseFlexibleTimestamp(expMatch[1], refIso);
        expiresAt = parsedExp.expiresAt;
        permanent = parsedExp.permanent;
      } else if (/\bpermanent\b/i.test(plainText)) {
        permanent = true;
      }

      const serversMatch = plainText.match(/\((GLOBAL|SEA|SAR|NA|EU|CN|TW\/HK\/MO)\)/i);
      const servers = serversMatch ? parseServerCell(serversMatch[1]) : [];

      active.push({
        code,
        rewards,
        firstSeenAt: addedAt,
        expiresAt,
        permanent,
        servers,
      });
    }
  }

  if (expiredHeadingIdx !== -1) {
    const expiredSlice = html.slice(expiredHeadingIdx);
    const lis = extractFirstUlItems(expiredSlice);

    for (const li of lis) {
      const code = extractGachaGgCode(li, { expired: true });
      if (!code) continue;
      const key = code.toUpperCase();
      if (activeKeys.has(key) || expiredKeys.has(key)) continue;
      expiredKeys.add(key);

      const rewards = extractGachaGgRewards(li);
      expired.push({
        code,
        rewards,
        firstSeenAt: null,
        expiresAt: null,
        permanent: false,
        servers: [],
      });
    }
  }

  if (active.length === 0 && expired.length === 0 && workingHeadingIdx === -1) {
    return null;
  }

  return { active, expired, sourceModifiedAt };
}

function normalizePrydwenRewards(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    const out = [];
    for (const item of raw) {
      if (typeof item === 'string') {
        const cleaned = stripTags(item);
        if (cleaned && !PLACEHOLDER_REWARD_RE.test(cleaned)) out.push(cleaned);
      } else if (item && typeof item === 'object') {
        const name = item.name || item.item || item.label || item.reward || '';
        const qty = item.amount ?? item.quantity ?? item.count ?? item.value ?? '';
        const formatted = formatRewardPair(name, qty);
        if (formatted) out.push(formatted);
      }
    }
    return out;
  }
  if (typeof raw === 'string') {
    const cleaned = stripTags(raw);
    if (!cleaned || PLACEHOLDER_REWARD_RE.test(cleaned)) return [];
    return cleaned
      .split(/(?:\r?\n|;|,(?!\d{3}(?!\d))|\s*\+\s*)/)
      .map((s) => s.trim())
      .filter((s) => s && !PLACEHOLDER_REWARD_RE.test(s));
  }
  return [];
}

function collectPrydwenCodeCandidates(node, out = [], depth = 0, ctxExpired = false) {
  if (!node || depth > 8) return out;
  if (Array.isArray(node)) {
    for (const item of node) {
      collectPrydwenCodeCandidates(item, out, depth + 1, ctxExpired);
    }
    return out;
  }
  if (typeof node !== 'object') return out;

  if (typeof node.code === 'string' && isValidCodeToken(node.code)) {
    const hasMeta =
      'reward' in node ||
      'rewards' in node ||
      'expired' in node ||
      'isExpired' in node ||
      'active' in node ||
      'status' in node ||
      'expiry' in node ||
      'expiresAt' in node ||
      'validUntil' in node ||
      'expires_at' in node;
    if (hasMeta) {
      out.push({ node, ctxExpired });
      return out;
    }
  }

  for (const [key, value] of Object.entries(node)) {
    const nextExpired = ctxExpired || /expired|inactive|archived|old/i.test(key);
    collectPrydwenCodeCandidates(value, out, depth + 1, nextExpired);
  }
  return out;
}

/**
 * Parse a `prydwen.gg` Gatsby `page-data.json` payload (object or JSON string)
 * or fallback HTML page. Returns `null` for empty/challenge/unrecognized input.
 * @param {any} payloadOrHtml
 * @param {string} gameId
 * @param {string} [nowIso]
 * @returns {{ active: any[], expired: any[] } | null}
 */
export function parsePrydwenPayload(payloadOrHtml, gameId, nowIso = new Date().toISOString()) {
  if (!payloadOrHtml || !gameId) return null;
  const nowMs = Date.parse(nowIso);

  let jsonObj = null;
  if (typeof payloadOrHtml === 'object') {
    jsonObj = payloadOrHtml;
  } else if (typeof payloadOrHtml === 'string') {
    if (isBotChallengeHtml(payloadOrHtml)) return null;
    const trimmed = payloadOrHtml.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        jsonObj = JSON.parse(trimmed);
      } catch {
        jsonObj = null;
      }
    }
  } else {
    return null;
  }

  const active = [];
  const expired = [];
  const seen = new Map();

  const pushEntry = (entry, isExpired) => {
    if (!entry || !isValidCodeToken(entry.code)) return;
    const key = entry.code.trim().toUpperCase();
    const prev = seen.get(key);
    if (prev && prev.status === 'active') return;
    if (prev && isExpired) return;
    const normalized = {
      code: entry.code.trim(),
      rewards: entry.rewards || [],
      firstSeenAt: entry.firstSeenAt || null,
      expiresAt: entry.expiresAt || null,
      permanent: Boolean(entry.permanent),
      servers: Array.isArray(entry.servers) ? entry.servers : [],
      status: isExpired ? 'expired' : 'active',
    };
    seen.set(key, normalized);
  };

  if (jsonObj) {
    const candidates = collectPrydwenCodeCandidates(jsonObj);
    if (candidates.length === 0) return null;

    for (const { node, ctxExpired } of candidates) {
      const code = String(node.code).trim();
      const rewards = normalizePrydwenRewards(node.rewards ?? node.reward ?? node.items ?? []);
      const rawExpiry =
        node.expiresAt ??
        node.expires_at ??
        node.expiry ??
        node.validUntil ??
        node.valid_until ??
        node.endDate ??
        null;
      const parsedExp =
        typeof rawExpiry === 'string'
          ? parseFlexibleTimestamp(rawExpiry, nowIso)
          : { expiresAt: null, permanent: false };
      const rawAdded = node.addedAt ?? node.added_at ?? node.discoveredAt ?? node.startDate ?? null;
      const parsedAdded =
        typeof rawAdded === 'string' ? parseFlexibleTimestamp(rawAdded, nowIso).expiresAt : null;

      let isExpired =
        ctxExpired ||
        node.expired === true ||
        node.isExpired === true ||
        node.active === false ||
        /^(?:expired|inactive)$/i.test(String(node.status ?? ''));

      if (parsedExp.expiresAt && !Number.isNaN(nowMs)) {
        const expMs = Date.parse(parsedExp.expiresAt);
        if (!Number.isNaN(expMs) && expMs <= nowMs) isExpired = true;
      }

      const servers = Array.isArray(node.servers)
        ? node.servers.flatMap((s) => parseServerCell(String(s)))
        : parseServerCell(node.server ?? node.region ?? '');

      pushEntry(
        {
          code,
          rewards,
          firstSeenAt: parsedAdded,
          expiresAt: parsedExp.expiresAt,
          permanent: Boolean(node.permanent) || parsedExp.permanent,
          servers: [...new Set(servers)],
        },
        isExpired
      );
    }
  } else if (typeof payloadOrHtml === 'string') {
    const html = payloadOrHtml;
    // Preferred: Prydwen Next.js App Router `<article class="code-card" data-code="..." data-expires-at="..." data-state="...">`
    const cardRe = /<article\b([^>]*class="[^"]*code-card[^"]*"[^>]*)>([\s\S]*?)<\/article>/gi;
    let cardMatch;
    while ((cardMatch = cardRe.exec(html)) !== null) {
      const attrs = cardMatch[1];
      const body = cardMatch[2];
      const codeAttr = attrs.match(/\bdata-code="([^"]+)"/i);
      const codeTag = body.match(/<code[^>]*>([\s\S]*?)<\/code>/i);
      const code = decodeHtmlEntities((codeAttr ? codeAttr[1] : codeTag ? codeTag[1] : '')).trim();
      if (!isValidCodeToken(code)) continue;

      const stateAttr = (attrs.match(/\bdata-state="([^"]+)"/i) || [])[1] || '';
      const manuallyExpired = /\bdata-manually-expired="true"/i.test(attrs);
      const groupAttr = (attrs.match(/\bdata-code-group="([^"]+)"/i) || [])[1] || '';
      const expAttr = (attrs.match(/\bdata-expires-at="([^"]+)"/i) || [])[1] || '';

      let expiresAt = null;
      let permanent = /\bpermanent\b/i.test(groupAttr);
      if (expAttr) {
        const parsedAttr = parseFlexibleTimestamp(expAttr, nowIso);
        expiresAt = parsedAttr.expiresAt;
        if (parsedAttr.permanent) permanent = true;
      } else {
        const timeAttr = body.match(/<time[^>]*dateTime="([^"]+)"/i);
        if (timeAttr) {
          expiresAt = parseFlexibleTimestamp(timeAttr[1], nowIso).expiresAt;
        } else {
          const expSpan = body.match(/class="[^"]*code-expiry[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
          if (expSpan) {
            const parsedSpan = parseFlexibleTimestamp(stripTags(expSpan[1]), nowIso);
            expiresAt = parsedSpan.expiresAt;
            if (parsedSpan.permanent) permanent = true;
          }
        }
      }

      const rewards = [];
      const seenRew = new Set();
      const rewRe = /<span[^>]*class="[^"]*code-reward[^"]*"[^>]*>([\s\S]*?)<\/span>\s*(?:<\/span>)?/gi;
      // Parse nested `<span class="code-reward"><img/><span>Name <strong>×2</strong></span></span>` safely
      const rewardBlockMatch = body.match(/<p[^>]*class="[^"]*code-rewards[^"]*"[^>]*>([\s\S]*?)<\/p>/i);
      if (rewardBlockMatch) {
        const items = rewardBlockMatch[1].split(/<span[^>]*class="[^"]*code-reward[^"]*"[^>]*>/i).slice(1);
        for (const chunk of items) {
          const qtyMatch = chunk.match(/<strong[^>]*>([\s\S]*?)<\/strong>/i);
          const cleanChunk = stripTags(chunk.replace(/<strong[^>]*>[\s\S]*?<\/strong>/i, ' '));
          const rawQty = qtyMatch ? stripTags(qtyMatch[1]).replace(/[×x\s]/gi, '') : '';
          const formatted = rawQty && /^\d[\d,]*$/.test(rawQty)
            ? formatRewardPair(cleanChunk, rawQty)
            : cleanChunk;
          if (formatted && !PLACEHOLDER_REWARD_RE.test(formatted)) {
            const key = formatted.toLowerCase();
            if (!seenRew.has(key)) {
              seenRew.add(key);
              rewards.push(formatted);
            }
          }
        }
      } else {
        let rm;
        while ((rm = rewRe.exec(body)) !== null) {
          const cleaned = stripTags(rm[1]);
          if (cleaned && !PLACEHOLDER_REWARD_RE.test(cleaned)) rewards.push(cleaned);
        }
      }

      let isExpired = manuallyExpired || /^expired$/i.test(stateAttr);
      if (expiresAt && !Number.isNaN(nowMs) && Date.parse(expiresAt) <= nowMs) {
        isExpired = true;
      }

      const serversMatch = stripTags(body).match(/\((GLOBAL|SEA|SAR|NA|EU|CN|TW\/HK\/MO)\)/i);
      const servers = serversMatch ? parseServerCell(serversMatch[1]) : [];

      pushEntry(
        {
          code,
          rewards,
          firstSeenAt: null,
          expiresAt: permanent ? null : expiresAt,
          permanent,
          servers,
        },
        isExpired
      );
    }

    // Legacy HTML fallback strictly restricted to <code> tokens inside sections titled "codes"
    if (seen.size === 0) {
      const hasCodesHeading = /<h[123][^>]*>[^<]*(?:active|working|expired)?\s*codes?[^<]*<\/h[123]>/i.test(html);
      if (!hasCodesHeading) return null;
      const expSplitIdx = html.search(/<h[23][^>]*>[^<]*Expired\s+codes?[^<]*<\/h[23]>/i);
      const segments = [
        { html: expSplitIdx !== -1 ? html.slice(0, expSplitIdx) : html, expired: false },
        ...(expSplitIdx !== -1 ? [{ html: html.slice(expSplitIdx), expired: true }] : []),
      ];
      for (const seg of segments) {
        const blockRe = /<(?:div|tr|li)[^>]*class="[^"]*(?:code-item|single-code|codes-row|code-box)[^"]*"[^>]*>([\s\S]*?)<\/(?:div|tr|li)>/gi;
        let match;
        while ((match = blockRe.exec(seg.html)) !== null) {
          const block = match[1];
          const codeMatch = block.match(/<code[^>]*>\s*([A-Z0-9][A-Z0-9_-]{3,31})\s*<\/code>/i);
          if (!codeMatch) continue;
          const code = codeMatch[1].trim();
          if (!isValidCodeToken(code)) continue;
          const text = stripTags(block);
          const expMatch = text.match(/(?:expires?|valid\s+until|until)\s*:?\s*([^|•\n]+)/i);
          const parsedExp = expMatch
            ? parseFlexibleTimestamp(expMatch[1], nowIso)
            : { expiresAt: null, permanent: /\bpermanent\b/i.test(text) };
          let isExpired = seg.expired;
          if (parsedExp.expiresAt && !Number.isNaN(nowMs) && Date.parse(parsedExp.expiresAt) <= nowMs) {
            isExpired = true;
          }
          pushEntry(
            {
              code,
              rewards: [],
              firstSeenAt: null,
              expiresAt: parsedExp.expiresAt,
              permanent: parsedExp.permanent,
              servers: [],
            },
            isExpired
          );
        }
      }
    }

    if (seen.size === 0) return null;
  }

  for (const entry of seen.values()) {
    const { status, ...rest } = entry;
    if (status === 'active') active.push(rest);
    else expired.push(rest);
  }

  return { active, expired };
}

function cleanWikiInlineText(raw) {
  return decodeHtmlEntities(
    String(raw ?? '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '')
      .replace(/<ref[^>]*\/>/gi, '')
      .replace(/<\/?(?:code|small|span|b|i|strong|em|br)[^>]*>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\[\[[^|\]]*\|([^\]]+)\]\]/g, '$1')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/'{2,}/g, '')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function extractWikiCardListRewards(raw) {
  const rewards = [];
  const text = String(raw ?? '');

  // Reverse: 1999 format: {{Item Box|50|Clear Drop|6}}
  const itemBoxRe = /\{\{\s*Item\s*Box\s*\|\s*([^|{}]+)\|\s*([^|{}]+)(?:\|[^{}]*)?\}\}/gi;
  let m;
  while ((m = itemBoxRe.exec(text)) !== null) {
    const formatted = formatRewardPair(cleanWikiInlineText(m[2]), cleanWikiInlineText(m[1]).replace(/\s+/g, ''));
    if (formatted) rewards.push(formatted);
  }
  if (rewards.length > 0) return rewards;

  // Wuthering Waves format: {{Card List|Astrite*50;Shell Credit*10000|delim=;}}
  const cardListMatch = text.match(/\{\{\s*Card\s*List\s*\|\s*([\s\S]*?)\}\}/i);
  if (cardListMatch) {
    const body = cardListMatch[1].replace(/\|\s*delim\s*=[^|]*/gi, '');
    for (const part of body.split(';')) {
      const cleaned = cleanWikiInlineText(part);
      if (!cleaned) continue;
      const star = cleaned.match(/^(.+?)\s*[*×x]\s*([\d,]+)$/i);
      if (star) {
        const formatted = formatRewardPair(star[1], star[2]);
        if (formatted) rewards.push(formatted);
      } else {
        rewards.push(cleaned);
      }
    }
    return rewards;
  }

  // Fallback plain cell reward text
  const plain = cleanWikiInlineText(text.replace(/\{\{[^{}]*\}\}/g, ''));
  if (!plain || PLACEHOLDER_REWARD_RE.test(plain)) return [];
  return plain
    .split(/(?:;|,(?!\d{3}(?!\d))|\s*\+\s*)/)
    .map((s) => s.trim())
    .filter((s) => s && !PLACEHOLDER_REWARD_RE.test(s));
}

function splitWikiRowCells(rowText) {
  const cells = [];
  const lines = rowText.split('\n');
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line.startsWith('|') || line.startsWith('|}') || line.startsWith('|-')) continue;
    const content = line.slice(1);
    // Split on top-level || outside {{...}} and [[...]]
    let buf = '';
    let brace = 0;
    let link = 0;
    for (let i = 0; i < content.length; i += 1) {
      const ch = content[i];
      const next = content[i + 1];
      if (ch === '{' && next === '{') {
        brace += 1;
        buf += '{{';
        i += 1;
      } else if (ch === '}' && next === '}') {
        brace = Math.max(0, brace - 1);
        buf += '}}';
        i += 1;
      } else if (ch === '[' && next === '[') {
        link += 1;
        buf += '[[';
        i += 1;
      } else if (ch === ']' && next === ']') {
        link = Math.max(0, link - 1);
        buf += ']]';
        i += 1;
      } else if (ch === '|' && next === '|' && brace === 0 && link === 0) {
        cells.push(buf.trim());
        buf = '';
        i += 1;
      } else {
        buf += ch;
      }
    }
    cells.push(buf.trim());
  }
  return cells;
}

/**
 * Parse Fandom MediaWiki API wikitext into active/expired code lists plus a
 * code-keyed metadata dictionary (`expiryByCode`) for enrichment.
 * Supports Reverse: 1999 (`Promotional_Code`), Wuthering Waves (`Redemption_Code`),
 * and generic Blue Archive wikitables (`Coupon` / `Redemption_Code`).
 * @param {string} wikitext
 * @param {string} gameId
 * @param {string} [nowIso]
 * @returns {{ active: any[], expired: any[], expiryByCode: Record<string, { code: string, expiresAt: string | null, permanent: boolean, discoveredAt: string | null, servers: string[], rewards: string[] }> } | null}
 */
export function parseFandomWikitext(wikitext, gameId, nowIso = new Date().toISOString()) {
  if (typeof wikitext !== 'string' || !wikitext.trim() || !gameId) return null;
  const nowMs = Date.parse(nowIso);

  const active = [];
  const expired = [];
  /** @type {Record<string, { code: string, expiresAt: string | null, permanent: boolean, discoveredAt: string | null, servers: string[], rewards: string[] }>} */
  const expiryByCode = {};
  const seen = new Set();

  // Walk headings and wikitables sequentially so we know Permanent / Active / Expired context
  const headingRe = /^(={2,4})\s*([^=]+?)\s*\1\s*$/gm;
  const sections = [];
  let lastHeading = { title: '', start: 0 };
  let hMatch;
  while ((hMatch = headingRe.exec(wikitext)) !== null) {
    sections.push({
      title: lastHeading.title,
      body: wikitext.slice(lastHeading.start, hMatch.index),
    });
    lastHeading = { title: hMatch[2].trim(), start: headingRe.lastIndex };
  }
  sections.push({ title: lastHeading.title, body: wikitext.slice(lastHeading.start) });

  let inExpiredSection = false;
  for (const section of sections) {
    const heading = section.title.toLowerCase();
    if (/expired|inactive|archived|past\s+codes?/.test(heading)) {
      inExpiredSection = true;
    } else if (/active|permanent|current|working/.test(heading)) {
      inExpiredSection = false;
    }
    const isPermanentSection = /\bpermanent\b/.test(heading);

    const tableRe = /\{\|[\s\S]*?\|\}/g;
    let tMatch;
    while ((tMatch = tableRe.exec(section.body)) !== null) {
      const tableText = tMatch[0];
      const rows = tableText.split(/\n\s*\|-[^\n]*\n/);

      for (const row of rows.slice(1)) {
        const rawCells = splitWikiRowCells(row);
        if (rawCells.length < 2) continue;

        const codeCellRaw = rawCells[0];
        const commentExpiryMatch = codeCellRaw.match(/<!--\s*Expires?\s*:\s*([^>]+?)\s*-->/i);
        const codeToken = cleanWikiInlineText(codeCellRaw).replace(/\s+/g, '');
        if (!isValidCodeToken(codeToken)) continue;

        const key = codeToken.toUpperCase();
        // Identify column layouts:
        // - WuWa (4 cols): Code | Server | Rewards | Duration
        // - RE1999 (2 cols): Code | Rewards
        // - Generic (3-4 cols): Code | Rewards | Expiry | [Server]
        let servers = [];
        let rewardsCell = rawCells[1] || '';
        let durationCell = '';

        if (rawCells.length >= 4 && parseServerCell(rawCells[1]).length > 0) {
          servers = parseServerCell(rawCells[1]);
          rewardsCell = rawCells[2] || '';
          durationCell = rawCells[3] || '';
        } else if (rawCells.length >= 3) {
          rewardsCell = rawCells[1] || '';
          durationCell = rawCells[2] || '';
          if (rawCells[3]) servers = parseServerCell(rawCells[3]);
        }

        const rewards = extractWikiCardListRewards(rewardsCell);

        let discoveredAt = null;
        let expiresAt = null;
        let permanent = isPermanentSection;

        if (commentExpiryMatch) {
          const parsedComment = parseFlexibleTimestamp(commentExpiryMatch[1], nowIso);
          if (parsedComment.expiresAt) expiresAt = parsedComment.expiresAt;
          if (parsedComment.permanent) permanent = true;
        }

        if (durationCell) {
          const durationClean = cleanWikiInlineText(durationCell);
          const discMatch = durationClean.match(/Discovered\s*:\s*(.+?)(?:Valid\s+until|Expires?|$)/i);
          if (discMatch) {
            discoveredAt = parseFlexibleTimestamp(discMatch[1], nowIso).expiresAt;
          }
          const validMatch = durationClean.match(/(?:Valid\s+until|Expires?)\s*:\s*(.+)$/i);
          const expRes = parseFlexibleTimestamp(validMatch ? validMatch[1] : durationClean, nowIso);
          if (expRes.expiresAt) expiresAt = expRes.expiresAt;
          if (expRes.permanent) permanent = true;
        }

        expiryByCode[key] = {
          code: codeToken,
          expiresAt,
          permanent,
          discoveredAt,
          servers,
          rewards,
        };

        if (seen.has(key)) continue;
        seen.add(key);

        let isExpired = inExpiredSection;
        if (expiresAt && !Number.isNaN(nowMs) && Date.parse(expiresAt) <= nowMs) {
          isExpired = true;
        }

        const entry = {
          code: codeToken,
          rewards,
          firstSeenAt: discoveredAt,
          expiresAt,
          permanent,
          servers,
        };
        if (isExpired) expired.push(entry);
        else active.push(entry);
      }
    }
  }

  if (Object.keys(expiryByCode).length === 0) return null;
  return { active, expired, expiryByCode };
}
