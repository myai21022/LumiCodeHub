import { afterEach, describe, expect, it, vi } from 'vitest';
import { onRequestGet } from '../functions/api/geo.js';
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  LOCALE_ORDER,
  isValidLocale,
  mapCountryToLocale,
  normalizeStoredLocale,
} from '../src/config/locales';
import {
  ensureLocaleLoaded,
  isLocaleLoaded,
  resolveLocalizedNote,
  t,
} from '../src/data/i18n';
import { EN } from '../src/data/locales/en';
import { JA } from '../src/data/locales/ja';
import { KO } from '../src/data/locales/ko';
import { YUE_HK } from '../src/data/locales/yue-HK';
import { ZH_CN } from '../src/data/locales/zh-CN';
import { ZH_HK } from '../src/data/locales/zh-HK';
import { ZH_TW } from '../src/data/locales/zh-TW';
import type { Locale } from '../src/types';
import { clearCachedGeo, detectVisitorGeo, getCachedGeoCountry } from '../src/utils/geo';

const LOCALE_DICTS: Record<Locale, Record<string, string>> = {
  'yue-HK': YUE_HK,
  'zh-HK': ZH_HK,
  'zh-TW': ZH_TW,
  'zh-CN': ZH_CN,
  en: EN,
  ja: JA,
  ko: KO,
};

function createMockSessionStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('7-language i18n dictionary parity and helpers', () => {
  it('ensures all 7 locale dictionaries share 100% identical keys and non-empty strings', () => {
    expect(LOCALE_ORDER).toEqual(['yue-HK', 'zh-HK', 'zh-TW', 'zh-CN', 'en', 'ja', 'ko']);
    const referenceKeys = Object.keys(YUE_HK).sort();
    expect(referenceKeys.length).toBeGreaterThan(0);

    const requiredKeys = [
      'apiSourceGachaGgTitle',
      'apiSourceGachaGgDesc',
      'apiSourcePrydwenTitle',
      'apiSourcePrydwenDesc',
      'apiSourceWikiTitle',
      'apiSourceWikiDesc',
      'sisterSiteLabel',
      'sisterSiteDesc',
      'comingSoonShort',
    ];
    for (const key of requiredKeys) {
      expect(referenceKeys, `Missing required key: ${key}`).toContain(key);
    }

    for (const locale of LOCALE_ORDER) {
      const dict = LOCALE_DICTS[locale];
      const keys = Object.keys(dict).sort();
      expect(keys, `Key mismatch in locale ${locale}`).toEqual(referenceKeys);
      for (const [k, v] of Object.entries(dict)) {
        expect(typeof v, `${locale}.${k} must be string`).toBe('string');
        expect(v.trim().length, `${locale}.${k} must be non-empty`).toBeGreaterThan(0);
      }
      expect(LOCALE_META[locale].htmlLang).toBeTruthy();
      expect(LOCALE_META[locale].intlTag).toBeTruthy();
    }
  });

  it('loads lazy locale dictionaries, interpolates params, and resolves localized notes', async () => {
    expect(isLocaleLoaded('yue-HK')).toBe(true);
    await ensureLocaleLoaded('en');
    expect(isLocaleLoaded('en')).toBe(true);
    expect(t('en', 'comingSoonShort')).toBe('2027.01');
    expect(t('yue-HK', 'comingSoonShort')).toBe('2027.01');

    const note = {
      yueHK: '廣東話備註',
      zhHK: '書面語備註',
      zhTW: '台灣備註',
      zhCN: '简体备注',
      en: 'English note',
      ja: '日本語メモ',
      ko: '한국어 메모',
    };
    expect(resolveLocalizedNote(note, 'yue-HK')).toBe('廣東話備註');
    expect(resolveLocalizedNote(note, 'zh-HK')).toBe('書面語備註');
    expect(resolveLocalizedNote(note, 'zh-TW')).toBe('台灣備註');
    expect(resolveLocalizedNote(note, 'zh-CN')).toBe('简体备注');
    expect(resolveLocalizedNote(note, 'en')).toBe('English note');
    expect(resolveLocalizedNote(note, 'ja')).toBe('日本語メモ');
    expect(resolveLocalizedNote(note, 'ko')).toBe('한국어 메모');
    expect(resolveLocalizedNote({ en: 'Fallback only' }, 'ja')).toBe('Fallback only');
    expect(resolveLocalizedNote(null, 'en')).toBeNull();
  });
});

