import type { Locale } from '../types';

type RewardScript = 'zh-Hant' | 'zh-CN' | 'ja' | 'ko';

interface RewardTranslationEntry {
  pattern: RegExp;
  'zh-Hant': string;
  'zh-CN'?: string;
  ja?: string;
  ko?: string;
}

const REWARD_TRANSLATIONS: RewardTranslationEntry[] = [
  // Wuthering Waves (鳴潮)
  {
    pattern: /^Astrites?$/i,
    'zh-Hant': '星聲',
    'zh-CN': '星声',
    ja: '星声',
    ko: '별의 소리',
  },
  {
    pattern: /^Radiant Tides?$/i,
    'zh-Hant': '浮金波紋',
    'zh-CN': '浮金波纹',
    ja: '金髄の波模様',
    ko: '빛나는 금빛 파도',
  },
  {
    pattern: /^Lustrous Tides?$/i,
    'zh-Hant': '喚聲渦紋',
    'zh-CN': '唤声涡纹',
    ja: '唱喚の渦模様',
    ko: '울려퍼지는 조수',
  },
  {
    pattern: /^Forging Tides?$/i,
    'zh-Hant': '鑄潮波紋',
    'zh-CN': '铸潮波纹',
    ja: '鍛潮の波模様',
    ko: '단조된 파도',
  },
  {
    pattern: /^Shell Credits?$/i,
    'zh-Hant': '貝幣',
    'zh-CN': '贝币',
    ja: 'シェルコイン',
    ko: '클램 코인',
  },
  {
    pattern: /^Advanced Resonance Potions?$/i,
    'zh-Hant': '高級共鳴促劑',
    'zh-CN': '高级共鸣促剂',
    ja: '高級共鳴強化剤',
    ko: '고급 공명 촉진제',
  },
  {
    pattern: /^Medium Resonance Potions?$/i,
    'zh-Hant': '中級共鳴促劑',
    'zh-CN': '中级共鸣促剂',
    ja: '中級共鳴強化剤',
    ko: '중급 공명 촉진제',
  },
  {
    pattern: /^Advanced Energy Cores?$/i,
    'zh-Hant': '高級能源核心',
    'zh-CN': '高级能源核心',
    ja: '高級エネルギーコア',
    ko: '고급 에너지 코어',
  },
  {
    pattern: /^Medium Energy Cores?$/i,
    'zh-Hant': '中級能源核心',
    'zh-CN': '中级能源核心',
    ja: '中級エネルギーコア',
    ko: '중급 에너지 코어',
  },
  {
    pattern: /^Medium Sealed Tubes?$/i,
    'zh-Hant': '中級密音筒',
    'zh-CN': '中级密音筒',
    ja: '中級レコードセット',
    ko: '중급 레코드 세트',
  },
  {
    pattern: /^Advanced Sealed Tubes?$/i,
    'zh-Hant': '高級密音筒',
    'zh-CN': '高级密音筒',
    ja: '高級レコードセット',
    ko: '고급 레코드 세트',
  },
  {
    pattern: /^Medium Revival Inhalers?$/i,
    'zh-Hant': '中級復甦吸霧',
    'zh-CN': '中级复苏吸雾',
    ja: '中級蘇生スプレー',
    ko: '중급 소생 스프레이',
  },
  {
    pattern: /^Medium Nutrient Blocks?$/i,
    'zh-Hant': '中級營養塊',
    'zh-CN': '中级营养块',
    ja: '中級栄養ブロック',
    ko: '중급 영양 블록',
  },
  {
    pattern: /^Crystal Solvents?$/i,
    'zh-Hant': '結晶溶劑',
    'zh-CN': '结晶溶剂',
    ja: '結晶波長板',
    ko: '결정 용제',
  },
  {
    pattern: /^Tuners?$/i,
    'zh-Hant': '調諧器',
    'zh-CN': '调谐器',
    ja: 'チュナ',
    ko: '튜너',
  },
  {
    pattern: /^Premium Tuners?$/i,
    'zh-Hant': '特級調諧器',
    'zh-CN': '特级调谐器',
    ja: '特級チュナ',
    ko: '특급 튜너',
  },

  // GODDESS OF VICTORY: NIKKE (勝利女神：妮姬)
  {
    pattern: /^Gems?$/i,
    'zh-Hant': '珠寶',
    'zh-CN': '珠宝',
    ja: 'ジュエル',
    ko: '쥬얼',
  },
  {
    pattern: /^Advanced Recruit Vouchers?$/i,
    'zh-Hant': '高級招募券',
    'zh-CN': '高级招募券',
    ja: '高級募集チケット',
    ko: '고급 모집 티켓',
  },
  {
    pattern: /^Recruit Vouchers?$/i,
    'zh-Hant': '招募券',
    'zh-CN': '招募券',
    ja: '募集チケット',
    ko: '모집 티켓',
  },
  {
    pattern: /^Growth Sets?(?:\s*\((.+)\))?$/i,
    'zh-Hant': '成長套組',
    'zh-CN': '成长套组',
    ja: '育成セット',
    ko: '성장 세트',
  },
  {
    pattern: /^Battle Data Sets?(?:\s*\((.+)\))?$/i,
    'zh-Hant': '戰鬥數據輯',
    'zh-CN': '战斗数据辑',
    ja: 'バトルデータセット',
    ko: '배틀 데이터 셋',
  },
  {
    pattern: /^Core Dust Cases?(?:\s*\((.+)\))?$/i,
    'zh-Hant': '芯塵盒',
    'zh-CN': '芯尘盒',
    ja: 'コアダストケース',
    ko: '코어 더스트 케이스',
  },
  {
    pattern: /^Credit Cases?(?:\s*\((.+)\))?$/i,
    'zh-Hant': '信用點盒',
    'zh-CN': '信用点盒',
    ja: 'クレジットケース',
    ko: '크레디트 케이스',
  },
  {
    pattern: /^Skill Manuals?$/i,
    'zh-Hant': '技能手冊',
    'zh-CN': '技能手册',
    ja: 'スキルマニュアル',
    ko: '스킬 매뉴얼',
  },
  {
    pattern: /^Burst Manuals?$/i,
    'zh-Hant': '爆裂手冊',
    'zh-CN': '爆裂手册',
    ja: 'バーストマニュアル',
    ko: '버스트 매뉴얼',
  },
  {
    pattern: /^Darling for a Day$/i,
    'zh-Hant': '一日親愛的',
    'zh-CN': '一日亲爱的',
    ja: '一日ダーリン',
    ko: '일일 달링',
  },
  {
    pattern: /^Ultraboost Module$/i,
    'zh-Hant': '超級增強模組',
    'zh-CN': '超级增强模块',
    ja: 'ウルトラブーストモジュール',
    ko: '울트라 부스트 모듈',
  },

  // Blue Archive (蔚藍檔案)
  {
    pattern: /^Pyroxenes?$/i,
    'zh-Hant': '青輝石',
    'zh-CN': '青辉石',
    ja: '青輝石',
    ko: '청휘석',
  },
  {
    pattern: /^Credits?$/i,
    'zh-Hant': '信用點數',
    'zh-CN': '信用点数',
    ja: 'クレジット',
    ko: '크레딧',
  },
  {
    pattern: /^AP$/i,
    'zh-Hant': 'AP',
    'zh-CN': 'AP',
    ja: 'AP',
    ko: 'AP',
  },
  {
    pattern: /^Eligma$/i,
    'zh-Hant': '神名文字碎片',
    'zh-CN': '神名文字碎片',
    ja: '神名のカケラ',
    ko: '엘리그마',
  },
  {
    pattern: /^Superior Activity Reports?$/i,
    'zh-Hant': '最高級活動報告',
    'zh-CN': '最高级活动报告',
    ja: '最上級レポート',
    ko: '최상급 활동 보고서',
  },
  {
    pattern: /^Activity Reports?$/i,
    'zh-Hant': '活動報告',
    'zh-CN': '活动报告',
    ja: 'レポート',
    ko: '활동 보고서',
  },

  // Reverse: 1999 (重返未來：1999)
  {
    pattern: /^Clear Drops?$/i,
    'zh-Hant': '純雨滴',
    'zh-CN': '纯雨滴',
    ja: '雨の雫',
    ko: '순수한 빗방울',
  },
  {
    pattern: /^Unilogs?$/i,
    'zh-Hant': '獨一律',
    'zh-CN': '独一律',
    ja: 'モノロー',
    ko: '모노로그',
  },
  {
    pattern: /^Sharpodont(?:y|ies)$/i,
    'zh-Hant': '利齒子兒',
    'zh-CN': '利齿子儿',
    ja: '咬噛銭貨',
    ko: '샤프돈티',
  },
  {
    pattern: /^Dust$/i,
    'zh-Hant': '微塵',
    'zh-CN': '微尘',
    ja: 'ダスト',
    ko: '더스트',
  },
  {
    pattern: /^Jar of Picrasma Cand(?:y|ies)$/i,
    'zh-Hant': '苦目糖果罐',
    'zh-CN': '苦目糖果罐',
    ja: '苦目キャンディ缶',
    ko: '피크라스마 캔디 항아리',
  },
  {
    pattern: /^Picrasma Cand(?:y|ies)$/i,
    'zh-Hant': '苦目糖果',
    'zh-CN': '苦目糖果',
    ja: '苦目キャンディ',
    ko: '피크라스마 캔디',
  },
  {
    pattern: /^Moments? of Dissonance$/i,
    'zh-Hant': '雜響',
    'zh-CN': '杂响',
    ja: '不協和音の瞬間',
    ko: '불협화음의 순간',
  },
  {
    pattern: /^Biting Box(?:es)?$/i,
    'zh-Hant': '嚙合匣',
    'zh-CN': '啮合匣',
    ja: '咬みつき箱',
    ko: '물어뜯는 상자',
  },
  {
    pattern: /^Enlighten(?:ment)?\s*I{1,3}$/i,
    'zh-Hant': '啟悟',
    'zh-CN': '启悟',
    ja: '啓発',
    ko: '계몽',
  },

  // Arknights: Endfield (明日方舟：終末地)
  {
    pattern: /^Oroberyls?$/i,
    'zh-Hant': '嵌晶玉',
    'zh-CN': '嵌晶玉',
    ja: '嵌晶玉',
    ko: '오로베릴',
  },
  {
    pattern: /^Headhunting Permits?$/i,
    'zh-Hant': '尋訪憑證',
    'zh-CN': '寻访凭证',
    ja: 'スカウト許可証',
    ko: '헤드헌팅 허가증',
  },
  {
    pattern: /^Chartered Headhunting Permits?$/i,
    'zh-Hant': '特許尋訪憑證',
    'zh-CN': '特许寻访凭证',
    ja: '特許スカウト許可証',
    ko: '특허 헤드헌팅 허가증',
  },
  {
    pattern: /^T-?Credits?$/i,
    'zh-Hant': '折金票',
    'zh-CN': '折金票',
    ja: 'Tクレジット',
    ko: 'T-크레딧',
  },
  {
    pattern: /^(?:Elementary|Intermediate|Advanced)\s+Combat Records?$/i,
    'zh-Hant': '作戰紀錄',
    'zh-CN': '作战记录',
    ja: '作戦記録',
    ko: '작전 기록',
  },
  {
    pattern: /^Combat Records?$/i,
    'zh-Hant': '作戰紀錄',
    'zh-CN': '作战记录',
    ja: '作戦記録',
    ko: '작전 기록',
  },
  {
    pattern: /^Arms? INSP(?:ection)?\s*(?:Sets?|Kits?)?$/i,
    'zh-Hant': '武器檢測套組',
    'zh-CN': '武器检测套组',
    ja: '武器点検セット',
    ko: '무기 점검 키트',
  },
  {
    pattern: /^Protoprisms?$/i,
    'zh-Hant': '原質稜鏡',
    'zh-CN': '原质棱镜',
    ja: 'プロトプリズム',
    ko: '프로토프리즘',
  },
  {
    pattern: /^Protodisks?$/i,
    'zh-Hant': '原質圓盤',
    'zh-CN': '原质圆盘',
    ja: 'プロトディスク',
    ko: '프로토디스크',
  },
  {
    pattern: /^Sanity Restore$/i,
    'zh-Hant': '理智恢復劑',
    'zh-CN': '理智恢复剂',
    ja: '理性回復剤',
    ko: '이성 회복제',
  },

  // Infinity Nikki (無限暖暖)
  {
    pattern: /^Diamonds?$/i,
    'zh-Hant': '鑽石',
    'zh-CN': '钻石',
    ja: 'ダイヤ',
    ko: '다이아',
  },
  {
    pattern: /^Revelation Crystals?$/i,
    'zh-Hant': '啟示水晶',
    'zh-CN': '启示水晶',
    ja: '啓示の水晶',
    ko: '계시 수정',
  },
  {
    pattern: /^Resonite Crystals?$/i,
    'zh-Hant': '共鳴水晶',
    'zh-CN': '共鸣水晶',
    ja: '共鳴水晶',
    ko: '공명 수정',
  },
  {
    pattern: /^Blings?$/i,
    'zh-Hant': '噗靈',
    'zh-CN': '噗灵',
    ja: 'プーリン',
    ko: '푸링',
  },
  {
    pattern: /^Shiny Bubbles?$/i,
    'zh-Hant': '閃亮泡泡',
    'zh-CN': '闪亮泡泡',
    ja: 'キラキラバブル',
    ko: '반짝이 방울',
  },
  {
    pattern: /^Threads?\s+of\s+Purity$/i,
    'zh-Hant': '純真絲線',
    'zh-CN': '纯真丝线',
    ja: '純真の糸',
    ko: '순수의 실',
  },
  {
    pattern: /^Vital Energy Crystals?$/i,
    'zh-Hant': '活躍能量結晶',
    'zh-CN': '活跃能量结晶',
    ja: '活力エネルギー結晶',
    ko: '활력 에너지 결정',
  },
  {
    pattern: /^Energy Crystals?$/i,
    'zh-Hant': '能量結晶',
    'zh-CN': '能量结晶',
    ja: 'エネルギー結晶',
    ko: '에너지 결정',
  },

  // Brown Dust 2 (棕色塵埃2)
  {
    pattern: /^Dias?$/i,
    'zh-Hant': '鑽石',
    'zh-CN': '钻石',
    ja: 'ダイヤ',
    ko: '다이아',
  },
  {
    pattern: /^Draw Tickets?$/i,
    'zh-Hant': '抽抽樂券',
    'zh-CN': '抽抽乐券',
    ja: 'ガチャ券',
    ko: '뽑기권',
  },
  {
    pattern: /^Cooked Rice$/i,
    'zh-Hant': '白飯',
    'zh-CN': '白饭',
    ja: 'ごはん',
    ko: '쌀밥',
  },
  {
    pattern: /^Blood Cocktails?$/i,
    'zh-Hant': '血雞尾酒',
    'zh-CN': '血鸡尾酒',
    ja: 'ブラッドカクテル',
    ko: '피 칵테일',
  },
  {
    pattern: /^Gold$/i,
    'zh-Hant': '金幣',
    'zh-CN': '金币',
    ja: 'ゴールド',
    ko: '골드',
  },
  {
    pattern: /^Tears? of Goddess$/i,
    'zh-Hant': '女神之淚',
    'zh-CN': '女神之泪',
    ja: '女神の涙',
    ko: '여신의 눈물',
  },
  {
    pattern: /^Refining Crystals?$/i,
    'zh-Hant': '精煉水晶',
    'zh-CN': '精炼水晶',
    ja: '製錬水晶',
    ko: '제련 수정',
  },

  // Girls' Frontline 2: Exilium (少女前線2：追放)
  {
    pattern: /^Collapse Pieces?$/i,
    'zh-Hant': '坍塌晶條',
    'zh-CN': '坍塌晶条',
    ja: 'コーラップスピース',
    ko: '붕괴 결정',
  },
  {
    pattern: /^Targeted Access Permissions?$/i,
    'zh-Hant': '專訪許可',
    'zh-CN': '专访许可',
    ja: '指定アクセス権限',
    ko: '지정 방문 허가',
  },
  {
    pattern: /^Access Permissions?$/i,
    'zh-Hant': '訪問許可',
    'zh-CN': '访问许可',
    ja: 'アクセス権限',
    ko: '방문 허가',
  },
  {
    pattern: /^Sardis Gold$/i,
    'zh-Hant': '薩狄斯金',
    'zh-CN': '萨狄斯金',
    ja: 'サルディスゴールド',
    ko: '사르디스 골드',
  },
  {
    pattern: /^Combat Reports?$/i,
    'zh-Hant': '作戰報告書',
    'zh-CN': '作战报告书',
    ja: '作戦報告書',
    ko: '작전 보고서',
  },
  {
    pattern: /^Analysis Blueprints?$/i,
    'zh-Hant': '解析圖紙',
    'zh-CN': '解析图纸',
    ja: '解析図面',
    ko: '분석 도면',
  },
  {
    pattern: /^Next-?Gen Memory Sticks?$/i,
    'zh-Hant': '次世代記憶體',
    'zh-CN': '次世代内存条',
    ja: '次世代メモリースティック',
    ko: '차세대 메모리 스틱',
  },
  {
    pattern: /^Transcription Conductors?$/i,
    'zh-Hant': '轉錄導體',
    'zh-CN': '转录导体',
    ja: '転写コンダクター',
    ko: '전사 도체',
  },

  // Azur Promilia (藍色星原：旅謠)
  {
    pattern: /^Star Crystals?$/i,
    'zh-Hant': '星晶',
    'zh-CN': '星晶',
    ja: '星晶',
    ko: '성정',
  },
  {
    pattern: /^Star Knot Cards?$/i,
    'zh-Hant': '星結卡',
    'zh-CN': '星结卡',
    ja: '星結カード',
    ko: '별매듭 카드',
  },
  {
    pattern: /^Uni$/i,
    'zh-Hant': '星幣',
    'zh-CN': '星币',
    ja: 'ユニ',
    ko: '유니',
  },

  // Neverness to Everness (異環)
  {
    pattern: /^Annuliths?$/i,
    'zh-Hant': '環石',
    'zh-CN': '环石',
    ja: '環石',
    ko: '애뉼리스',
  },
  {
    pattern: /^Fabricated Dice$/i,
    'zh-Hant': '擬造骰子',
    'zh-CN': '拟造骰子',
    ja: '擬造ダイス',
    ko: '모조 주사위',
  },
  {
    pattern: /^Solid Dice$/i,
    'zh-Hant': '實體骰子',
    'zh-CN': '实体骰子',
    ja: 'ソリッドダイス',
    ko: '솔리드 주사위',
  },
  {
    pattern: /^Fons$/i,
    'zh-Hant': '方斯',
    'zh-CN': '方斯',
    ja: 'フォンス',
    ko: '폰스',
  },
  {
    pattern: /^Beetle Coins?$/i,
    'zh-Hant': '甲蟲幣',
    'zh-CN': '甲虫币',
    ja: 'ビートルコイン',
    ko: '비틀 코인',
  },
  {
    pattern: /^Floe Cinema Tickets?$/i,
    'zh-Hant': '浮冰戲院門票',
    'zh-CN': '浮冰戏院门票',
    ja: 'フローシネマチケット',
    ko: '플로 시네마 티켓',
  },
  {
    pattern: /^Rising Hunter Guides?$/i,
    'zh-Hant': '新星獵人手冊',
    'zh-CN': '新星猎人手册',
    ja: '新人ハンターガイド',
    ko: '신입 헌터 가이드',
  },
  {
    pattern: /^Senior Hunter Guides?$/i,
    'zh-Hant': '資深獵人手冊',
    'zh-CN': '资深猎人手册',
    ja: '熟練ハンターガイド',
    ko: '숙련 헌터 가이드',
  },
  {
    pattern: /^Elite Hunter Guides?$/i,
    'zh-Hant': '菁英獵人手冊',
    'zh-CN': '菁英猎人手册',
    ja: '精鋭ハンターガイド',
    ko: '정예 헌터 가이드',
  },
  {
    pattern: /^Light Dyes?$/i,
    'zh-Hant': '淺色染料',
    'zh-CN': '浅色染料',
    ja: 'ライトダイ',
    ko: '라이트 염료',
  },
  {
    pattern: /^Colorless Dyes?$/i,
    'zh-Hant': '無色染料',
    'zh-CN': '无色染料',
    ja: 'カラーレスダイ',
    ko: '무색 염료',
  },
  {
    pattern: /^Chaotic Dyes?$/i,
    'zh-Hant': '混沌染料',
    'zh-CN': '混沌染料',
    ja: 'カオスダイ',
    ko: '혼돈 염료',
  },

  // Silver Palace (白銀之城)
  {
    pattern: /^Reactor Crystals?$/i,
    'zh-Hant': '反應結晶',
    'zh-CN': '反应结晶',
    ja: '反応結晶',
    ko: '반응 결정',
  },
  {
    pattern: /^Gold Bookmarks? of Simulation$/i,
    'zh-Hant': '模擬金書籤',
    'zh-CN': '模拟金书签',
    ja: '模擬の金しおり',
    ko: '시뮬레이션 금책갈피',
  },
  {
    pattern: /^Simulation\s*Bookmarks?$/i,
    'zh-Hant': '模擬書籤',
    'zh-CN': '模拟书签',
    ja: '模擬のしおり',
    ko: '시뮬레이션 책갈피',
  },
  {
    pattern: /^Simulation Shots?$/i,
    'zh-Hant': '模擬之射',
    'zh-CN': '模拟之射',
    ja: 'シミュレーションショット',
    ko: '시뮬레이션 샷',
  },
  {
    pattern: /^Judgm?ent Shots?$/i,
    'zh-Hant': '裁決之射',
    'zh-CN': '裁决之射',
    ja: 'ジャッジメントショット',
    ko: '심판의 샷',
  },
  {
    pattern: /^Paper Bookmarks? of Conspiracy$/i,
    'zh-Hant': '陰謀紙書籤',
    'zh-CN': '阴谋纸书签',
    ja: '陰謀の紙しおり',
    ko: '음모의 종이책갈피',
  },
  {
    pattern: /^Ounces?$/i,
    'zh-Hant': '盎司',
    'zh-CN': '盎司',
    ja: 'オンス',
    ko: '온스',
  },
  {
    pattern: /^Philosopher'?s Stones?$/i,
    'zh-Hant': '賢者之石',
    'zh-CN': '贤者之石',
    ja: '賢者の石',
    ko: '현자의 돌',
  },
  {
    pattern: /^Science of All Things:\s*Volume\s*(I{1,3})$/i,
    'zh-Hant': '萬物科學',
    'zh-CN': '万物科学',
    ja: '万物の科学',
    ko: '만물의 과학',
  },

  // Generic fallbacks
  {
    pattern: /^Coins?$/i,
    'zh-Hant': '金幣',
    'zh-CN': '金币',
    ja: 'コイン',
    ko: '코인',
  },
];

