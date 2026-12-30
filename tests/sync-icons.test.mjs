import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { GAME_IDS } from '../scripts/lib/merge-codes.mjs';
import {
  GAME_ICON_SOURCES,
  buildItunesBatchLookupUrls,
  computeSha256,
  extractCanonicalArtworkKey,
  extractHtmlIconUrl,
  inspectPngBuffer,
  pickBestItunesMatch,
  shortHash,
  toApplePngArtworkUrl,
} from '../scripts/lib/sync-icons-core.mjs';
import { runSyncIcons } from '../scripts/sync-icons.mjs';

function makeFakePngBuffer(width, height, payloadByte = 1) {
  const buf = Buffer.alloc(32);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(buf, 0);
  buf.writeUInt32BE(13, 8);
  buf.write('IHDR', 12, 'ascii');
  buf.writeUInt32BE(width, 16);
  buf.writeUInt32BE(height, 20);
  buf[24] = 8; // bitDepth
  buf[25] = 2; // RGB
  buf[29] = payloadByte;
  return buf;
}

const tempDirs = [];

async function makeTempRoot() {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'lumicodehub-icons-test-'));
  tempDirs.push(dir);
  return dir;
}

afterEach(async () => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    await rm(dir, { recursive: true, force: true });
  }
});

describe('sync-icons-core helpers', () => {
  it('defines primary and fallback App Store sources for all 12 games', () => {
    expect(Object.keys(GAME_ICON_SOURCES)).toEqual(GAME_IDS);
    for (const gameId of GAME_IDS) {
      const spec = GAME_ICON_SOURCES[gameId];
      expect(spec.primary.country).toBe('hk');
      expect(spec.primary.trackId).toMatch(/^\d+$/);
      expect(spec.fallbacks.length).toBeGreaterThan(0);
      expect(spec.siteUrl).toMatch(/^https:\/\//);
    }
  });

  it('converts Apple artwork URLs to PNG and strips CDN shard/size for canonical key', () => {
    const raw =
      'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/aa/bb/cc/AppIcon-1x.png/512x512bb.jpg';
    expect(toApplePngArtworkUrl(raw, 256)).toBe(
      'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/aa/bb/cc/AppIcon-1x.png/256x256bb.png'
    );
    expect(toApplePngArtworkUrl('http://insecure.example/512x512bb.jpg', 256)).toBeNull();
    expect(toApplePngArtworkUrl('not-a-url', 256)).toBeNull();

    const shard2 =
      'https://is5-ssl.mzstatic.com/image/thumb/Purple221/v4/aa/bb/cc/AppIcon-1x.png/100x100bb.png';
    expect(extractCanonicalArtworkKey(raw)).toBe(extractCanonicalArtworkKey(shard2));
    expect(extractCanonicalArtworkKey(raw)).toBe(
      '/image/thumb/Purple221/v4/aa/bb/cc/AppIcon-1x.png'
    );
  });

  it('validates PNG magic bytes, IHDR dimensions, and square aspect ratio', () => {
    const valid = makeFakePngBuffer(256, 256);
    expect(inspectPngBuffer(valid)).toEqual({
      valid: true,
      width: 256,
      height: 256,
      bitDepth: 8,
      colorType: 2,
    });

    expect(inspectPngBuffer(Buffer.from('not a png at all padding bytes 123456'))).toMatchObject({
      valid: false,
      reason: 'invalid-png-signature',
    });
    expect(inspectPngBuffer(makeFakePngBuffer(64, 64))).toMatchObject({
      valid: false,
      reason: 'dimension-too-small:64x64',
    });
    expect(inspectPngBuffer(makeFakePngBuffer(256, 128))).toMatchObject({
      valid: false,
      reason: 'not-square:256x128',
    });
  });

  it('builds deterministic batched iTunes Lookup URLs and picks exact track match', () => {
    const batches = buildItunesBatchLookupUrls([
      { gameId: 'wuwa', country: 'hk', trackId: '6475033368' },
      { gameId: 'ba', country: 'hk', trackId: '1571873795' },
      { gameId: 'ananta', country: 'us', trackId: '6776533126' },
    ]);
    expect(batches).toHaveLength(2);
    expect(batches[0].country).toBe('hk');
    expect(batches[0].url).toBe(
      'https://itunes.apple.com/lookup?id=1571873795,6475033368&country=hk'
    );
    expect(batches[1].country).toBe('us');

    const match = pickBestItunesMatch(
      [
        { trackId: 111, artworkUrl512: 'https://example.com/wrong.jpg' },
        { trackId: 6475033368, artworkUrl512: 'https://example.com/right/512x512bb.jpg' },
      ],
      '6475033368'
    );
    expect(match?.trackId).toBe(6475033368);
  });

  it('extracts highest-priority HTTPS PNG icon from website HTML metadata', () => {
    const html = `
      <html><head>
        <link rel="icon" href="/favicon.ico">
        <link rel="icon" type="image/png" sizes="32x32" href="/icon-32.png">
        <link rel="apple-touch-icon" sizes="120x120" href="/apple-120.png">
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-180.png">
      </head></html>
    `;
    expect(extractHtmlIconUrl(html, 'https://example.com/home/')).toBe(
      'https://example.com/apple-180.png'
    );
    expect(
      extractHtmlIconUrl(
        '<link rel="icon" href="http://insecure.example/icon.png">',
        'https://example.com/'
      )
    ).toBeNull();
  });
});

describe('runSyncIcons end-to-end', () => {
  it('writes icon assets once, skips downloads on unchanged fast path, and updates when artworkKey changes', async () => {
    const rootDir = await makeTempRoot();
    const sources = {
      wuwa: {
        primary: { country: 'hk', trackId: '1001' },
        fallbacks: [],
        searchTerms: [],
        siteUrl: '',
      },
    };
    const pngV1 = makeFakePngBuffer(256, 256, 11);
    const pngV2 = makeFakePngBuffer(256, 256, 22);
    let currentKey = 'v1';
    let imageDownloads = 0;

    const mockFetch = async (url) => {
      if (url.startsWith('https://itunes.apple.com/lookup')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            results: [
              {
                trackId: 1001,
                trackName: 'Wuthering Waves',
                version: currentKey === 'v1' ? '4.0' : '4.1',
                artworkUrl512: `https://is1-ssl.mzstatic.com/image/thumb/Purple/v4/${currentKey}/AppIcon.png/512x512bb.jpg`,
              },
            ],
          }),
        };
      }
      if (url.endsWith('/256x256bb.png')) {
        imageDownloads += 1;
        const body = currentKey === 'v1' ? pngV1 : pngV2;
        return {
          ok: true,
          status: 200,
          arrayBuffer: async () => body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength),
        };
      }
      return { ok: false, status: 404 };
    };

    const first = await runSyncIcons({ rootDir, sources, fetchImpl: mockFetch });
    expect(first.changed).toBe(true);
    expect(first.wrote).toBe(true);
    expect(imageDownloads).toBe(1);
    const hashes1 = JSON.parse(await readFile(path.join(rootDir, 'src/config/iconHashes.json'), 'utf8'));
    expect(hashes1.wuwa).toBe(shortHash(computeSha256(pngV1)));

    const second = await runSyncIcons({ rootDir, sources, fetchImpl: mockFetch });
    expect(second.changed).toBe(false);
    expect(second.wrote).toBe(false);
    expect(second.unchangedGames).toContain('wuwa');
    expect(imageDownloads).toBe(1);

    currentKey = 'v2';
    const third = await runSyncIcons({ rootDir, sources, fetchImpl: mockFetch });
    expect(third.changed).toBe(true);
    expect(imageDownloads).toBe(2);
    const hashes2 = JSON.parse(await readFile(path.join(rootDir, 'src/config/iconHashes.json'), 'utf8'));
    expect(hashes2.wuwa).toBe(shortHash(computeSha256(pngV2)));
    expect(hashes2.wuwa).not.toBe(hashes1.wuwa);
  });

  it('falls back to secondary region trackId and preserves valid PNG when upstream returns corrupt data', async () => {
    const rootDir = await makeTempRoot();
    const sources = {
      azpr: {
        primary: { country: 'hk', trackId: '2001' },
        fallbacks: [{ country: 'jp', trackId: '2002' }],
        searchTerms: [],
        siteUrl: '',
      },
    };
    const validPng = makeFakePngBuffer(256, 256, 77);
    let returnCorrupt = false;

    const mockFetch = async (url) => {
      if (url.includes('country=hk')) {
        return { ok: true, status: 200, json: async () => ({ results: [] }) };
      }
      if (url.includes('country=jp')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            results: [
              {
                trackId: 2002,
                trackName: 'アズールプロミリア',
                version: '1.0',
                artworkUrl512: `https://is2-ssl.mzstatic.com/image/thumb/Purple/v4/${returnCorrupt ? 'bad' : 'good'}/AppIcon.png/512x512bb.jpg`,
              },
            ],
          }),
        };
      }
      if (url.endsWith('/256x256bb.png')) {
        const body = returnCorrupt ? Buffer.from('corrupt-html-payload-0123456789abcdef') : validPng;
        return {
          ok: true,
          status: 200,
          arrayBuffer: async () => body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength),
        };
      }
      return { ok: false, status: 404 };
    };

    const okRun = await runSyncIcons({ rootDir, sources, fetchImpl: mockFetch });
    expect(okRun.updatedGames).toHaveLength(1);
    expect(okRun.updatedGames[0]).toMatchObject({ gameId: 'azpr', country: 'jp', trackId: '2002' });

    const iconFile = path.join(rootDir, 'public/assets/images/game-azpr.png');
    expect(await readFile(iconFile)).toEqual(validPng);

    // Corrupt download should fail validation and keep the valid local PNG intact
    returnCorrupt = true;
    const badRun = await runSyncIcons({ rootDir, sources, fetchImpl: mockFetch });
    expect(badRun.failedGames).toHaveLength(1);
    expect(badRun.failedGames[0].gameId).toBe('azpr');
    expect(await readFile(iconFile)).toEqual(validPng);

    // Verify manifest file wasn't overwritten with corrupt hash
    const manifest = JSON.parse(await readFile(path.join(rootDir, 'data/icons-manifest.json'), 'utf8'));
    expect(manifest.games.azpr.sha256).toBe(computeSha256(validPng));

    // Also verify dry-run does not modify anything when starting clean
    const dryRoot = await makeTempRoot();
    await writeFile(path.join(dryRoot, '.keep'), '', 'utf8');
    returnCorrupt = false;
    const dryRun = await runSyncIcons({ rootDir: dryRoot, dryRun: true, sources, fetchImpl: mockFetch });
    expect(dryRun.changed).toBe(true);
    expect(dryRun.wrote).toBe(false);
  });
});
