import { describe, expect, it } from 'vitest';
import {
  decodeHtmlEntities,
  isRestrictedServerList,
  parseFandomWikitext,
  parseFlexibleTimestamp,
  parseGachaGgHtml,
  parsePrydwenPayload,
  parseServerCell,
} from '../scripts/lib/parse-sources.mjs';

const NOW_ISO = '2026-12-30T05:00:00.000Z';

describe('parse-sources utility helpers', () => {
  it('decodes HTML entities and parses server cells', () => {
    expect(decodeHtmlEntities('Astrite &times;50 &amp; Mora &#39;Bonus&#39; &#x21;')).toBe(
      "Astrite ×50 & Mora 'Bonus' !"
    );
    expect(parseServerCell('ALL')).toEqual(['ALL']);
    expect(parseServerCell('Global')).toEqual(['GLOBAL']);
    expect(parseServerCell('TW/HK/MO')).toEqual(['SAR']);
    expect(parseServerCell('EU, NA')).toEqual(['NA', 'EU']);
    expect(parseServerCell('Asia')).toEqual(['SEA']);
    expect(parseServerCell('CN')).toEqual(['CN']);
    expect(parseServerCell('All except CN')).toEqual([]);
    expect(parseServerCell('國際服')).toEqual([]);

    expect(isRestrictedServerList(['SEA'])).toBe(true);
    expect(isRestrictedServerList(['SAR', 'CN'])).toBe(true);
    expect(isRestrictedServerList(['GLOBAL'])).toBe(false);
    expect(isRestrictedServerList(['ALL'])).toBe(false);
    expect(isRestrictedServerList([])).toBe(false);
  });

  it('parses flexible timestamps including timezone offsets and permanent markers', () => {
    expect(parseFlexibleTimestamp('Permanent', NOW_ISO)).toEqual({
      expiresAt: null,
      permanent: true,
    });
    expect(parseFlexibleTimestamp('TBD', NOW_ISO)).toEqual({
      expiresAt: null,
      permanent: false,
    });
    expect(parseFlexibleTimestamp('2027-01-15 23:59 UTC+8', NOW_ISO)).toEqual({
      expiresAt: '2027-01-15T15:59:00.000Z',
      permanent: false,
    });
    expect(parseFlexibleTimestamp('2027-01-15 00:00 JST', NOW_ISO)).toEqual({
      expiresAt: '2027-01-14T15:00:00.000Z',
      permanent: false,
    });
    expect(parseFlexibleTimestamp('December 31, 2026 08:00 (PT)', NOW_ISO)).toEqual({
      expiresAt: '2026-12-31T16:00:00.000Z',
      permanent: false,
    });
    expect(parseFlexibleTimestamp('15 January 2027', NOW_ISO)).toEqual({
      expiresAt: '2027-01-15T23:59:00.000Z',
      permanent: false,
    });
    // Ambiguous slash date (both parts <= 12) is ignored
    expect(parseFlexibleTimestamp('01/05/2027', NOW_ISO)).toEqual({
      expiresAt: null,
      permanent: false,
    });
    // Unambiguous slash date
    expect(parseFlexibleTimestamp('25/01/2027', NOW_ISO)).toEqual({
      expiresAt: '2027-01-25T23:59:00.000Z',
      permanent: false,
    });
  });
});

