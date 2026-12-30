import { describe, expect, it } from 'vitest';
import {
  GAME_IDS,
  canonicalCode,
  hasSubstantialChanges,
  mergeGameCodes,
  normalizeRewardItem,
  parseRewardString,
} from '../scripts/lib/merge-codes.mjs';

const EXPECTED_GAME_IDS = [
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

function makeEmptyDataset(overrides = {}) {
  const games = Object.fromEntries(GAME_IDS.map((id) => [id, []]));
  return {
    schemaVersion: 1,
    updatedAt: '2026-12-30T00:00:00.000Z',
    sourceStatus: { 'gacha-gg': 'ok', prydwen: 'ok', 'wiki-fandom': 'ok' },
    sourceDetails: {
      'gacha-gg': { status: 'ok', endpoint: 'https://www.gacha.gg', okGames: 9, totalGames: 9, avgLatencyMs: 120 },
      prydwen: { status: 'ok', endpoint: 'https://www.prydwen.gg', okGames: 3, totalGames: 3, avgLatencyMs: 90 },
      'wiki-fandom': { status: 'ok', endpoint: 'https://fandom.com', okGames: 3, totalGames: 3, avgLatencyMs: 150, enrichedCount: 1 },
      manual: { overrideCount: 0, forceExpireCount: 0 },
    },
    games,
    ...overrides,
  };
}

describe('merge-codes constants and reward normalization', () => {
  it('defines all 12 GAME_IDS in canonical order', () => {
    expect(GAME_IDS).toEqual(EXPECTED_GAME_IDS);
    expect(GAME_IDS).toHaveLength(12);
  });

  it('normalizes reward strings and canonical code keys', () => {
    expect(canonicalCode('  wuwaGift  ')).toBe('WUWAGIFT');
    expect(normalizeRewardItem('50 Astrite')).toBe('Astrite ×50');
    expect(normalizeRewardItem('Astrite x100')).toBe('Astrite ×100');
    expect(normalizeRewardItem('x10,000 Shell Credit')).toBe('Shell Credit ×10,000');
    expect(normalizeRewardItem('Two Draw Ticket')).toBe('Draw Ticket ×2');
    expect(normalizeRewardItem('Rewards not listed')).toBe('');
    expect(normalizeRewardItem('and 60 Clear Drop')).toBe('Clear Drop ×60');

    expect(parseRewardString('100 Pyroxene, 20,000 Credits; Unknown')).toEqual([
      'Pyroxene ×100',
      'Credits ×20,000',
    ]);
  });
});

describe('mergeGameCodes', () => {
  const nowIso = '2026-12-30T05:00:00.000Z';

  it('deduplicates case-insensitively, preserves earliest firstSeenAt, and enriches rewards/sources', () => {
    const merged = mergeGameCodes({
      existing: [
        {
          code: 'WuWaGift',
          status: 'active',
          rewards: ['50 Astrite'],
          sources: ['gacha-gg'],
          firstSeenAt: '2026-12-01T00:00:00.000Z',
        },
      ],
      gachaGg: {
        active: [
          {
            code: 'wuwagift',
            rewards: ['50 Astrite'],
            firstSeenAt: '2026-12-20T00:00:00.000Z',
          },
        ],
        expired: [],
      },
      prydwen: {
        active: [
          {
            code: 'WUWAGIFT',
            rewards: ['50 Astrite', '10,000 Shell Credit'],
            expiresAt: '2027-01-15T15:59:00.000Z',
          },
        ],
        expired: [],
      },
      nowIso,
    });

    expect(merged).toHaveLength(1);
    expect(merged[0]).toMatchObject({
      code: 'WuWaGift',
      status: 'active',
      rewards: ['Astrite ×50', 'Shell Credit ×10,000'],
      sources: ['gacha-gg', 'prydwen'],
      firstSeenAt: '2026-12-01T00:00:00.000Z',
      expiresAt: '2027-01-15T15:59:00.000Z',
    });
  });

  it('transitions disappeared upstream codes and past-expiry codes to expired', () => {
    const merged = mergeGameCodes({
      existing: [
        {
          code: 'DISAPPEARED',
          status: 'active',
          rewards: ['Gem ×100'],
          sources: ['gacha-gg'],
          firstSeenAt: '2026-12-01T00:00:00.000Z',
        },
        {
          code: 'STILLMANUAL',
          status: 'active',
          rewards: ['Gem ×50'],
          sources: ['manual'],
          permanent: true,
          firstSeenAt: '2026-12-01T00:00:00.000Z',
        },
      ],
      gachaGg: {
        active: [
          {
            code: 'CLOCKEXPIRED',
            rewards: ['Gem ×300'],
            expiresAt: '2026-12-29T00:00:00.000Z',
          },
          {
            code: 'STILLACTIVE',
            rewards: ['Gem ×200'],
            expiresAt: '2027-01-10T00:00:00.000Z',
          },
        ],
        expired: [
          {
            code: 'STILLACTIVE',
            rewards: ['Gem ×200', 'Credit ×5,000'],
          },
        ],
      },
      nowIso,
    });

    const byCode = new Map(merged.map((c) => [c.code, c]));
    expect(byCode.get('STILLACTIVE').status).toBe('active');
    expect(byCode.get('STILLACTIVE').rewards).toEqual(['Gem ×200', 'Credit ×5,000']);
    expect(byCode.get('STILLMANUAL').status).toBe('active');
    expect(byCode.get('DISAPPEARED').status).toBe('expired');
    expect(byCode.get('DISAPPEARED').expiredAt).toBe(nowIso);
    expect(byCode.get('CLOCKEXPIRED').status).toBe('expired');
    expect(byCode.get('CLOCKEXPIRED').expiredAt).toBe('2026-12-29T00:00:00.000Z');
  });

  it('enriches existing codes from Fandom wiki without injecting unknown rows', () => {
    const merged = mergeGameCodes({
      existing: [],
      gachaGg: {
        active: [{ code: 'RE1999LIVE', rewards: [] }],
        expired: [],
      },
      wikiFandom: {
        expiryByCode: {
          RE1999LIVE: {
            expiresAt: '2027-01-20T00:00:00.000Z',
            permanent: false,
            servers: ['GLOBAL'],
            rewards: ['Clear Drop ×60'],
          },
          UNVERIFIEDWIKI: {
            expiresAt: '2027-02-01T00:00:00.000Z',
            permanent: false,
            servers: ['NA'],
            rewards: ['Clear Drop ×100'],
          },
        },
      },
      nowIso,
    });

    expect(merged).toHaveLength(1);
    expect(merged[0]).toMatchObject({
      code: 'RE1999LIVE',
      status: 'active',
      rewards: ['Clear Drop ×60'],
      expiresAt: '2027-01-20T00:00:00.000Z',
      servers: ['GLOBAL'],
      sources: ['gacha-gg', 'wiki-fandom'],
    });
  });

  it('applies manual overrides and forceExpire with highest priority and caps expired history', () => {
    const manyExpired = Array.from({ length: 10 }, (_, idx) => ({
      code: `OLD_${idx}`,
      rewards: ['Dia ×10'],
      expiresAt: `2026-11-${String(idx + 1).padStart(2, '0')}T00:00:00.000Z`,
    }));

    const merged = mergeGameCodes({
      existing: [],
      gachaGg: {
        active: [
          { code: 'FORCE_ME_OUT', rewards: ['Star Crystal ×100'] },
          { code: 'LATER_CODE', rewards: ['Star Crystal ×50'], expiresAt: '2027-02-01T00:00:00.000Z' },
        ],
        expired: manyExpired,
      },
      manualAddOrOverride: [
        {
          code: 'AP1126',
          status: 'active',
          rewards: ['Star Crystal ×300', 'Star Knot Card ×1'],
          servers: ['SAR'],
          note: { yueHK: '台港澳服限定' },
        },
        {
          code: 'SOON_CODE',
          status: 'active',
          rewards: ['Star Crystal ×60'],
          expiresAt: '2027-01-02T00:00:00.000Z',
        },
        {
          code: 'PERM_CODE',
          status: 'active',
          rewards: ['Star Crystal ×50'],
          permanent: true,
        },
        {
          code: 'FORCE_ME_OUT',
          status: 'active',
          rewards: ['Star Crystal ×100'],
        },
      ],
      manualForceExpire: ['force_me_out'],
      nowIso,
      maxExpired: 5,
    });

    const active = merged.filter((c) => c.status === 'active');
    const expired = merged.filter((c) => c.status === 'expired');

    // Active sort: timed soonest -> untimed -> permanent
    expect(active.map((c) => c.code)).toEqual(['SOON_CODE', 'LATER_CODE', 'AP1126', 'PERM_CODE']);
    expect(active.find((c) => c.code === 'AP1126').regional).toBe(true);
    expect(active.find((c) => c.code === 'AP1126').note).toEqual({ yueHK: '台港澳服限定' });

    // forceExpire beats manual override and history is capped to maxExpired
    expect(expired).toHaveLength(5);
    expect(expired[0].code).toBe('FORCE_ME_OUT');
  });
});

describe('hasSubstantialChanges', () => {
  it('ignores updatedAt and latencyMs jitter across all 12 games', () => {
    const prev = makeEmptyDataset();
    const next = makeEmptyDataset({
      updatedAt: '2026-12-30T03:00:00.000Z',
    });
    next.sourceDetails['gacha-gg'].avgLatencyMs = 450;
    next.sourceDetails.prydwen.avgLatencyMs = 220;

    for (const gameId of GAME_IDS) {
      prev.games[gameId] = [
        {
          code: `${gameId.toUpperCase()}_1`,
          status: 'active',
          rewards: ['Item ×10'],
          sources: ['manual'],
          permanent: true,
          firstSeenAt: '2026-12-01T00:00:00.000Z',
        },
      ];
      next.games[gameId] = [
        {
          code: `${gameId.toUpperCase()}_1`,
          status: 'active',
          rewards: ['Item ×10'],
          sources: ['manual'],
          permanent: true,
          regional: false,
          servers: [],
          firstSeenAt: '2026-12-01T00:00:00.000Z',
          expiresAt: null,
          expiredAt: null,
          note: null,
        },
      ];
    }

    expect(hasSubstantialChanges(prev, next)).toBe(false);

    // Changing any single one of the 12 games triggers a substantial diff
    for (const gameId of GAME_IDS) {
      const mutated = structuredClone(next);
      mutated.games[gameId].push({
        code: `${gameId.toUpperCase()}_NEW`,
        status: 'active',
        rewards: ['Item ×20'],
        sources: ['gacha-gg'],
        firstSeenAt: '2026-12-30T03:00:00.000Z',
      });
      expect(hasSubstantialChanges(prev, mutated)).toBe(true);
    }

    // Missing previous dataset or sourceDetails also returns true
    expect(hasSubstantialChanges(null, next)).toBe(true);
    const noDetails = structuredClone(prev);
    delete noDetails.sourceDetails;
    expect(hasSubstantialChanges(noDetails, next)).toBe(true);
  });
});
