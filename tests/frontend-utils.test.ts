import { describe, expect, it } from 'vitest';
import {
  GAME_ORDER,
  GAMES,
  buildRedeemUrl,
  makeCodeKey,
} from '../src/config/games';
import ICON_HASHES from '../src/config/iconHashes.json';
import {
  extractPremiumAmount,
  isPremiumReward,
  localizeReward,
  splitReward,
} from '../src/data/rewards';
import { validateBackupJson } from '../src/hooks/useRedeemed';
import type { CodesDataset, FlattenedCodeEntry, GameId, QuestsDataset } from '../src/types';
import { getOverallApiStatus, getQuestsApiStatus } from '../src/utils/apiStatus';
import {
  hydrateCodeEntry,
  hydrateCodesDataset,
  hydrateQuestEntry,
  hydrateQuestsDataset,
} from '../src/utils/compactData';
import {
  formatDateOnly,
  formatDateShort,
  formatMonthDay,
  getExpiryInfo,
  isCodeExpiredByClock,
  isNewCode,
} from '../src/utils/date';
import { buildRouteHash, parseRouteHash } from '../src/utils/routing';
import {
  SERVER_FILTER_OPTIONS,
  getRestrictedServerBadgeLabel,
  isCodeCompatibleWithServer,
  normalizeServerFilter,
  sortVisibleCodes,
} from '../src/utils/server';