const PREMIUM_PATTERNS = [
  // WuWa
  /astrite/i,
  /星聲/,
  /星声/,
  /별의\s*소리/,
  /radiant\s*tide/i,
  /浮金波紋/,
  /浮金波纹/,
  /金髄の波模様/,
  /lustrous\s*tide/i,
  /喚聲渦紋/,
  /唤声涡纹/,
  /forging\s*tide/i,
  /鑄潮波紋/,
  /铸潮波纹/,
  // NIKKE
  /\bgems?\b/i,
  /珠寶/,
  /珠宝/,
  /ジュエル/,
  /쥬얼/,
  /recruit\s*voucher/i,
  /招募券/,
  /募集チケット/,
  /모집\s*티켓/,
  // Blue Archive
  /pyroxene/i,
  /青輝石/,
  /青辉石/,
  /청휘석/,
  // Reverse: 1999
  /clear\s*drop/i,
  /純雨滴/,
  /纯雨滴/,
  /雨の雫/,
  /순수한\s*빗방울/,
  /unilog/i,
  /獨一律/,
  /独一律/,
  /モノロー/,
  /모노로그/,
  // Arknights: Endfield
  /oroberyl/i,
  /嵌晶玉/,
  /오로베릴/,
  /headhunting\s*permit/i,
  /尋訪憑證/,
  /寻访凭证/,
  /スカウト許可証/,
  /헤드헌팅\s*허가증/,
  // Infinity Nikki & Brown Dust 2
  /\bdiamonds?\b/i,
  /鑽石/,
  /钻石/,
  /ダイヤ/,
  /다이아/,
  /\bdias?\b/i,
  /revelation\s*crystal/i,
  /啟示水晶/,
  /启示水晶/,
  /啓示の水晶/,
  /계시\s*수정/,
  /resonite\s*crystal/i,
  /共鳴水晶/,
  /共鸣水晶/,
  /draw\s*ticket/i,
  /抽抽樂券/,
  /抽抽乐券/,
  /ガチャ券/,
  /뽑기권/,
  // GFL2
  /collapse\s*piece/i,
  /坍塌晶條/,
  /坍塌晶条/,
  /コーラップスピース/,
  /붕괴\s*결정/,
  /access\s*permission/i,
  /專訪許可/,
  /专访许可/,
  /訪問許可/,
  /访问许可/,
  /アクセス権限/,
  /방문\s*허가/,
  // Azur Promilia
  /star\s*crystal/i,
  /星晶/,
  /성정/,
  /star\s*knot\s*card/i,
  /星結卡/,
  /星结卡/,
  /星結カード/,
  /별매듭\s*카드/,
  // NTE
  /annulith/i,
  /環石/,
  /环石/,
  /애뉼리스/,
  /fabricated\s*dice/i,
  /擬造骰子/,
  /拟造骰子/,
  /擬造ダイス/,
  /모조\s*주사위/,
  // Silver Palace
  /reactor\s*crystal/i,
  /反應結晶/,
  /反应结晶/,
  /反応結晶/,
  /반응\s*결정/,
  /gold\s*bookmark\s*of\s*simulation/i,
  /simulation\s*bookmark/i,
  /模擬金書籤/,
  /模拟金书签/,
  /模擬書籤/,
  /模拟书签/,
  /simulation\s*shot/i,
  /judgm?ent\s*shot/i,
  /模擬之射/,
  /模拟之射/,
  /裁決之射/,
  /裁决之射/,
];