describe('parseGachaGgHtml', () => {
  it('extracts working codes, structured rewards, dates, servers, and expired archive codes', () => {
    const html = `
      <script type="application/ld+json">{"dateModified":"2026-12-30T02:00:00.000Z"}</script>
      <h2>Working codes</h2>
      <ul>
        <li>
          <span class="select-all font-mono">WUTHERINGGIFT</span>
          <span class="flex flex-wrap">
            <span class="whitespace-nowrap"><span class="font-bold text-text">50<!-- --> </span><span class="text-semi">Astrite</span></span>
            <span class="whitespace-nowrap"><span class="font-bold text-text">10,000<!-- --> </span><span class="text-semi">Shell Credit</span></span>
          </span>
          <span>Permanent</span>
          <span>Added 28 Dec</span>
          <button>Copy</button>
        </li>
        <li>
          <span class="select-all">WUWA2027</span>
          <span class="flex flex-wrap">
            <span class="whitespace-nowrap"><span class="font-bold text-text">100</span><span class="text-semi">Astrite</span></span>
          </span>
          <span>(SEA) Expires: 2027-01-10 23:59 UTC+8 Added 31 Dec</span>
        </li>
        <li>
          <span class="select-all">COSMETICCODE</span>
          <span class="flex flex-wrap"><span class="whitespace-nowrap">Headwear: Flavorful Moments</span></span>
          <span>Added 29 Dec</span>
        </li>
        <li>
          <span class="select-all">wutheringgift</span>
        </li>
      </ul>
      <h2>Expired codes</h2>
      <ul>
        <li>
          <span class="line-through">OLDWUWA</span>
          <span class="flex flex-wrap">
            <span class="whitespace-nowrap"><span class="font-bold text-text">60</span><span class="text-semi">Astrite</span></span>
          </span>
        </li>
        <li>
          <span class="line-through">WUWA2027</span>
        </li>
      </ul>
    `;

    const parsed = parseGachaGgHtml(html, 'wuwa', NOW_ISO);
    expect(parsed).not.toBeNull();
    expect(parsed.sourceModifiedAt).toBe('2026-12-30T02:00:00.000Z');
    expect(parsed.active).toHaveLength(3);
    expect(parsed.active[0]).toEqual({
      code: 'WUTHERINGGIFT',
      rewards: ['Astrite ×50', 'Shell Credit ×10,000'],
      firstSeenAt: '2026-12-28T00:00:00.000Z',
      expiresAt: null,
      permanent: true,
      servers: [],
    });
    expect(parsed.active[1]).toEqual({
      code: 'WUWA2027',
      rewards: ['Astrite ×100'],
      // Dec 31 is > 2 days after Dec 30? No, 1 day after Dec 30 -> 2026-12-31
      firstSeenAt: '2026-12-31T00:00:00.000Z',
      expiresAt: '2027-01-10T15:59:00.000Z',
      permanent: false,
      servers: ['SEA'],
    });
    expect(parsed.active[2].code).toBe('COSMETICCODE');
    expect(parsed.active[2].rewards).toEqual(['Headwear: Flavorful Moments']);

    // WUWA2027 was in active so it should be excluded from expired
    expect(parsed.expired).toEqual([
      {
        code: 'OLDWUWA',
        rewards: ['Astrite ×60'],
        firstSeenAt: null,
        expiresAt: null,
        permanent: false,
        servers: [],
      },
    ]);
  });

  it('returns null for bot challenge HTML, empty input, or pages without code sections', () => {
    expect(parseGachaGgHtml('', 'wuwa', NOW_ISO)).toBeNull();
    expect(parseGachaGgHtml('<title>Just a moment...</title>', 'wuwa', NOW_ISO)).toBeNull();
    expect(parseGachaGgHtml('<html><body><h1>No codes here</h1></body></html>', 'wuwa', NOW_ISO)).toBeNull();
  });
});

describe('parsePrydwenPayload', () => {
  it('parses Gatsby page-data JSON objects with timezone offsets and expired archive', () => {
    const payload = {
      result: {
        data: {
          content: {
            activeCodes: [
              {
                code: 'NIKKE2027',
                rewards: [{ name: 'Gem', amount: 300 }, { name: 'Recruit Voucher', quantity: 2 }],
                expiresAt: '2027-01-20 23:59 UTC+9',
                addedAt: '2026-12-29T00:00:00Z',
                server: 'Global',
              },
              {
                code: 'PASTBYCLOCK',
                reward: 'Gem x100, Credit x5,000',
                validUntil: '2026-12-20 12:00 UTC+8',
              },
              {
                code: 'NIKKEPERM',
                rewards: ['Gem ×100'],
                permanent: true,
              },
            ],
            expiredCodes: [
              {
                code: 'EXPIREDNIKKE',
                rewards: ['Gem ×50'],
                expiry: '2026-11-01 00:00 UTC',
              },
            ],
          },
        },
      },
    };

    const parsed = parsePrydwenPayload(JSON.stringify(payload), 'nikke', NOW_ISO);
    expect(parsed).not.toBeNull();
    expect(parsed.active).toHaveLength(2);
    expect(parsed.active[0]).toEqual({
      code: 'NIKKE2027',
      rewards: ['Gem ×300', 'Recruit Voucher ×2'],
      firstSeenAt: '2026-12-29T00:00:00.000Z',
      expiresAt: '2027-01-20T14:59:00.000Z',
      permanent: false,
      servers: ['GLOBAL'],
    });
    expect(parsed.active[1]).toEqual({
      code: 'NIKKEPERM',
      rewards: ['Gem ×100'],
      firstSeenAt: null,
      expiresAt: null,
      permanent: true,
      servers: [],
    });

    expect(parsed.expired.map((c) => c.code)).toEqual(['PASTBYCLOCK', 'EXPIREDNIKKE']);
    expect(parsed.expired[0].rewards).toEqual(['Gem x100', 'Credit x5,000']);
  });

  it('falls back to Prydwen HTML parsing and rejects challenge HTML', () => {
    const html = `
      <section>
        <h2>Active codes</h2>
        <div class="code-item">
          <code>ENDFIELDLIVE</code>
          <p>Rewards: Oroberyl ×200, T-Credits ×10,000 | Expires: 2027-01-12 23:59 UTC+8</p>
        </div>
        <h2>Expired codes</h2>
        <div class="code-item">
          <code>ENDFIELDOLD</code>
          <p>Rewards: Oroberyl ×100</p>
        </div>
      </section>
    `;

    const parsed = parsePrydwenPayload(html, 'endfield', NOW_ISO);
    expect(parsed).not.toBeNull();
    expect(parsed.active).toHaveLength(1);
    expect(parsed.active[0].code).toBe('ENDFIELDLIVE');
    expect(parsed.active[0].expiresAt).toBe('2027-01-12T15:59:00.000Z');
    expect(parsed.expired).toHaveLength(1);
    expect(parsed.expired[0].code).toBe('ENDFIELDOLD');

    expect(parsePrydwenPayload('<div class="cf-turnstile"></div>', 'nikke', NOW_ISO)).toBeNull();
  });
});