const EXPECTED_GAMES: GameId[] = [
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

function makeFlatCode(overrides: Partial<FlattenedCodeEntry>): FlattenedCodeEntry {
  return {
    gameId: 'wuwa',
    key: 'wuwa:CODE1',
    code: 'CODE1',
    status: 'active',
    rewards: ['Astrite ×50'],
    sources: ['gacha-gg'],
    permanent: false,
    regional: false,
    servers: [],
    firstSeenAt: '2026-12-25T00:00:00.000Z',
    expiresAt: null,
    expiredAt: null,
    note: null,
    ...overrides,
  };
}

describe('games config and routing', () => {
  it('defines all 12 games with matching redeem URLs and code keys', () => {
    expect(GAME_ORDER).toEqual(EXPECTED_GAMES);
    for (const id of EXPECTED_GAMES) {
      expect(GAMES[id].id).toBe(id);
      const hash = (ICON_HASHES as Record<string, string>)[id];
      expect(hash).toMatch(/^[0-9a-f]{8}$/);
      expect(GAMES[id].image).toBe(`./assets/images/game-${id}.png?v=${hash}`);
      expect(GAMES[id].portalUrl('en')).toMatch(/^https:\/\//);
      expect(buildRedeemUrl(id, 'TestCode', 'en')).toBe(GAMES[id].portalUrl('en'));
    }

    expect(makeCodeKey('wuwa', '  wutheringGift ')).toBe('wuwa:WUTHERINGGIFT');
    expect(GAMES.azpr.portalUrl('ja')).toBe('https://azurpromilia.jp/');
    expect(GAMES.azpr.portalUrl('zh-CN')).toBe('https://azurpromilia.manjuu.com/home/');
    expect(GAMES.ananta.comingSoon).toBe(true);
    expect(GAMES.ananta.redeemMode).toBe('coming-soon');
    expect(GAMES.ananta.portalUrl('ja')).toBe('https://www.anantagame.com/jp/m/');
    expect(GAMES.ananta.portalUrl('zh-CN')).toBe('https://ananta.163.com/m/');
    expect(GAMES.ananta.portalUrl('en')).toBe('https://www.anantagame.com/m/');
    expect(GAMES.nikke.portalUrl('ko')).toBe('https://www.blablalink.com/cdk?lang=ko');
  });

  it('parses and builds hash routes for home, codes, quests, and all 12 games', () => {
    expect(parseRouteHash('', true)).toEqual({ page: 'home', game: 'all' });
    expect(parseRouteHash('', false)).toEqual({ page: 'codes', game: 'all' });
    expect(parseRouteHash('#/home', false)).toEqual({ page: 'home', game: 'all' });
    expect(parseRouteHash('#/codes', true)).toEqual({ page: 'codes', game: 'all' });
    expect(parseRouteHash('#/quests', true)).toEqual({ page: 'quests', game: 'all' });
    expect(parseRouteHash('#/collabs', true)).toEqual({ page: 'home', game: 'all' });
    expect(parseRouteHash('#/codes/unknown', true)).toEqual({ page: 'codes', game: 'all' });
    expect(parseRouteHash('#/quests/unknown', false)).toEqual({ page: 'quests', game: 'all' });

    for (const id of EXPECTED_GAMES) {
      expect(parseRouteHash(`#/codes/${id}`, true)).toEqual({ page: 'codes', game: id });
      expect(parseRouteHash(`#/quests/${id}`, false)).toEqual({ page: 'quests', game: id });
      expect(buildRouteHash('codes', id)).toBe(`#/codes/${id}`);
      expect(buildRouteHash('quests', id)).toBe(`#/quests/${id}`);
    }

    expect(buildRouteHash('home', 'wuwa')).toBe('#/home');
    expect(buildRouteHash('codes', 'all')).toBe('#/codes');
    expect(buildRouteHash('quests', 'all')).toBe('#/quests');
  });
});

describe('date helpers', () => {
  const nowMs = Date.parse('2026-12-30T05:00:00.000Z');

  it('detects new codes, wall-clock expiry, and expiry urgency', () => {
    expect(isNewCode('2026-12-28T05:00:00.000Z', nowMs)).toBe(true);
    expect(isNewCode('2026-12-20T05:00:00.000Z', nowMs)).toBe(false);
    expect(isNewCode('not-a-date', nowMs)).toBe(false);

    expect(
      isCodeExpiredByClock({ status: 'expired', permanent: true, expiresAt: null }, nowMs)
    ).toBe(true);
    expect(
      isCodeExpiredByClock(
        { status: 'active', permanent: true, expiresAt: '2026-01-01T00:00:00.000Z' },
        nowMs
      )
    ).toBe(false);
    expect(
      isCodeExpiredByClock(
        { status: 'active', permanent: false, expiresAt: '2026-12-30T04:59:59.000Z' },
        nowMs
      )
    ).toBe(true);
    expect(
      isCodeExpiredByClock(
        { status: 'active', permanent: false, expiresAt: '2026-12-31T05:00:00.000Z' },
        nowMs
      )
    ).toBe(false);

    expect(getExpiryInfo(null, nowMs)).toEqual({ isSoon: false, hoursLeft: null, daysLeft: null });
    expect(getExpiryInfo('2026-12-29T00:00:00.000Z', nowMs)).toEqual({
      isSoon: true,
      hoursLeft: 0,
      daysLeft: 0,
    });
    expect(getExpiryInfo('2026-12-31T05:00:00.000Z', nowMs)).toEqual({
      isSoon: true,
      hoursLeft: 24,
      daysLeft: 1,
    });
    expect(getExpiryInfo('2027-01-05T05:00:00.000Z', nowMs)).toEqual({
      isSoon: false,
      hoursLeft: 144,
      daysLeft: 6,
    });

    expect(formatDateShort('2026-12-30T05:00:00.000Z', 'en')).toBeTruthy();
    expect(formatDateOnly('2026-12-30T05:00:00.000Z', 'zh-HK')).toContain('2026');
    expect(formatMonthDay('2026-12-30T05:00:00.000Z', 'ja')).toBeTruthy();
    expect(formatDateShort(null, 'en')).toBe('');
  });
});

describe('server filtering and sorting', () => {
  it('normalizes server filters, checks compatibility, and returns restricted badges', () => {
    expect(SERVER_FILTER_OPTIONS).toEqual(['all', 'SEA', 'SAR', 'NA', 'EU', 'CN']);
    expect(normalizeServerFilter('SEA')).toBe('SEA');
    expect(normalizeServerFilter('INVALID')).toBe('all');

    expect(isCodeCompatibleWithServer({ servers: ['ALL'] }, 'CN')).toBe(true);
    expect(isCodeCompatibleWithServer({ servers: ['GLOBAL'] }, 'NA')).toBe(true);
    expect(isCodeCompatibleWithServer({ servers: ['GLOBAL'] }, 'CN')).toBe(false);
    expect(isCodeCompatibleWithServer({ servers: ['SAR'] }, 'SAR')).toBe(true);
    expect(isCodeCompatibleWithServer({ servers: ['SAR'] }, 'EU')).toBe(false);
    expect(isCodeCompatibleWithServer({ servers: ['CN'] }, 'CN')).toBe(true);
    expect(isCodeCompatibleWithServer({ servers: [] }, 'SEA')).toBe(true);

    expect(getRestrictedServerBadgeLabel({ servers: ['GLOBAL'] }, 'en')).toBeNull();
    expect(getRestrictedServerBadgeLabel({ servers: ['ALL'] }, 'en')).toBeNull();
    expect(getRestrictedServerBadgeLabel({ servers: ['NA', 'EU'] }, 'en')).toBe('NA / EU');
    expect(getRestrictedServerBadgeLabel({ servers: ['CN'] }, 'en')).toBeTruthy();
    expect(getRestrictedServerBadgeLabel({ regional: true }, 'en')).toBeTruthy();
  });

  it('sorts codes by expiry-soon and newest modes', () => {
    const codes = [
      makeFlatCode({ code: 'PERM', permanent: true, firstSeenAt: '2026-12-29T00:00:00.000Z' }),
      makeFlatCode({ code: 'UNTIMED', firstSeenAt: '2026-12-28T00:00:00.000Z' }),
      makeFlatCode({ code: 'LATER', expiresAt: '2027-02-01T00:00:00.000Z', firstSeenAt: '2026-12-20T00:00:00.000Z' }),
      makeFlatCode({ code: 'SOON', expiresAt: '2027-01-02T00:00:00.000Z', firstSeenAt: '2026-12-10T00:00:00.000Z' }),
    ];

    expect(sortVisibleCodes(codes, 'expiry-soon').map((c) => c.code)).toEqual([
      'SOON',
      'LATER',
      'UNTIMED',
      'PERM',
    ]);
    expect(sortVisibleCodes(codes, 'newest').map((c) => c.code)).toEqual([
      'PERM',
      'UNTIMED',
      'LATER',
      'SOON',
    ]);
  });
});

describe('rewards localization and premium detection across all 12 games', () => {
  it('splits, localizes, and detects pull currencies and non-premium exclusions', () => {
    expect(splitReward('Astrite ×50')).toEqual({ name: 'Astrite', qty: '50' });
    expect(splitReward('x100 Clear Drop')).toEqual({ name: 'Clear Drop', qty: '100' });
    expect(splitReward('200 × Gem')).toEqual({ name: 'Gem', qty: '200' });
    expect(splitReward('Gem 200')).toEqual({ name: 'Gem', qty: '200' });
    expect(splitReward('Science of All Things: Volume II')).toEqual({
      name: 'Science of All Things: Volume II',
      qty: null,
    });

    expect(localizeReward('Astrite ×50', 'yue-HK')).toBe('星聲 ×50');
    expect(localizeReward('Astrite ×50', 'zh-CN')).toBe('星声 ×50');
    expect(localizeReward('Astrite ×50', 'ja')).toBe('星声 ×50');
    expect(localizeReward('Astrite ×50', 'ko')).toBe('별의 소리 ×50');
    expect(localizeReward('Pyroxene ×120', 'zh-TW')).toBe('青輝石 ×120');
    expect(localizeReward('Clear Drop ×60', 'ja')).toBe('雨の雫 ×60');
    expect(localizeReward('Collapse Piece ×150', 'ko')).toBe('붕괴 결정 ×150');
    expect(localizeReward('Star Crystal ×300', 'en')).toBe('Star Crystal ×300');

    // Premium currency detection across all games (including ANANTA N/A placeholder check via non-premium)
    const premiumSamples: Array<[string, number]> = [
      ['Astrite ×50', 50],
      ['Radiant Tide ×5', 5],
      ['Gem ×300', 300],
      ['Advanced Recruit Voucher ×2', 2],
      ['Pyroxene ×120', 120],
      ['Clear Drop ×60', 60],
      ['Unilog ×1', 1],
      ['Oroberyl ×200', 200],
      ['Headhunting Permit ×3', 3],
      ['Diamond ×1,200', 1200],
      ['Revelation Crystal ×1', 1],
      ['Dia ×400', 400],
      ['Draw Ticket ×10', 10],
      ['Collapse Piece ×150', 150],
      ['Targeted Access Permission ×1', 1],
      ['Star Crystal ×300', 300],
      ['Star Knot Card ×2', 2],
      ['Annulith ×100', 100],
      ['Fabricated Dice ×1', 1],
      ['Reactor Crystal ×80', 80],
      ['Gold Bookmark of Simulation ×5', 5],
    ];

    for (const [sample, expectedQty] of premiumSamples) {
      expect(isPremiumReward(sample), sample).toBe(true);
      expect(extractPremiumAmount(sample), sample).toBe(expectedQty);
    }

    // Non-premium items and look-alikes must return false / 0
    for (const nonPremium of [
      'Refining Crystal ×5',
      'Vital Energy Crystal ×1',
      'Crystal Solvent ×2',
      'Shell Credit ×10,000',
      'T-Credits ×5,000',
      'Sardis Gold ×20,000',
      'Bling ×10,000',
    ]) {
      expect(isPremiumReward(nonPremium), nonPremium).toBe(false);
      expect(extractPremiumAmount(nonPremium), nonPremium).toBe(0);
    }
  });
});

describe('apiStatus, compactData, and validateBackupJson', () => {
  it('computes overall API status for codes and quests datasets', () => {
    expect(getOverallApiStatus(null)).toBe('seed');
    expect(getQuestsApiStatus(null)).toBe('seed');

    const okCodes = {
      schemaVersion: 1,
      updatedAt: '2026-12-30T00:00:00.000Z',
      sourceStatus: { 'gacha-gg': 'ok', prydwen: 'ok', 'wiki-fandom': 'ok' },
      games: Object.fromEntries(EXPECTED_GAMES.map((id) => [id, []])) as CodesDataset['games'],
    };
    expect(getOverallApiStatus(okCodes)).toBe('ok');

    const partialCodes: CodesDataset = {
      ...okCodes,
      sourceStatus: { 'gacha-gg': 'ok', prydwen: 'unavailable', 'wiki-fandom': 'unavailable' },
    };
    expect(getOverallApiStatus(partialCodes)).toBe('partial');

    const downCodes: CodesDataset = {
      ...okCodes,
      sourceStatus: { 'gacha-gg': 'unavailable', prydwen: 'unavailable', 'wiki-fandom': 'unavailable' },
    };
    expect(getOverallApiStatus(downCodes)).toBe('unavailable');

    const okQuests: QuestsDataset = {
      schemaVersion: 1,
      updatedAt: '2026-12-30T00:00:00.000Z',
      sourceStatus: { discordquest: 'ok', aamiaa: 'ok' },
      quests: [],
    };
    expect(getQuestsApiStatus(okQuests)).toBe('ok');
    expect(
      getQuestsApiStatus({ ...okQuests, sourceStatus: { discordquest: 'unavailable', aamiaa: 'ok' } })
    ).toBe('partial');
  });

  it('hydrates compact codes and quests datasets with all 12 games populated', () => {
    const codeEntry = hydrateCodeEntry({
      code: 'TEST',
      status: 'active',
      firstSeenAt: '2026-12-30T00:00:00.000Z',
    });
    expect(codeEntry.rewards).toEqual([]);
    expect(codeEntry.permanent).toBe(false);
    expect(codeEntry.expiresAt).toBeNull();

    const hydratedCodes = hydrateCodesDataset({
      schemaVersion: 1,
      updatedAt: '2026-12-30T00:00:00.000Z',
      sourceStatus: {},
      games: { wuwa: [{ code: 'W1', status: 'active', firstSeenAt: '2026-12-30T00:00:00.000Z' }] },
    });
    expect(Object.keys(hydratedCodes.games)).toEqual(EXPECTED_GAMES);
    expect(hydratedCodes.games.wuwa).toHaveLength(1);
    expect(hydratedCodes.games.ananta).toEqual([]);

    const questEntry = hydrateQuestEntry({
      id: '1001',
      gameId: 'nikke',
      title: 'NIKKE Quest',
      gameTitle: 'NIKKE',
      publisher: 'Level Infinite',
      status: 'active',
      startsAt: '2026-12-20T00:00:00.000Z',
      expiresAt: '2027-01-10T00:00:00.000Z',
      discordUrl: 'https://discord.com/quests/1001',
      firstSeenAt: '2026-12-20T00:00:00.000Z',
      rewards: [{ kind: 'orbs', name: 'Discord Orbs', orbQuantity: 700 }],
    });
    expect(questEntry.rewards[0].isVideoAsset).toBe(false);
    expect(questEntry.rewards[0].inGameItems).toEqual([]);

    const hydratedQuests = hydrateQuestsDataset({
      schemaVersion: 1,
      updatedAt: '2026-12-30T00:00:00.000Z',
      sourceStatus: {},
      quests: [questEntry],
    });
    expect(hydratedQuests.quests).toHaveLength(1);
  });

  it('validates wrapped BackupPayload and legacy raw RedeemedMap JSON', () => {
    const wrapped = validateBackupJson(
      JSON.stringify({
        app: 'LumiCodeHub',
        version: 1,
        exportedAt: '2026-12-30T05:00:00.000Z',
        redeemed: {
          'WUWA:wutheringgift': '2026-12-30T04:00:00.000Z',
          'unknown:BADCODE': '2026-12-30T04:00:00.000Z',
          'silver-palace:sp777': '2026-12-30T04:00:00.000Z',
        },
        completedQuests: {
          '1001': '2026-12-30T04:00:00.000Z',
        },
      })
    );
    expect(wrapped).toEqual({
      app: 'LumiCodeHub',
      version: 1,
      exportedAt: '2026-12-30T05:00:00.000Z',
      redeemed: {
        'wuwa:WUTHERINGGIFT': '2026-12-30T04:00:00.000Z',
        'silver-palace:SP777': '2026-12-30T04:00:00.000Z',
      },
      completedQuests: {
        '1001': '2026-12-30T04:00:00.000Z',
      },
    });

    const rawLegacy = validateBackupJson(
      JSON.stringify({
        'azpr:ap1126': '2026-12-30T04:00:00.000Z',
        notAValidKey: '2026-12-30T04:00:00.000Z',
      })
    );
    expect(rawLegacy?.app).toBe('LumiCodeHub');
    expect(rawLegacy?.redeemed).toEqual({ 'azpr:AP1126': '2026-12-30T04:00:00.000Z' });
    expect(rawLegacy?.completedQuests).toBeUndefined();

    expect(validateBackupJson('[]')).toBeNull();
    expect(validateBackupJson('{bad json')).toBeNull();
  });
});
