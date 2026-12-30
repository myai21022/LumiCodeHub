import { describe, expect, it } from 'vitest';
import {
  LUMI_DISCORD_APP_IDS,
  extractQuestInGameItems,
  hasSubstantialQuestChanges,
  matchQuestGameId,
  mergeQuests,
  parseQuestsFeedPayload,
  resolveDiscordQuestCdnUrl,
} from '../scripts/lib/merge-quests.mjs';

const NOW_ISO = '2026-12-30T05:00:00.000Z';

describe('matchQuestGameId', () => {
  it('matches all 12 supported games by Discord App ID, title, or publisher-scoped alias', () => {
    // Authoritative Discord App IDs
    for (const [appId, expectedGame] of Object.entries(LUMI_DISCORD_APP_IDS)) {
      expect(matchQuestGameId({ config: { application: { id: appId } } })).toBe(expectedGame);
    }

    // Explicit title patterns across all 12 games
    const titleCases = [
      ['Wuthering Waves', 'wuwa'],
      ['GODDESS OF VICTORY: NIKKE', 'nikke'],
      ['Blue Archive', 'ba'],
      ['Reverse: 1999', 're1999'],
      ['Arknights: Endfield', 'endfield'],
      ['Infinity Nikki', 'nikki'],
      ['Brown Dust 2', 'bd2'],
      ['BrownDust2', 'bd2'],
      ["Girls' Frontline 2: Exilium", 'gfl2'],
      ['Azur Promilia', 'azpr'],
      ['Neverness to Everness', 'nte'],
      ['Silver Palace', 'silver-palace'],
      ['ANANTA Launch Celebration', 'ananta'],
    ];

    for (const [title, expectedGame] of titleCases) {
      expect(matchQuestGameId({ config: { messages: { game_title: title } } })).toBe(expectedGame);
    }

    // Publisher-scoped abbreviations
    expect(
      matchQuestGameId({
        config: { messages: { game_publisher: 'Kuro Games', quest_name: 'WuWa Quest' } },
      })
    ).toBe('wuwa');
    expect(
      matchQuestGameId({
        config: { messages: { game_publisher: 'Perfect World', quest_name: 'NTE Launch' } },
      })
    ).toBe('nte');
    expect(
      matchQuestGameId({
        config: { messages: { game_publisher: 'Sunborn Network', quest_name: 'Exilium Drop' } },
      })
    ).toBe('gfl2');

    // Unscoped abbreviations & unrelated titles must not match
    expect(matchQuestGameId({ config: { messages: { game_title: 'Genshin Impact' } } })).toBeNull();
    expect(
      matchQuestGameId({
        config: { messages: { game_publisher: 'Other Studio', quest_name: 'NTE Demo' } },
      })
    ).toBeNull();
    expect(matchQuestGameId(null)).toBeNull();
  });

  it('resolves CDN URLs strictly to HTTPS and extracts in-game items', () => {
    expect(resolveDiscordQuestCdnUrl('12345', 'hero.jpg')).toBe(
      'https://cdn.discordapp.com/quests/12345/hero.jpg'
    );
    expect(resolveDiscordQuestCdnUrl('12345', 'quests/12345/banner.png')).toBe(
      'https://cdn.discordapp.com/quests/12345/banner.png'
    );
    expect(resolveDiscordQuestCdnUrl('12345', 'http://insecure.example.com/a.jpg')).toBeNull();
    expect(resolveDiscordQuestCdnUrl('12345', 'PLACEHOLDER')).toBeNull();

    expect(
      extractQuestInGameItems(
        'WuWa Bundle + Astrite ×60',
        'Reward Contents: 60 Astrite, 20,000 Shell Credit. Valid on Global.'
      )
    ).toEqual(['Astrite ×60', 'Shell Credit ×20,000']);
  });
});