describe('parseFandomWikitext', () => {
  it('parses Wuthering Waves 4-column Card List tables', () => {
    const wikitext = `
== Active Codes ==
{| class="wikitable"
! Code !! Server !! Rewards !! Duration
|-
| <code>WUWAWIKI</code> || Global || {{Card List|Astrite*100;Shell Credit*20,000|delim=;}} || Discovered: December 25, 2026 Valid until: January 15, 2027 23:59 UTC+8
|}
== Permanent Codes ==
{| class="wikitable"
! Code !! Server !! Rewards !! Duration
|-
| <code>WUTHERINGGIFT</code> || All || {{Card List|Astrite*50;Shell Credit*10,000|delim=;}} || Permanent
|}
== Expired Codes ==
{| class="wikitable"
! Code !! Server !! Rewards !! Duration
|-
| <code>WUWAPAST</code> || NA, EU || {{Card List|Astrite*60|delim=;}} || Valid until: November 1, 2026
|}
    `;

    const parsed = parseFandomWikitext(wikitext, 'wuwa', NOW_ISO);
    expect(parsed).not.toBeNull();
    expect(parsed.active.map((c) => c.code)).toEqual(['WUWAWIKI', 'WUTHERINGGIFT']);
    expect(parsed.active[0]).toEqual({
      code: 'WUWAWIKI',
      rewards: ['Astrite ×100', 'Shell Credit ×20,000'],
      firstSeenAt: '2026-12-25T23:59:00.000Z',
      expiresAt: '2027-01-15T15:59:00.000Z',
      permanent: false,
      servers: ['GLOBAL'],
    });
    expect(parsed.active[1].permanent).toBe(true);
    expect(parsed.expired.map((c) => c.code)).toEqual(['WUWAPAST']);
    expect(parsed.expiryByCode.WUWAPAST.servers).toEqual(['NA', 'EU']);
  });

  it('parses Reverse: 1999 Item Box 2-column tables with HTML comment expiry', () => {
    const wikitext = `
== Active ==
{| class="wikitable"
! Code !! Rewards
|-
| '''RE1999GIFT''' <!-- Expires: 2027-02-01 00:00 UTC --> || {{Item Box|60|Clear Drop|6}} {{Item Box|10,000|Sharpodonty|2}}
|}
== Expired ==
{| class="wikitable"
! Code !! Rewards
|-
| '''RE1999OLD''' || {{Item Box|30|Clear Drop|6}}
|}
    `;

    const parsed = parseFandomWikitext(wikitext, 're1999', NOW_ISO);
    expect(parsed).not.toBeNull();
    expect(parsed.active).toHaveLength(1);
    expect(parsed.active[0].code).toBe('RE1999GIFT');
    expect(parsed.active[0].rewards).toEqual(['Clear Drop ×60', 'Sharpodonty ×10,000']);
    expect(parsed.active[0].expiresAt).toBe('2027-02-01T00:00:00.000Z');
    expect(parsed.expired).toHaveLength(1);
    expect(parsed.expired[0].code).toBe('RE1999OLD');
  });

  it('returns null when wikitext has no valid code tables', () => {
    expect(parseFandomWikitext('', 'ba', NOW_ISO)).toBeNull();
    expect(parseFandomWikitext('== Notes ==\nJust prose.', 'ba', NOW_ISO)).toBeNull();
  });
});
