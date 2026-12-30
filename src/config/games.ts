import type { GameId, Locale, RedeemMode } from '../types';
import ICON_HASHES from './iconHashes.json';

const ICON_HASH_MAP: Partial<Record<GameId, string>> = ICON_HASHES;

function gameIconPath(gameId: GameId): string {
  const hash = ICON_HASH_MAP[gameId];
  return hash
    ? `./assets/images/game-${gameId}.png?v=${hash}`
    : `./assets/images/game-${gameId}.png`;
}

export interface GameMeta {
  id: GameId;
  name: Record<Locale, string>;
  shortName: Record<Locale, string>;
  mobileLabel: Record<Locale, string>;
  tagline: Record<Locale, string>;
  image: string;
  accentLabel: Record<Locale, string>;
  premiumCurrency: Record<Locale, string>;
  redeemMode: RedeemMode;
  comingSoon?: boolean;
  portalUrl: (locale: Locale) => string;
}

export const GAME_ORDER: GameId[] = [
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

const WUWA_LANG_MAP: Record<Locale, string> = {
  'yue-HK': 'zh-tw',
  'zh-HK': 'zh-tw',
  'zh-TW': 'zh-tw',
  'zh-CN': 'zh-tw',
  en: 'en',
  ja: 'jp',
  ko: 'kr',
};

const NIKKE_LANG_MAP: Record<Locale, string> = {
  'yue-HK': 'zh-TW',
  'zh-HK': 'zh-TW',
  'zh-TW': 'zh-TW',
  'zh-CN': 'zh-CN',
  en: 'en',
  ja: 'ja',
  ko: 'ko',
};

const BA_LANG_MAP: Record<Locale, string> = {
  'yue-HK': 'zh-tw',
  'zh-HK': 'zh-tw',
  'zh-TW': 'zh-tw',
  'zh-CN': 'zh-tw',
  en: 'en',
  ja: 'en',
  ko: 'ko',
};

const ENDFIELD_LANG_MAP: Record<Locale, string> = {
  'yue-HK': 'zh-tw',
  'zh-HK': 'zh-tw',
  'zh-TW': 'zh-tw',
  'zh-CN': 'zh-cn',
  en: 'en-us',
  ja: 'ja-jp',
  ko: 'ko-kr',
};

function getPortalUrl(gameId: GameId, locale: Locale): string {
  switch (gameId) {
    case 'wuwa':
      return `https://wutheringwaves.kurogames.com/${WUWA_LANG_MAP[locale]}/`;
    case 'nikke':
      return `https://www.blablalink.com/cdk?lang=${NIKKE_LANG_MAP[locale]}`;
    case 'ba':
      return `https://mcoupon.nexon.com/bluearchive?lang=${BA_LANG_MAP[locale]}`;
    case 're1999':
      return locale === 'zh-CN'
        ? 'https://re.bluepoch.com/'
        : locale === 'ja'
          ? 'https://re1999.bluepoch.com/jp/'
          : 'https://re1999.bluepoch.com/';
    case 'endfield':
      return `https://endfield.gryphline.com/${ENDFIELD_LANG_MAP[locale]}`;
    case 'nikki':
      return 'https://infinitynikki.infoldgames.com/proj/redeem_code.html';
    case 'bd2':
      return 'https://redeem.bd2.pmang.cloud/bd2/index.html';
    case 'gfl2':
      return 'https://gf2exilium.sunborngame.com/main/code';
    case 'azpr':
      if (locale === 'ja') return 'https://azurpromilia.jp/';
      if (locale === 'zh-CN') return 'https://azurpromilia.manjuu.com/home/';
      return 'https://azurpromilia.com/';
    case 'nte':
      return 'https://nte.perfectworld.com/';
    case 'silver-palace':
      return 'https://silverpalace.elementagames.com/special/gift/';
    case 'ananta':
      if (locale === 'ja') return 'https://www.anantagame.com/jp/m/';
      if (locale === 'zh-CN') return 'https://ananta.163.com/m/';
      if (locale === 'en' || locale === 'ko') return 'https://www.anantagame.com/m/';
      return 'https://www.anantagame.com/zh-cht/m/';
  }
}

export const GAMES: Record<GameId, GameMeta> = {
  wuwa: {
    id: 'wuwa',
    name: {
      'yue-HK': '鳴潮',
      'zh-HK': '鳴潮',
      'zh-TW': '鳴潮',
      'zh-CN': '鸣潮',
      en: 'Wuthering Waves',
      ja: '鳴潮',
      ko: '명조: 워더링 웨이브',
    },
    shortName: {
      'yue-HK': '鳴潮',
      'zh-HK': '鳴潮',
      'zh-TW': '鳴潮',
      'zh-CN': '鸣潮',
      en: 'WuWa',
      ja: '鳴潮',
      ko: '명조',
    },
    mobileLabel: {
      'yue-HK': '鳴潮',
      'zh-HK': '鳴潮',
      'zh-TW': '鳴潮',
      'zh-CN': '鸣潮',
      en: 'WuWa',
      ja: '鳴潮',
      ko: '명조',
    },
    tagline: {
      'yue-HK': '索拉里斯星聲、浮金波紋同共鳴者補給兌換碼（需喺遊戲內兌換）',
      'zh-HK': '索拉里斯星聲、浮金波紋與共鳴者補給兌換碼（須於遊戲內兌換）',
      'zh-TW': '索拉里斯星聲、浮金波紋與共鳴者補給兌換碼（需於遊戲內兌換）',
      'zh-CN': '索拉里斯星声、浮金波纹与共鸣者补给兑换码（需在游戏内兑换）',
      en: 'Astrite, Tides, and Resonator supply codes (redeem in-game)',
      ja: '星声・金髄の波模様・共鳴者補給の交換コード（ゲーム内引き換え）',
      ko: '별의 소리, 빛나는 금빛 파도 및 공명자 보급 코드 (게임 내 교환)',
    },
    image: gameIconPath('wuwa'),
    accentLabel: {
      'yue-HK': '青瓷潮汐',
      'zh-HK': '青瓷潮汐',
      'zh-TW': '青瓷潮汐',
      'zh-CN': '青瓷潮汐',
      en: 'Celadon Tide',
      ja: 'セラドンタイド',
      ko: '청자 타이드',
    },
    premiumCurrency: {
      'yue-HK': '星聲',
      'zh-HK': '星聲',
      'zh-TW': '星聲',
      'zh-CN': '星声',
      en: 'Astrite',
      ja: '星声',
      ko: '별의 소리',
    },
    redeemMode: 'in-game',
    portalUrl: (locale) => getPortalUrl('wuwa', locale),
  },
  nikke: {
    id: 'nikke',
    name: {
      'yue-HK': '勝利女神：妮姬',
      'zh-HK': '勝利女神：妮姬',
      'zh-TW': '勝利女神：妮姬',
      'zh-CN': '胜利女神：妮姬',
      en: 'GODDESS OF VICTORY: NIKKE',
      ja: '勝利の女神：NIKKE',
      ko: '승리의 여신: 니케',
    },
    shortName: {
      'yue-HK': '妮姬',
      'zh-HK': '妮姬',
      'zh-TW': '妮姬',
      'zh-CN': '妮姬',
      en: 'NIKKE',
      ja: 'NIKKE',
      ko: '니케',
    },
    mobileLabel: {
      'yue-HK': '妮姬',
      'zh-HK': '妮姬',
      'zh-TW': '妮姬',
      'zh-CN': '妮姬',
      en: 'NIKKE',
      ja: 'NIKKE',
      ko: '니케',
    },
    tagline: {
      'yue-HK': '珠寶、高級招募券同指揮官補給 CDK 兌換碼',
      'zh-HK': '珠寶、高級招募券與指揮官補給 CDK 兌換碼',
      'zh-TW': '珠寶、高級招募券與指揮官補給 CDK 兌換碼',
      'zh-CN': '珠宝、高级招募券与指挥官补给 CDK 兑换码',
      en: 'Gems, Recruit Vouchers, and Commander CDK codes via Blablalink',
      ja: 'ジュエル・高級募集チケット・指揮官CDK交換コード',
      ko: '쥬얼, 고급 모집 티켓 및 지휘관 CDK 리딤코드',
    },
    image: gameIconPath('nikke'),
    accentLabel: {
      'yue-HK': '戰術赤紅',
      'zh-HK': '戰術赤紅',
      'zh-TW': '戰術赤紅',
      'zh-CN': '战术赤红',
      en: 'Tactical Crimson',
      ja: 'タクティカルクリムゾン',
      ko: '택티컬 크림슨',
    },
    premiumCurrency: {
      'yue-HK': '珠寶',
      'zh-HK': '珠寶',
      'zh-TW': '珠寶',
      'zh-CN': '珠宝',
      en: 'Gem',
      ja: 'ジュエル',
      ko: '쥬얼',
    },
    redeemMode: 'web-paste',
    portalUrl: (locale) => getPortalUrl('nikke', locale),
  },
  ba: {
    id: 'ba',
    name: {
      'yue-HK': '蔚藍檔案',
      'zh-HK': '蔚藍檔案',
      'zh-TW': '蔚藍檔案',
      'zh-CN': '蔚蓝档案',
      en: 'Blue Archive',
      ja: 'ブルーアーカイブ',
      ko: '블루 아카이브',
    },
    shortName: {
      'yue-HK': '蔚藍檔案',
      'zh-HK': '蔚藍檔案',
      'zh-TW': '蔚藍檔案',
      'zh-CN': '蔚蓝档案',
      en: 'Blue Archive',
      ja: 'ブルアカ',
      ko: '블루아카',
    },
    mobileLabel: {
      'yue-HK': '蔚藍',
      'zh-HK': '蔚藍',
      'zh-TW': '蔚藍',
      'zh-CN': '蔚蓝',
      en: 'BA',
      ja: 'ブルアカ',
      ko: '블아',
    },
    tagline: {
      'yue-HK': '奇普托斯青輝石、招募券同老師物資序號',
      'zh-HK': '奇普托斯青輝石、招募券與老師物資序號',
      'zh-TW': '奇普托斯青輝石、招募券與老師物資序號',
      'zh-CN': '基沃托斯青辉石、招募券与老师物资序号',
      en: 'Pyroxenes, Credits, and Kivotos coupon codes via Nexon portal',
      ja: 'キヴォトス青輝石・クレジット・先生補給クーポン',
      ko: '키보토스 청휘석, 크레딧 및 선생님 쿠폰 코드',
    },
    image: gameIconPath('ba'),
    accentLabel: {
      'yue-HK': '奇普托斯天藍',
      'zh-HK': '奇普托斯天藍',
      'zh-TW': '奇普托斯天藍',
      'zh-CN': '基沃托斯天蓝',
      en: 'Kivotos Sky',
      ja: 'キヴォトススカイ',
      ko: '키보토스 스카이',
    },
    premiumCurrency: {
      'yue-HK': '青輝石',
      'zh-HK': '青輝石',
      'zh-TW': '青輝石',
      'zh-CN': '青辉石',
      en: 'Pyroxene',
      ja: '青輝石',
      ko: '청휘석',
    },
    redeemMode: 'web-paste',
    portalUrl: (locale) => getPortalUrl('ba', locale),
  },
  re1999: {
    id: 're1999',
    name: {
      'yue-HK': '重返未來：1999',
      'zh-HK': '重返未來：1999',
      'zh-TW': '重返未來：1999',
      'zh-CN': '重返未来：1999',
      en: 'Reverse: 1999',
      ja: 'リバース：1999',
      ko: '리버스: 1999',
    },
    shortName: {
      'yue-HK': '重返1999',
      'zh-HK': '重返1999',
      'zh-TW': '重返1999',
      'zh-CN': '重返1999',
      en: 'Reverse: 1999',
      ja: 'リバース1999',
      ko: '리버스1999',
    },
    mobileLabel: {
      'yue-HK': '1999',
      'zh-HK': '1999',
      'zh-TW': '1999',
      'zh-CN': '1999',
      en: 'R1999',
      ja: '1999',
      ko: '1999',
    },
    tagline: {
      'yue-HK': '純雨滴、獨一律同神秘學家補給碼（需喺遊戲內兌換）',
      'zh-HK': '純雨滴、獨一律與神秘學家補給碼（須於遊戲內兌換）',
      'zh-TW': '純雨滴、獨一律與神秘學家補給碼（需於遊戲內兌換）',
      'zh-CN': '纯雨滴、独一律与神秘学家补给码（需在游戏内兑换）',
      en: 'Clear Drops, Unilogs, and Arcanist supply codes (redeem in-game)',
      ja: '雨の雫・モノロー・神秘学家補給コード（ゲーム内引き換え）',
      ko: '순수한 빗방울, 모노로그 및 마도학자 보급 코드 (게임 내 교환)',
    },
    image: gameIconPath('re1999'),
    accentLabel: {
      'yue-HK': '復古琥珀',
      'zh-HK': '復古琥珀',
      'zh-TW': '復古琥珀',
      'zh-CN': '复古琥珀',
      en: 'Storm Amber',
      ja: 'ストームアンバー',
      ko: '스톰 앰버',
    },
    premiumCurrency: {
      'yue-HK': '純雨滴',
      'zh-HK': '純雨滴',
      'zh-TW': '純雨滴',
      'zh-CN': '纯雨滴',
      en: 'Clear Drop',
      ja: '雨の雫',
      ko: '순수한 빗방울',
    },
    redeemMode: 'in-game',
    portalUrl: (locale) => getPortalUrl('re1999', locale),
  },
  endfield: {
    id: 'endfield',
    name: {
      'yue-HK': '明日方舟：終末地',
      'zh-HK': '明日方舟：終末地',
      'zh-TW': '明日方舟：終末地',
      'zh-CN': '明日方舟：终末地',
      en: 'Arknights: Endfield',
      ja: 'アークナイツ：エンドフィールド',
      ko: '명일방주: 엔드필드',
    },
    shortName: {
      'yue-HK': '終末地',
      'zh-HK': '終末地',
      'zh-TW': '終末地',
      'zh-CN': '终末地',
      en: 'Endfield',
      ja: 'エンドフィールド',
      ko: '엔드필드',
    },
    mobileLabel: {
      'yue-HK': '終末地',
      'zh-HK': '終末地',
      'zh-TW': '終末地',
      'zh-CN': '终末地',
      en: 'Endfield',
      ja: '終末地',
      ko: '엔드필드',
    },
    tagline: {
      'yue-HK': '塔衛二嵌晶玉、尋訪憑證同工業開拓補給碼（需喺遊戲內兌換）',
      'zh-HK': '塔衛二嵌晶玉、尋訪憑證與工業開拓補給碼（須於遊戲內兌換）',
      'zh-TW': '塔衛二嵌晶玉、尋訪憑證與工業開拓補給碼（需於遊戲內兌換）',
      'zh-CN': '塔卫二嵌晶玉、寻访凭证与工业开拓补给码（需在游戏内兑换）',
      en: 'Oroberyl, Headhunting Permits, and Talos-II supplies (redeem in-game)',
      ja: '嵌晶玉・スカウト許可証・タロスII補給コード（ゲーム内引き換え）',
      ko: '오로베릴, 헤드헌팅 허가증 및 탈로스-II 보급 코드 (게임 내 교환)',
    },
    image: gameIconPath('endfield'),
    accentLabel: {
      'yue-HK': '工業琥珀黃',
      'zh-HK': '工業琥珀黃',
      'zh-TW': '工業琥珀黃',
      'zh-CN': '工业琥珀黄',
      en: 'Industrial Ochre',
      ja: 'インダストリアルオーカー',
      ko: '인더스트리얼 오커',
    },
    premiumCurrency: {
      'yue-HK': '嵌晶玉',
      'zh-HK': '嵌晶玉',
      'zh-TW': '嵌晶玉',
      'zh-CN': '嵌晶玉',
      en: 'Oroberyl',
      ja: '嵌晶玉',
      ko: '오로베릴',
    },
    redeemMode: 'in-game',
    portalUrl: (locale) => getPortalUrl('endfield', locale),
  },
  nikki: {
    id: 'nikki',
    name: {
      'yue-HK': '無限暖暖',
      'zh-HK': '無限暖暖',
      'zh-TW': '無限暖暖',
      'zh-CN': '无限暖暖',
      en: 'Infinity Nikki',
      ja: 'インフィニティニッキ',
      ko: '인피니티 니키',
    },
    shortName: {
      'yue-HK': '無限暖暖',
      'zh-HK': '無限暖暖',
      'zh-TW': '無限暖暖',
      'zh-CN': '无限暖暖',
      en: 'Infinity Nikki',
      ja: 'インフィニティニッキ',
      ko: '인피니티 니키',
    },
    mobileLabel: {
      'yue-HK': '暖暖',
      'zh-HK': '暖暖',
      'zh-TW': '暖暖',
      'zh-CN': '暖暖',
      en: 'Nikki',
      ja: 'ニッキ',
      ko: '니키',
    },
    tagline: {
      'yue-HK': '奇迹大陸鑽石、啟示水晶同噗靈搭配師兌換碼',
      'zh-HK': '奇迹大陸鑽石、啟示水晶與噗靈搭配師兌換碼',
      'zh-TW': '奇迹大陸鑽石、啟示水晶與噗靈搭配師兌換碼',
      'zh-CN': '奇迹大陆钻石、启示水晶与噗灵搭配师兑换码',
      en: 'Diamonds, Revelation Crystals, and Miraland stylist gift codes',
      ja: 'ダイヤ・啓示の水晶・マーベラス大陸の交換コード',
      ko: '다이아, 계시 수정 및 미라랜드 스타일리스트 리딤코드',
    },
    image: gameIconPath('nikki'),
    accentLabel: {
      'yue-HK': '粉晶幻彩',
      'zh-HK': '粉晶幻彩',
      'zh-TW': '粉晶幻彩',
      'zh-CN': '粉晶幻彩',
      en: 'Prism Rose',
      ja: 'プリズムローズ',
      ko: '프리즘 로즈',
    },
    premiumCurrency: {
      'yue-HK': '鑽石',
      'zh-HK': '鑽石',
      'zh-TW': '鑽石',
      'zh-CN': '钻石',
      en: 'Diamond',
      ja: 'ダイヤ',
      ko: '다이아',
    },
    redeemMode: 'web-paste',
    portalUrl: (locale) => getPortalUrl('nikki', locale),
  },
  bd2: {
    id: 'bd2',
    name: {
      'yue-HK': '棕色塵埃2',
      'zh-HK': '棕色塵埃2',
      'zh-TW': '棕色塵埃2',
      'zh-CN': '棕色尘埃2',
      en: 'Brown Dust 2',
      ja: 'ブラウンダスト2',
      ko: '브라운더스트2',
    },
    shortName: {
      'yue-HK': '棕2',
      'zh-HK': '棕2',
      'zh-TW': '棕2',
      'zh-CN': '棕2',
      en: 'BD2',
      ja: 'ブラダス2',
      ko: '브더2',
    },
    mobileLabel: {
      'yue-HK': '棕2',
      'zh-HK': '棕2',
      'zh-TW': '棕2',
      'zh-CN': '棕2',
      en: 'BD2',
      ja: 'ブラダス2',
      ko: '브더2',
    },
    tagline: {
      'yue-HK': '鑽石、抽抽樂券同史貝倫冒險補給序號',
      'zh-HK': '鑽石、抽抽樂券與史貝倫冒險補給序號',
      'zh-TW': '鑽石、抽抽樂券與史貝倫冒險補給序號',
      'zh-CN': '钻石、抽抽乐券与冒牌大陆补给序号',
      en: 'Dia, Draw Tickets, and official Pmang coupon codes',
      ja: 'ダイヤ・ガチャ券・公式クーポンコード',
      ko: '다이아, 뽑기권 및 공식 쿠폰 코드',
    },
    image: gameIconPath('bd2'),
    accentLabel: {
      'yue-HK': '古銅沙金',
      'zh-HK': '古銅沙金',
      'zh-TW': '古銅沙金',
      'zh-CN': '古铜沙金',
      en: 'Bronze Dune',
      ja: 'ブロンズデューン',
      ko: '브론즈 듄',
    },
    premiumCurrency: {
      'yue-HK': '鑽石 / 抽抽樂券',
      'zh-HK': '鑽石 / 抽抽樂券',
      'zh-TW': '鑽石 / 抽抽樂券',
      'zh-CN': '钻石 / 抽抽乐券',
      en: 'Dia & Draw Ticket',
      ja: 'ダイヤ / ガチャ券',
      ko: '다이아 / 뽑기권',
    },
    redeemMode: 'web-paste',
    portalUrl: (locale) => getPortalUrl('bd2', locale),
  },
  gfl2: {
    id: 'gfl2',
    name: {
      'yue-HK': '少女前線2：追放',
      'zh-HK': '少女前線2：追放',
      'zh-TW': '少女前線2：追放',
      'zh-CN': '少女前线2：追放',
      en: "Girls' Frontline 2: Exilium",
      ja: 'ドールズフロントライン2：エクシリウム',
      ko: '소녀전선2: 망명',
    },
    shortName: {
      'yue-HK': '少前2',
      'zh-HK': '少前2',
      'zh-TW': '少前2',
      'zh-CN': '少前2',
      en: 'GFL2',
      ja: 'ドルフロ2',
      ko: '소전2',
    },
    mobileLabel: {
      'yue-HK': '少前2',
      'zh-HK': '少前2',
      'zh-TW': '少前2',
      'zh-CN': '少前2',
      en: 'GFL2',
      ja: 'ドルフロ2',
      ko: '소전2',
    },
    tagline: {
      'yue-HK': '坍塌晶條、專訪許可同艾莫號戰術物資兌換碼',
      'zh-HK': '坍塌晶條、專訪許可與艾莫號戰術物資兌換碼',
      'zh-TW': '坍塌晶條、專訪許可與艾莫號戰術物資兌換碼',
      'zh-CN': '坍塌晶条、专访许可与艾莫号战术物资兑换码',
      en: 'Collapse Pieces, Access Permissions, and Elmo tactical gift codes',
      ja: 'コーラップスピース・アクセス権限・エルモ号補給コード',
      ko: '붕괴 결정, 지정 방문 허가 및 엘모호 보급 코드',
    },
    image: gameIconPath('gfl2'),
    accentLabel: {
      'yue-HK': '戰術焰橙',
      'zh-HK': '戰術焰橙',
      'zh-TW': '戰術焰橙',
      'zh-CN': '战术焰橙',
      en: 'Tactical Flare',
      ja: 'タクティカルフレア',
      ko: '택티컬 플레어',
    },
    premiumCurrency: {
      'yue-HK': '坍塌晶條',
      'zh-HK': '坍塌晶條',
      'zh-TW': '坍塌晶條',
      'zh-CN': '坍塌晶条',
      en: 'Collapse Piece',
      ja: 'コーラップスピース',
      ko: '붕괴 결정',
    },
    redeemMode: 'web-paste',
    portalUrl: (locale) => getPortalUrl('gfl2', locale),
  },
  azpr: {
    id: 'azpr',
    name: {
      'yue-HK': '藍色星原：旅謠',
      'zh-HK': '藍色星原：旅謠',
      'zh-TW': '藍色星原：旅謠',
      'zh-CN': '蓝色星原：旅谣',
      en: 'Azur Promilia',
      ja: 'アズールプロミリア',
      ko: '아주르 프로밀리아',
    },
    shortName: {
      'yue-HK': '藍色星原',
      'zh-HK': '藍色星原',
      'zh-TW': '藍色星原',
      'zh-CN': '蓝色星原',
      en: 'Azur Promilia',
      ja: 'アズプロ',
      ko: '아주르',
    },
    mobileLabel: {
      'yue-HK': '星原',
      'zh-HK': '星原',
      'zh-TW': '星原',
      'zh-CN': '星原',
      en: 'AZPR',
      ja: 'アズプロ',
      ko: '아주르',
    },
    tagline: {
      'yue-HK': '普羅米利亞星晶、星結卡同奇波旅途補給碼（需喺遊戲內兌換）',
      'zh-HK': '普羅米利亞星晶、星結卡與奇波旅途補給碼（須於遊戲內兌換）',
      'zh-TW': '普羅米利亞星晶、星結卡與奇波旅途補給碼（需於遊戲內兌換）',
      'zh-CN': '普罗米利亚星晶、星结卡与奇波旅途补给码（需在游戏内兑换）',
      en: 'Star Crystals, Star Knot Cards, and Promilia gift codes (redeem in-game)',
      ja: '星晶・星結カード・プロミリア補給コード（ゲーム内引き換え）',
      ko: '성정, 별매듭 카드 및 프로밀리아 보급 코드 (게임 내 교환)',
    },
    image: gameIconPath('azpr'),
    accentLabel: {
      'yue-HK': '星海碧藍',
      'zh-HK': '星海碧藍',
      'zh-TW': '星海碧藍',
      'zh-CN': '星海碧蓝',
      en: 'Astral Azure',
      ja: 'アストラルアジュール',
      ko: '아스트랄 아주르',
    },
    premiumCurrency: {
      'yue-HK': '星晶 / 星結卡',
      'zh-HK': '星晶 / 星結卡',
      'zh-TW': '星晶 / 星結卡',
      'zh-CN': '星晶 / 星结卡',
      en: 'Star Crystal & Star Knot Card',
      ja: '星晶 / 星結カード',
      ko: '성정 / 별매듭 카드',
    },
    redeemMode: 'in-game',
    portalUrl: (locale) => getPortalUrl('azpr', locale),
  },
  nte: {
    id: 'nte',
    name: {
      'yue-HK': '異環',
      'zh-HK': '異環',
      'zh-TW': '異環',
      'zh-CN': '异环',
      en: 'Neverness to Everness',
      ja: 'Neverness to Everness',
      ko: '이환 (NTE)',
    },
    shortName: {
      'yue-HK': '異環',
      'zh-HK': '異環',
      'zh-TW': '異環',
      'zh-CN': '异环',
      en: 'NTE',
      ja: 'NTE',
      ko: '이환',
    },
    mobileLabel: {
      'yue-HK': '異環',
      'zh-HK': '異環',
      'zh-TW': '異環',
      'zh-CN': '异环',
      en: 'NTE',
      ja: 'NTE',
      ko: '이환',
    },
    tagline: {
      'yue-HK': '海特洛市環石、擬造骰子同異象獵人補給碼（需喺遊戲內兌換）',
      'zh-HK': '海特洛市環石、擬造骰子與異象獵人補給碼（須於遊戲內兌換）',
      'zh-TW': '海特洛市環石、擬造骰子與異象獵人補給碼（需於遊戲內兌換）',
      'zh-CN': '海特洛市环石、拟造骰子与异象猎人补给码（需在游戏内兑换）',
      en: 'Annulith, Fabricated Dice, and Hethereau codes (redeem in-game)',
      ja: '環石・擬造ダイス・異象ハンター補給コード（ゲーム内引き換え）',
      ko: '애뉼리스, 모조 주사위 및 이상 헌터 보급 코드 (게임 내 교환)',
    },
    image: gameIconPath('nte'),
    accentLabel: {
      'yue-HK': '異象霓虹青',
      'zh-HK': '異象霓虹青',
      'zh-TW': '異象霓虹青',
      'zh-CN': '异象霓虹青',
      en: 'Anomaly Neon',
      ja: 'アノマリーネオン',
      ko: '어노말리 네온',
    },
    premiumCurrency: {
      'yue-HK': '環石',
      'zh-HK': '環石',
      'zh-TW': '環石',
      'zh-CN': '环石',
      en: 'Annulith',
      ja: '環石',
      ko: '애뉼리스',
    },
    redeemMode: 'in-game',
    portalUrl: (locale) => getPortalUrl('nte', locale),
  },
  'silver-palace': {
    id: 'silver-palace',
    name: {
      'yue-HK': '白銀之城',
      'zh-HK': '白銀之城',
      'zh-TW': '白銀之城',
      'zh-CN': '白银之城',
      en: 'Silver Palace',
      ja: 'シルバーパレス',
      ko: '실버 팰리스',
    },
    shortName: {
      'yue-HK': '白銀之城',
      'zh-HK': '白銀之城',
      'zh-TW': '白銀之城',
      'zh-CN': '白银之城',
      en: 'Silver Palace',
      ja: 'シルバーパレス',
      ko: '실버 팰리스',
    },
    mobileLabel: {
      'yue-HK': '白銀',
      'zh-HK': '白銀',
      'zh-TW': '白銀',
      'zh-CN': '白银',
      en: 'Silver',
      ja: '白銀',
      ko: '실버',
    },
    tagline: {
      'yue-HK': '白銀城反應結晶、模擬金書籤同偵探物資禮包碼',
      'zh-HK': '白銀城反應結晶、模擬金書籤與偵探物資禮包碼',
      'zh-TW': '白銀城反應結晶、模擬金書籤與偵探物資禮包碼',
      'zh-CN': '白银城反应结晶、模拟金书签与侦探物资礼包码',
      en: 'Reactor Crystals, Simulation Bookmarks, and Silvernia gift codes',
      ja: '反応結晶・模擬の金しおり・探偵物資ギフトコード',
      ko: '반응 결정, 시뮬레이션 금책갈피 및 탐정 물자 코드',
    },
    image: gameIconPath('silver-palace'),
    accentLabel: {
      'yue-HK': '白銀霧藍',
      'zh-HK': '白銀霧藍',
      'zh-TW': '白銀霧藍',
      'zh-CN': '白银雾蓝',
      en: 'Silverium Mist',
      ja: 'シルベリウムミスト',
      ko: '실베리움 미스트',
    },
    premiumCurrency: {
      'yue-HK': '反應結晶 / 模擬書籤',
      'zh-HK': '反應結晶 / 模擬書籤',
      'zh-TW': '反應結晶 / 模擬書籤',
      'zh-CN': '反应结晶 / 模拟书签',
      en: 'Reactor Crystal & SimulationBookmark',
      ja: '反応結晶 / 模擬しおり',
      ko: '반응 결정 / 시뮬레이션 책갈피',
    },
    redeemMode: 'web-paste',
    portalUrl: (locale) => getPortalUrl('silver-palace', locale),
  },
  ananta: {
    id: 'ananta',
    name: {
      'yue-HK': '無限大',
      'zh-HK': '無限大',
      'zh-TW': '無限大',
      'zh-CN': '无限大',
      en: 'ANANTA',
      ja: '無限大ANANTA',
      ko: '무한대 ANANTA',
    },
    shortName: {
      'yue-HK': '無限大',
      'zh-HK': '無限大',
      'zh-TW': '無限大',
      'zh-CN': '无限大',
      en: 'ANANTA',
      ja: 'ANANTA',
      ko: 'ANANTA',
    },
    mobileLabel: {
      'yue-HK': '無限大',
      'zh-HK': '無限大',
      'zh-TW': '無限大',
      'zh-CN': '无限大',
      en: 'ANANTA',
      ja: 'ANANTA',
      ko: 'ANANTA',
    },
    tagline: {
      'yue-HK': '2027 年 1 月 15 日全球上線，開服後自動追蹤最新兌換碼',
      'zh-HK': '2027 年 1 月 15 日全球上線，開服後將自動追蹤最新兌換碼',
      'zh-TW': '2027 年 1 月 15 日全球上線，開服後將自動追蹤最新兌換碼',
      'zh-CN': '2027 年 1 月 15 日全球上线，开服后将自动追踪最新兑换码',
      en: 'Launching globally on Jan 15, 2027 — automatic code tracking begins at launch',
      ja: '2027年1月15日グローバル配信予定。配信開始後に交換コードを自動追跡します',
      ko: '2027년 1월 15일 글로벌 출시 예정 — 출시 후 리딤코드를 자동 추적합니다',
    },
    image: gameIconPath('ananta'),
    accentLabel: {
      'yue-HK': '都市電紫',
      'zh-HK': '都市電紫',
      'zh-TW': '都市電紫',
      'zh-CN': '都市电紫',
      en: 'Nova Violet',
      ja: 'ノヴァバイオレット',
      ko: '노바 바이올렛',
    },
    premiumCurrency: {
      'yue-HK': '2027.01.15 全球上線',
      'zh-HK': '2027.01.15 全球上線',
      'zh-TW': '2027.01.15 全球上線',
      'zh-CN': '2027.01.15 全球上线',
      en: 'Launching Jan 15, 2027',
      ja: '2027.01.15 配信予定',
      ko: '2027.01.15 출시 예정',
    },
    redeemMode: 'coming-soon',
    comingSoon: true,
    portalUrl: (locale) => getPortalUrl('ananta', locale),
  },
};

export function buildRedeemUrl(gameId: GameId, code: string, locale: Locale): string {
  const baseUrl = getPortalUrl(gameId, locale);
  if (GAMES[gameId].redeemMode !== 'web-prefill') {
    return baseUrl;
  }
  const encoded = encodeURIComponent(code.trim());
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}code=${encoded}`;
}

export function makeCodeKey(gameId: GameId, code: string): string {
  return `${gameId}:${code.trim().toUpperCase()}`;
}