describe('parseQuestsFeedPayload', () => {
  it('parses quests from array or wrapped payload and filters to the 12 games', () => {
    const payload = {
      quests: [
        {
          id: '1001',
          config: {
            starts_at: '2026-12-25T00:00:00.000Z',
            expires_at: '2027-01-10T23:59:59.000Z',
            application: { id: '1247227126416146462', name: 'Wuthering Waves' },
            messages: {
              quest_name: 'WuWa Version Quest',
              game_title: 'Wuthering Waves',
              game_publisher: 'Kuro Games',
            },
            cta_config: { link: 'https://wutheringwaves.kurogames.com/' },
            assets: { hero: 'hero.jpg' },
            task_config_v2: {
              tasks: {
                PLAY_ON_DESKTOP: { type: 'PLAY_ON_DESKTOP', target: 900 },
              },
            },
            rewards_config: {
              rewards_expire_at: '2027-02-01T00:00:00.000Z',
              rewards: [
                {
                  type: 1,
                  messages: {
                    name: 'WuWa Bundle',
                    redemption_instructions_by_platform: {
                      '0': 'Reward Contents: 60 Astrite, 10,000 Shell Credit.',
                    },
                  },
                  redemption_link: 'https://wutheringwaves.kurogames.com/',
                },
                {
                  type: 1,
                  messages: { name: 'WuWa Bundle + Astrite ×60' },
                },
                {
                  type: 4,
                  orb_quantity: 700,
                  messages: { name: 'Discord Orbs' },
                },
              ],
            },
          },
        },
        {
          id: '9999',
          config: {
            expires_at: '2027-01-10T00:00:00.000Z',
            messages: { game_title: 'Unrelated Game' },
          },
        },
      ],
    };

    const parsed = parseQuestsFeedPayload(payload, 'discordquest', NOW_ISO);
    expect(parsed).not.toBeNull();
    expect(parsed.totalCatalogCount).toBe(2);
    expect(parsed.quests).toHaveLength(1);
    expect(parsed.quests[0]).toMatchObject({
      id: '1001',
      gameId: 'wuwa',
      title: 'WuWa Version Quest',
      status: 'active',
      discordUrl: 'https://discord.com/quests/1001',
      heroImageUrl: 'https://cdn.discordapp.com/quests/1001/hero.jpg',
      tasks: [{ type: 'PLAY_ON_DESKTOP', targetSeconds: 900 }],
      sources: ['discordquest'],
    });
    expect(parsed.quests[0].rewards).toHaveLength(2);
    expect(parsed.quests[0].rewards[0].kind).toBe('in-game-code');
    expect(parsed.quests[0].rewards[1].kind).toBe('orbs');
    expect(parsed.quests[0].rewards[1].orbQuantity).toBe(700);
    expect(parseQuestsFeedPayload({}, 'discordquest', NOW_ISO)).toBeNull();
  });
});