const NON_PREMIUM_PATTERNS = [
  /refining\s*crystal/i,
  /精煉水晶/,
  /精炼水晶/,
  /vital\s*energy\s*crystal/i,
  /energy\s*crystal/i,
  /活躍能量結晶/,
  /能量結晶/,
  /crystal\s*solvent/i,
  /結晶溶劑/,
];

const NON_QTY_SUFFIX_RE = /\b(?:Type|Version|Part|Tier|Chapter|Level|Lv|Day|Rank|Volume|Vol)$/i;
const YEAR_QTY_RE = /^20\d{2}$/;

function resolveRewardScript(locale: Locale): RewardScript | null {
  switch (locale) {
    case 'yue-HK':
    case 'zh-HK':
    case 'zh-TW':
      return 'zh-Hant';
    case 'zh-CN':
      return 'zh-CN';
    case 'ja':
      return 'ja';
    case 'ko':
      return 'ko';
    case 'en':
      return null;
  }
}

export function splitReward(raw: string): { name: string; qty: string | null } {
  const cleaned = raw.trim().replace(/^and\s+/i, '');
  const leadingX = cleaned.match(/^[x×]\s*([\d,]+)\s+(.+)$/i);
  if (leadingX) {
    return { name: leadingX[2].trim(), qty: leadingX[1] };
  }
  const match = cleaned.match(/^(.+?)\s*[×x]\s*([\d,]+)$/i);
  if (match) {
    return { name: match[1].trim(), qty: match[2] };
  }
  const reverse = cleaned.match(/^([\d,]+)\s*[×x]\s+(.+)$/i);
  if (reverse) {
    return { name: reverse[2].trim(), qty: reverse[1] };
  }
  const trailingNum = cleaned.match(/^([a-zA-Z][a-zA-Z0-9\s'’-]+?)\s+(\d[\d,]*)$/);
  if (trailingNum) {
    const candidateName = trailingNum[1].trim();
    const candidateQty = trailingNum[2];
    if (!NON_QTY_SUFFIX_RE.test(candidateName) && !YEAR_QTY_RE.test(candidateQty)) {
      return { name: candidateName, qty: candidateQty };
    }
  }
  return { name: cleaned, qty: null };
}

export function localizeReward(raw: string, locale: Locale): string {
  const { name, qty } = splitReward(raw);
  const script = resolveRewardScript(locale);
  if (!script) {
    return qty ? `${name} ×${qty}` : name;
  }
  let translated = name;
  for (const entry of REWARD_TRANSLATIONS) {
    const m = name.match(entry.pattern);
    if (m) {
      const base = entry[script] ?? name;
      translated = m[1] ? `${base} (${m[1]})` : base;
      break;
    }
  }
  return qty ? `${translated} ×${qty}` : translated;
}

export function isPremiumReward(raw: string): boolean {
  if (NON_PREMIUM_PATTERNS.some((pattern) => pattern.test(raw))) return false;
  return PREMIUM_PATTERNS.some((pattern) => pattern.test(raw));
}

export function extractPremiumAmount(raw: string): number {
  if (!isPremiumReward(raw)) return 0;
  const { qty } = splitReward(raw);
  if (!qty) return 0;
  const num = Number.parseInt(qty.replaceAll(',', ''), 10);
  return Number.isFinite(num) ? num : 0;
}
