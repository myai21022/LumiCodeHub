import type { CodesDataset, QuestsDataset } from '../types';

export type OverallApiStatus = 'ok' | 'partial' | 'unavailable' | 'seed';

export function getOverallApiStatus(dataset: CodesDataset | null): OverallApiStatus {
  if (!dataset) return 'seed';
  const statuses = [
    dataset.sourceDetails?.['gacha-gg']?.status ?? dataset.sourceStatus?.['gacha-gg'],
    dataset.sourceDetails?.prydwen?.status ?? dataset.sourceStatus?.prydwen,
    dataset.sourceDetails?.['wiki-fandom']?.status ?? dataset.sourceStatus?.['wiki-fandom'],
  ].filter(Boolean);
  if (statuses.length === 0 || statuses.every((s) => s === 'seed')) return 'seed';
  if (statuses.every((s) => s === 'ok')) return 'ok';
  if (statuses.some((s) => s === 'ok' || s === 'partial')) return 'partial';
  return 'unavailable';
}

export function getQuestsApiStatus(questsDataset: QuestsDataset | null): OverallApiStatus {
  if (!questsDataset) return 'seed';
  const statuses = [
    questsDataset.sourceDetails?.discordquest?.status ?? questsDataset.sourceStatus?.discordquest,
    questsDataset.sourceDetails?.aamiaa?.status ?? questsDataset.sourceStatus?.aamiaa,
  ].filter(Boolean);
  if (statuses.length === 0 || statuses.every((s) => s === 'seed')) return 'seed';
  if (statuses.every((s) => s === 'ok')) return 'ok';
  if (statuses.some((s) => s === 'ok' || s === 'partial')) return 'partial';
  return 'unavailable';
}