describe('country-to-locale mapping and geo fallback', () => {
  it('maps country codes to the 7 supported locales and validates stored values', () => {
    expect(DEFAULT_LOCALE).toBe('yue-HK');
    expect(mapCountryToLocale('HK')).toBe('yue-HK');
    expect(mapCountryToLocale(' mo ')).toBe('yue-HK');
    expect(mapCountryToLocale('TW')).toBe('zh-TW');
    expect(mapCountryToLocale('CN')).toBe('zh-CN');
    expect(mapCountryToLocale('JP')).toBe('ja');
    expect(mapCountryToLocale('KR')).toBe('ko');
    expect(mapCountryToLocale('US')).toBe('en');
    expect(mapCountryToLocale('GB')).toBe('en');
    expect(mapCountryToLocale('SG')).toBe('en');
    expect(mapCountryToLocale('XX')).toBe('yue-HK');
    expect(mapCountryToLocale('T1')).toBe('yue-HK');
    expect(mapCountryToLocale('')).toBe('yue-HK');
    expect(mapCountryToLocale(null)).toBe('yue-HK');
    expect(mapCountryToLocale(undefined)).toBe('yue-HK');

    expect(isValidLocale('yue-HK')).toBe(true);
    expect(isValidLocale('fr')).toBe(false);
    expect(normalizeStoredLocale('zh-Hant')).toBe('yue-HK');
    expect(normalizeStoredLocale('ja')).toBe('ja');
    expect(normalizeStoredLocale('invalid')).toBeNull();
  });

  it('uses Cloudflare /api/geo first, rejects non-JSON HTML, falls back, and caches in sessionStorage', async () => {
    const mockSessionStorage = createMockSessionStorage();
    vi.stubGlobal('window', { sessionStorage: mockSessionStorage });

    const cfResult = await detectVisitorGeo({
      bypassCache: true,
      fetchImpl: async (url) => {
        expect(url).toBe('/api/geo');
        return new Response(JSON.stringify({ country: 'HK', source: 'cloudflare' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      },
    });
    expect(cfResult).toEqual({ country: 'HK', source: 'cloudflare' });
    expect(getCachedGeoCountry()).toBe('HK');

    const cachedResult = await detectVisitorGeo({
      fetchImpl: async () => {
        throw new Error('Should not fetch when cached');
      },
    });
    expect(cachedResult).toEqual({ country: 'HK', source: 'cache' });

    clearCachedGeo();
    expect(getCachedGeoCountry()).toBeNull();

    // Non-JSON /api/geo falls back to api.country.is
    const seenUrls: string[] = [];
    const countryIsResult = await detectVisitorGeo({
      bypassCache: true,
      fetchImpl: async (url) => {
        seenUrls.push(String(url));
        if (url === '/api/geo') {
          return new Response('<html>SPA fallback</html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html' },
          });
        }
        if (url === 'https://api.country.is/') {
          return new Response(JSON.stringify({ country: 'jp' }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        throw new Error(`Unexpected url ${String(url)}`);
      },
    });
    expect(seenUrls).toEqual(['/api/geo', 'https://api.country.is/']);
    expect(countryIsResult).toEqual({ country: 'JP', source: 'country-is' });

    // XX/T1 or failures fall back to get.geojs.io, then fallback
    clearCachedGeo();
    const geojsResult = await detectVisitorGeo({
      bypassCache: true,
      fetchImpl: async (url) => {
        if (url === '/api/geo') {
          return new Response(JSON.stringify({ country: 'XX' }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        }
        if (url === 'https://api.country.is/') {
          return new Response('error', { status: 500 });
        }
        return new Response(JSON.stringify({ country: 'KR' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      },
    });
    expect(geojsResult).toEqual({ country: 'KR', source: 'geojs' });

    clearCachedGeo();
    const allFailResult = await detectVisitorGeo({
      bypassCache: true,
      fetchImpl: async () => {
        throw new Error('offline');
      },
    });
    expect(allFailResult).toEqual({ country: null, source: 'fallback' });
  });

  it('returns normalized country JSON with no-store headers from functions/api/geo.js', async () => {
    const cfRes = onRequestGet({
      request: {
        cf: { country: 'tw' },
        headers: new Headers({ 'CF-IPCountry': 'HK' }),
      },
    });
    expect(cfRes.headers.get('Cache-Control')).toBe('no-store, max-age=0');
    expect(await cfRes.json()).toEqual({ country: 'TW', source: 'cloudflare' });

    const headerRes = onRequestGet({
      request: {
        cf: { country: 'XX' },
        headers: new Headers({ 'CF-IPCountry': 'jp' }),
      },
    });
    expect(await headerRes.json()).toEqual({ country: 'JP', source: 'cloudflare' });

    const unknownRes = onRequestGet({
      request: {
        cf: { country: 'T1' },
        headers: new Headers(),
      },
    });
    expect(await unknownRes.json()).toEqual({ country: null, source: 'cloudflare' });
  });
});
