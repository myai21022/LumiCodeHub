import { GAME_ORDER } from '../config/games';
import type {
  CodeEntry,
  CodesDataset,
  DiscordQuestEntry,
  GameId,
  QuestReward,
  QuestsDataset,
} from '../types';

export type CompactCodeEntry = Pick<CodeEntry, 'code' | 'status' | 'firstSeenAt'> &
  Partial<Omit<CodeEntry, 'code' | 'status' | 'firstSeenAt'>>;

export type CompactCodesDataset = Omit<CodesDataset, 'games'> & {
  games?: Partial<Record<GameId, CompactCodeEntry[]>>;
};

export type CompactQuestReward = Pick<QuestReward, 'kind' | 'name'> &
  Partial<Omit<QuestReward, 'kind' | 'name'>>;

export type CompactQuestEntry = Pick<
  DiscordQuestEntry,
  | 'id'
  | 'gameId'
  | 'title'
  | 'gameTitle'
  | 'publisher'
  | 'status'
  | 'startsAt'
  | 'expiresAt'
  | 'discordUrl'
  | 'firstSeenAt'
> &
  Partial<
    Omit<
      DiscordQuestEntry,
      | 'id'
      | 'gameId'
      | 'title'
      | 'gameTitle'
      | 'publisher'
      | 'status'
      | 'startsAt'
      | 'expiresAt'
      | 'discordUrl'
      | 'firstSeenAt'
      | 'rewards'
    >
  > & {
    rewards?: CompactQuestReward[];
  };

export type CompactQuestsDataset = Omit<QuestsDataset, 'quests'> & {
  quests?: CompactQuestEntry[];
};

export function hydrateCodeEntry(entry: CompactCodeEntry): CodeEntry {
  return {
    ...entry,
    rewards: Array.isArray(entry.rewards) ? entry.rewards : [],
    sources: Array.isArray(entry.sources) ? entry.sources : [],
    permanent: entry.permanent ?? false,
    regional: entry.regional ?? false,
    servers: Array.isArray(entry.servers) ? entry.servers : [],
    expiresAt: entry.expiresAt ?? null,
    expiredAt: entry.expiredAt ?? null,
    note: entry.note ?? null,
  };
}

export function hydrateCodesDataset(dataset: CompactCodesDataset): CodesDataset {
  const games = {} as Record<GameId, CodeEntry[]>;
  for (const gameId of GAME_ORDER) {
    const entries = dataset.games?.[gameId];
    games[gameId] = Array.isArray(entries) ? entries.map(hydrateCodeEntry) : [];
  }
  return {
    ...dataset,
    games,
  };
}

function hydrateQuestReward(reward: CompactQuestReward): QuestReward {
  return {
    ...reward,
    orbQuantity: reward.orbQuantity ?? null,
    premiumOrbQuantity: reward.premiumOrbQuantity ?? null,
    assetUrl: reward.assetUrl ?? null,
    isVideoAsset: reward.isVideoAsset ?? false,
    redemptionLink: reward.redemptionLink ?? null,
    redemptionInstructions: reward.redemptionInstructions ?? null,
    expiresAt: reward.expiresAt ?? null,
    inGameItems: Array.isArray(reward.inGameItems) ? reward.inGameItems : [],
  };
}

export function hydrateQuestEntry(entry: CompactQuestEntry): DiscordQuestEntry {
  return {
    ...entry,
    rewardsExpireAt: entry.rewardsExpireAt ?? null,
    ctaUrl: entry.ctaUrl ?? null,
    heroImageUrl: entry.heroImageUrl ?? null,
    note: entry.note ?? null,
    tasks: Array.isArray(entry.tasks) ? entry.tasks : [],
    rewards: Array.isArray(entry.rewards) ? entry.rewards.map(hydrateQuestReward) : [],
    sources: Array.isArray(entry.sources) ? entry.sources : [],
  };
}

export function hydrateQuestsDataset(dataset: CompactQuestsDataset): QuestsDataset {
  return {
    ...dataset,
    quests: Array.isArray(dataset.quests) ? dataset.quests.map(hydrateQuestEntry) : [],
  };
}
