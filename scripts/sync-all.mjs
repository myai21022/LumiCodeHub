import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHttpClient } from './lib/http-cache.mjs';
import { runSyncCodes } from './sync-codes.mjs';
import { runSyncIcons } from './sync-icons.mjs';
import { runSyncQuests } from './sync-quests.mjs';

export async function runSyncAll({
  dryRun = false,
  rewriteCompact = false,
  skipIcons = false,
} = {}) {
  const start = performance.now();
  const httpClient = createHttpClient();
  await httpClient.loadCache();

  const opts = { dryRun, rewriteCompact, httpClient };
  const tasks = [runSyncCodes(opts), runSyncQuests(opts)];
  if (!skipIcons) {
    tasks.push(
      runSyncIcons({ dryRun, httpClient }).catch((err) => {
        console.warn('[sync-all] icon sync failed (non-fatal):', err);
        return { changed: false, wrote: false, updatedGames: [], unchangedGames: [], failedGames: [] };
      })
    );
  }

  let results;
  try {
    results = await Promise.allSettled(tasks);
  } finally {
    if (!dryRun) {
      await httpClient.saveCache();
    }
  }

  const elapsedMs = Math.max(1, Math.round(performance.now() - start));
  const stats = httpClient.getStats();
  console.log(
    `[sync-all] done in ${elapsedMs}ms ` +
      `(requests=${stats.requests} cache304=${stats.cacheHits} networkOk=${stats.networkOk} retries=${stats.retries} failures=${stats.failures})`
  );

  const rejected = results.filter((r) => r.status === 'rejected');
  if (rejected.length > 0) {
    for (const item of rejected) {
      console.error('[sync-all] task failed:', item.reason);
    }
    throw rejected[0].reason;
  }

  return { elapsedMs, stats, results: results.map((r) => r.value) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runSyncAll({
    dryRun: process.argv.includes('--dry-run'),
    rewriteCompact: process.argv.includes('--rewrite-compact'),
    skipIcons: process.argv.includes('--skip-icons'),
  }).catch((err) => {
    console.error('Unified sync script encountered an unexpected error:', err);
    process.exit(1);
  });
}
