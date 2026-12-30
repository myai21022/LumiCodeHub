import { describe, expect, it } from 'vitest';
import {
  compactCodeEntry,
  compactQuestEntry,
  hydrateCodeEntry,
  hydrateQuestEntry,
  isDatasetCompactFormatted,
  serializeCompactDataset,
} from '../scripts/lib/json-format.mjs';

describe('json-format compact entry helpers', () => {
  it('strips defaults on compactCodeEntry and restores them on hydrateCodeEntry', () => {
    const full = {
      code: 'WUTHERINGGIFT',
      status: 'active',
      rewards: ['Astrite ×50'],
      sources: ['manual'],
      permanent: false,
      regional: false,
      servers: [],
      firstSeenAt: '2026-12-01T00:00:00.000Z',
      expiresAt: null,
      expiredAt: null,
      note: null,
    };

    const compact = compactCodeEntry(full);
    expect(compact).toEqual({
      code: 'WUTHERINGGIFT',
      status: 'active',
      rewards: ['Astrite ×50'],
      sources: ['manual'],
      firstSeenAt: '2026-12-01T00:00:00.000Z',
    });
    expect(hydrateCodeEntry(compact)).toEqual(full);
  });

  it('round-trips compactQuestEntry and hydrateQuestEntry cleanly', () => {
    const full = {
      id: '1001',
      gameId: 'wuwa',
      title: 'WuWa Quest',
      gameTitle: 'Wuthering Waves',
      publisher: 'Kuro Games',
      status: 'active',
      startsAt: '2026-12-20T00:00:00.000Z',
      expiresAt: '2027-01-10T00:00:00.000Z',
      rewardsExpireAt: null,
      discordUrl: 'https://discord.com/quests/1001',
      ctaUrl: null,
      heroImageUrl: null,
      tasks: [{ type: 'PLAY_ON_DESKTOP', targetSeconds: 900 }],
      rewards: [
        {
          kind: 'orbs',
          name: 'Discord Orbs',
          orbQuantity: 700,
          premiumOrbQuantity: null,
          assetUrl: null,
          isVideoAsset: false,
          redemptionLink: null,
          redemptionInstructions: null,
          expiresAt: null,
          inGameItems: [],
        },
      ],
      sources: ['discordquest'],
      firstSeenAt: '2026-12-20T00:00:00.000Z',
      note: null,
    };

    const compact = compactQuestEntry(full);
    expect(compact).not.toHaveProperty('rewardsExpireAt');
    expect(compact).not.toHaveProperty('ctaUrl');
    expect(compact.rewards[0]).toEqual({
      kind: 'orbs',
      name: 'Discord Orbs',
      orbQuantity: 700,
    });
    expect(hydrateQuestEntry(compact)).toEqual(full);
  });
});

describe('serializeCompactDataset and isDatasetCompactFormatted', () => {
  it('serializes CodesDataset and QuestsDataset with one compact line per entry', () => {
    const codesDataset = {
      schemaVersion: 1,
      updatedAt: '2026-12-30T05:00:00.000Z',
      sourceStatus: { 'gacha-gg': 'ok', prydwen: 'ok', 'wiki-fandom': 'ok' },
      games: {
        wuwa: [
          {
            code: 'WUTHERINGGIFT',
            status: 'active',
            rewards: ['Astrite ×50'],
            sources: ['manual'],
            permanent: true,
            regional: false,
            servers: [],
            firstSeenAt: '2026-12-01T00:00:00.000Z',
            expiresAt: null,
            expiredAt: null,
            note: null,
          },
        ],
        ananta: [],
      },
    };

    const serializedCodes = serializeCompactDataset(codesDataset);
    expect(serializedCodes.endsWith('\n')).toBe(true);
    expect(serializedCodes).toContain('    "wuwa": [\n      {"code":"WUTHERINGGIFT"');
    expect(serializedCodes).toContain('    "ananta": []');
    expect(isDatasetCompactFormatted(serializedCodes, codesDataset)).toBe(true);
    expect(isDatasetCompactFormatted(JSON.stringify(codesDataset, null, 2), codesDataset)).toBe(false);
    expect(isDatasetCompactFormatted('not json', codesDataset)).toBe(false);

    const questsDataset = {
      schemaVersion: 1,
      updatedAt: '2026-12-30T05:00:00.000Z',
      sourceStatus: { discordquest: 'ok', aamiaa: 'ok' },
      quests: [
        {
          id: '1001',
          gameId: 'nikke',
          title: 'NIKKE Quest',
          gameTitle: 'GODDESS OF VICTORY: NIKKE',
          publisher: 'Level Infinite',
          status: 'active',
          startsAt: '2026-12-20T00:00:00.000Z',
          expiresAt: '2027-01-10T00:00:00.000Z',
          discordUrl: 'https://discord.com/quests/1001',
          firstSeenAt: '2026-12-20T00:00:00.000Z',
        },
      ],
    };

    const serializedQuests = serializeCompactDataset(questsDataset);
    expect(serializedQuests).toContain('  "quests": [\n    {"id":"1001"');
    expect(isDatasetCompactFormatted(serializedQuests, questsDataset)).toBe(true);
    expect(isDatasetCompactFormatted(serializedCodes, questsDataset)).toBe(false);
  });
});