describe('mergeQuests and hasSubstantialQuestChanges', () => {
  it('merges primary, fallback, existing archive, manual overrides, and forceExpire', () => {
    const merged = mergeQuests({
      existing: [
        {
          id: '1001',
          gameId: 'wuwa',
          title: 'WuWa Quest',
          gameTitle: 'Wuthering Waves',
          publisher: 'Kuro Games',
          status: 'active',
          startsAt: '2026-12-20T00:00:00.000Z',
          expiresAt: '2027-01-10T00:00:00.000Z',
          discordUrl: 'https://discord.com/quests/1001',
          firstSeenAt: '2026-12-20T01:00:00.000Z',
          sources: ['discordquest'],
        },
      ],
      discordquest: {
        quests: [
          {
            id: '1001',
            gameId: 'wuwa',
            title: 'WuWa Quest Updated',
            gameTitle: 'Wuthering Waves',
            publisher: 'Kuro Games',
            status: 'active',
            startsAt: '2026-12-20T00:00:00.000Z',
            expiresAt: '2027-01-10T00:00:00.000Z',
            discordUrl: 'https://discord.com/quests/1001',
            tasks: [{ type: 'PLAY_ON_DESKTOP', targetSeconds: 900 }],
            rewards: [],
            sources: ['discordquest'],
          },
        ],
      },
      aamiaa: {
        quests: [
          {
            id: '1001',
            gameId: 'wuwa',
            title: 'WuWa Quest Fallback',
            gameTitle: 'Wuthering Waves',
            publisher: 'Kuro Games',
            status: 'active',
            startsAt: '2026-12-20T00:00:00.000Z',
            expiresAt: '2027-01-10T00:00:00.000Z',
            discordUrl: 'https://discord.com/quests/1001',
            ctaUrl: 'https://wutheringwaves.kurogames.com/',
            sources: ['aamiaa'],
          },
          {
            id: '2002',
            gameId: 'nikke',
            title: 'NIKKE Expired',
            gameTitle: 'GODDESS OF VICTORY: NIKKE',
            publisher: 'Level Infinite',
            status: 'active',
            startsAt: '2026-11-01T00:00:00.000Z',
            expiresAt: '2026-12-01T00:00:00.000Z',
            discordUrl: 'https://discord.com/quests/2002',
            sources: ['aamiaa'],
          },
        ],
      },
      manualAddOrOverride: [
        {
          id: '3003',
          gameId: 'ananta',
          title: 'ANANTA Preview Quest',
          gameTitle: 'ANANTA',
          publisher: 'Naked Rain',
          status: 'active',
          startsAt: '2026-12-29T00:00:00.000Z',
          expiresAt: '2027-01-05T00:00:00.000Z',
        },
        {
          id: '4004',
          gameId: 'azpr',
          title: 'Forced Expired Quest',
          gameTitle: 'Azur Promilia',
          publisher: 'Manjuu',
          status: 'active',
          startsAt: '2026-12-29T00:00:00.000Z',
          expiresAt: '2027-01-20T00:00:00.000Z',
        },
      ],
      manualForceExpire: [{ id: '4004' }],
      nowIso: NOW_ISO,
    });

    expect(merged.map((q) => [q.id, q.status])).toEqual([
      ['3003', 'active'],
      ['1001', 'active'],
      ['4004', 'expired'],
      ['2002', 'expired'],
    ]);

    const q1001 = merged.find((q) => q.id === '1001');
    expect(q1001.firstSeenAt).toBe('2026-12-20T01:00:00.000Z');
    expect(q1001.ctaUrl).toBe('https://wutheringwaves.kurogames.com/');
    expect(q1001.sources).toEqual(['aamiaa', 'discordquest']);
  });

  it('ignores updatedAt and latencyMs jitter in hasSubstantialQuestChanges', () => {
    const base = {
      schemaVersion: 1,
      updatedAt: '2026-12-30T00:00:00.000Z',
      sourceStatus: { discordquest: 'ok', aamiaa: 'ok' },
      sourceDetails: {
        discordquest: { status: 'ok', endpoint: 'https://api.discordquest.com', totalCatalogCount: 50, matchedCount: 1, latencyMs: 120 },
        aamiaa: { status: 'ok', endpoint: 'https://raw.githubusercontent.com', totalCatalogCount: 45, matchedCount: 1, latencyMs: 200 },
        manual: { overrideCount: 0, forceExpireCount: 0 },
      },
      quests: [
        {
          id: '1001',
          gameId: 'wuwa',
          title: 'WuWa Quest',
          gameTitle: 'Wuthering Waves',
          publisher: 'Kuro Games',
          status: 'active',
          startsAt: '2026-12-20T00:00:00.000Z',
          expiresAt: '2027-01-10T00:00:00.000Z',
          discordUrl: 'https://discord.com/quests/1001',
          firstSeenAt: '2026-12-20T01:00:00.000Z',
        },
      ],
    };

    const jitterOnly = structuredClone(base);
    jitterOnly.updatedAt = '2026-12-30T03:00:00.000Z';
    jitterOnly.sourceDetails.discordquest.latencyMs = 999;
    jitterOnly.sourceDetails.aamiaa.latencyMs = 15;
    expect(hasSubstantialQuestChanges(base, jitterOnly)).toBe(false);

    const statusChanged = structuredClone(base);
    statusChanged.quests[0].status = 'expired';
    expect(hasSubstantialQuestChanges(base, statusChanged)).toBe(true);
    expect(hasSubstantialQuestChanges(null, base)).toBe(true);
  });
});
