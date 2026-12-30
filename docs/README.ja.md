# LumiCodeHub — 主要ソシャゲ交換コード＆Discordクエスト収集サイト

[繁體中文（香港・廣東話）](../README.md) · [繁體中文（香港・書面語）](README.zh-HK.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![Version](https://img.shields.io/badge/version-v1.0.0-227e82?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Sync](https://img.shields.io/badge/Sync-Every_3h-0ea5e9?style=flat-square&logo=githubactions&logoColor=white)
![Games](https://img.shields.io/badge/Games-12-10b981?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-7-8b5cf6?style=flat-square)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Ready-f38020?style=flat-square&logo=cloudflarepages&logoColor=white)

Apple ネイティブアプリの質感を参考に、青磁ジェイドティール（Celadon Jade Teal `#227e82` / `#57cfd1`）を基調として構築された **React 19 + Vite 8 + TypeScript + Motion** 静的ウェブアプリです。**12 タイトルの主要ゲーム**の最新交換コード（シリアルコード）と **Discord クエスト**報酬を一括管理。ログイン不要で、**外部依存ゼロの Node 22 マルチソース自動同期パイプライン（3 時間ごと）**と **Cloudflare Pages エッジ地域判定**を備えています。

> [!NOTE]
> **姉妹サイト（Sister Site）**：HoYoverse タイトル（『原神』『崩壊：スターレイル』『ゼンレスゾーンゼロ』など）をプレイしている方は、姉妹サイト **[HoYoCodeHub](https://hoyocodehub.flareup.cc.cd/#/home)**（[GitHub リポジトリ](https://github.com/myai21022/HoYoCodeHub)）もあわせてご利用ください。
> 本ドキュメントは日本語版です。上部の 7 言語スイッチャーから他の言語へ切り替えられます。

---

## 対応 12 タイトル一覧

| ゲーム ID (`id`) | ゲームタイトル | 主なガチャ石・資源 | 交換方式 | 公式交換ページ／公式サイト | 参照データソース |
| --- | --- | --- | --- | --- | --- |
| `wuwa` | **鳴潮**（Wuthering Waves） | 星声 / Astrite | ゲーム内入力 (`in-game`) | [wutheringwaves.kurogames.com](https://wutheringwaves.kurogames.com/) | `gacha.gg`, `prydwen.gg`, `Fandom Wiki`, `manual-codes.json`, `Discord Quests` |
| `nikke` | **勝利の女神：NIKKE** | ジュエル / Gem | 自動コピー＆Web 貼付 (`web-paste`) | [blablalink.com/cdk](https://www.blablalink.com/cdk) | `gacha.gg`, `prydwen.gg`, `Discord Quests` |
| `ba` | **ブルーアーカイブ**（Blue Archive） | 青輝石 / Pyroxene | 自動コピー＆Web 貼付 (`web-paste`) | [mcoupon.nexon.com/bluearchive](https://mcoupon.nexon.com/bluearchive) | `gacha.gg`, `Fandom Wiki`, `Discord Quests` |
| `re1999` | **リバース：1999**（Reverse: 1999） | 雨の雫 / Clear Drop | ゲーム内入力 (`in-game`) | [re1999.bluepoch.com](https://re1999.bluepoch.com/) | `gacha.gg`, `Fandom Wiki`, `Discord Quests` |
| `endfield` | **アークナイツ：エンドフィールド** | 赤晶玉 / Oroberyl | ゲーム内入力 (`in-game`) | [endfield.gryphline.com](https://endfield.gryphline.com/) | `gacha.gg`, `prydwen.gg`, `Discord Quests` |
| `nikki` | **インフィニティニッキ**（Infinity Nikki） | ダイヤ / Diamond | 自動コピー＆Web 貼付 (`web-paste`) | [infinitynikki.infoldgames.com/proj/redeem_code.html](https://infinitynikki.infoldgames.com/proj/redeem_code.html) | `gacha.gg`, `Discord Quests` |
| `bd2` | **ブラウンダスト2**（Brown Dust 2） | ダイヤ / ガチャ券 | 自動コピー＆Web 貼付 (`web-paste`) | [redeem.bd2.pmang.cloud/bd2/index.html](https://redeem.bd2.pmang.cloud/bd2/index.html) | `gacha.gg`, `Discord Quests` |
| `gfl2` | **ドールズフロントライン2：エクシリウム** | コーラップスピース / Collapse Piece | 自動コピー＆Web 貼付 (`web-paste`) | [gf2exilium.sunborngame.com/main/code](https://gf2exilium.sunborngame.com/main/code) | `manual-codes.json`, `Discord Quests` |
| `azpr` | **アズールプロミリア**（Azur Promilia） | 星晶 / 星結カード | ゲーム内入力 (`in-game`) | [azurpromilia.jp](https://azurpromilia.jp/) | `gacha.gg`（探索）, `manual-codes.json`, `Discord Quests` |
| `nte` | **Neverness to Everness**（異環 / NTE） | 環石 / Annulith | ゲーム内入力 (`in-game`) | [nte.perfectworld.com](https://nte.perfectworld.com/) | `gacha.gg`, `Discord Quests` |
| `silver-palace` | **白銀の城**（Silver Palace） | Reactor Crystal / Simulation Bookmark | 自動コピー＆Web 貼付 (`web-paste`) | [silverpalace.elementagames.com/special/gift/](https://silverpalace.elementagames.com/special/gift/) | `gacha.gg`, `manual-codes.json`, `Discord Quests` |
| `ananta` | **無限大ANANTA**（ANANTA） | `2027.01.15` リリース予定 | 近日公開 (`coming-soon`) | [anantagame.com/jp/m/](https://www.anantagame.com/jp/m/) | `gacha.gg`（探索）, `manual-codes.json`, `Discord Quests` |

> **補足**：`web-paste` 対応タイトルではコードを自動コピーしたうえで現在の言語に合った公式交換ページを開きます（`azpr` と `ananta` は地域に応じて JP / CN / Global サイトへ自動遷移）。`in-game` タイトルではゲーム内入力手順のガイドモーダルを表示します。

---

## 主な機能

### 1. ホーム Hero **Apple Bento ライブダッシュボード**
- **アニメーション進捗リング**：有効な交換コードの受取進捗をひと目で確認できます。
- **未受取ガチャ資源 Chips**：星声、ジュエル、青輝石、雨の雫、赤晶玉、ダイヤ、コーラップスピース、星晶、環石、Reactor Crystal などの未受取合計を自動集計します。
- **新着／期限間近のワンクリックコピー**：一覧ページへ移動せずホームから即コピー可能です。
- **Discord クエスト注目カード**：開催中のクエストを検出し、`#/quests` へ直接遷移できます。

### 2. **青磁ジェイドティール＆2 層アイコンアニメーション**
- **ライトモード**：温かみのある紙色（`#f6f5f0` → `#e9e6dc`）に青磁ティール `#227e82` を組み合わせた構成。
- **ダークモード**：目に優しいニュートラルチャコール（`#12151a` → `#080a0d`）に明るいティール `#57cfd1`。
- **奥行きのある背景アイコン＆12 タイトルシームレス Icon Marquee**：ホバーで一時停止・フロストガラステキスト表示、`prefers-reduced-motion` に完全対応。

### 3. **Apple モーション＆Liquid Glass 判定**
- 弾性のある Segmented Control、72 時間以内の新着シマー、チェック時のマイクロパーティクル演出、**Dynamic Island** 復帰プロンプトを搭載。
- Apple プラットフォーム（iOS / iPadOS / macOS Safari / PWA）を自動判定し、適切な Liquid Glass スタイルを適用します。

### 4. **12 タイトル対応 Discord クエスト自動追跡（`#/quests`）**
- `#/quests` および `#/quests/<game>` ルーティングに対応。
- 報酬種別フィルタ（すべて／ゲーム内コード／Discord Orbs／コレクタブル）、キーワード検索、完了済み非表示機能を搭載。
- Desktop / Mobile / PlayStation / Xbox / Switch ごとの必要プレイ・視聴時間を整理して表示します。

### 5. **マルチソース自動同期＆HTTP 条件付きキャッシュ**
- 外部 npm 依存ゼロの Node.js 22 スクリプトで `gacha.gg`、`prydwen.gg`、`Fandom Wiki` MediaWiki API、2 系統の Discord Quests フィード、`data/manual-*.json` を統合。
- `.cache/http-cache.json`（ETag / Last-Modified）による条件付きリクエストとコンパクト JSON 出力で、実質的な変更があるときのみコミットします。

### 6. **7 言語 i18n＆IP 地域自動判定**
- 対応言語：`yue-HK`（デフォルト）、`zh-HK`、`zh-TW`、`zh-CN`、`en`、`ja`、`ko`。
- 判定フォールバック順：Cloudflare Pages Function `GET /api/geo`（`functions/api/geo.js`）→ `https://api.country.is/` → `https://get.geojs.io/v1/ip/country.json` → `yue-HK`。
- 国コードは `sessionStorage`（`lumicodehub:geo:v1`）にのみ一時保存し、手動選択時は `localStorage` に保存して自動上書きを停止します。

### 7. **完全ローカル保存＆JSON バックアップ**
- すべての状態はブラウザの `localStorage` に保存されます：
  - `lumicodehub:redeemed:v1`：受取済みコード記録
  - `lumicodehub:completed-quests:v1`：完了済みクエスト記録
  - `lumicodehub:prefs:v1`：言語・自動／手動モード・ライト／ダーク設定
- `BackupPayload`（`app: "LumiCodeHub"`, `version: 1`, `exportedAt`, `redeemed`, `completedQuests`）形式のエクスポート／インポートに対応（旧 `RedeemedMap` JSON 互換、マージ／上書き選択可）。

---

## システム構成＆同期パイプライン

```mermaid
flowchart LR
  subgraph Sources["外部データソース＆手動ルール"]
    GG["gacha.gg (codes HTML)"]
    PW["prydwen.gg (page-data JSON / HTML)"]
    FW["Fandom Wiki (MediaWiki api.php)"]
    DQ["api.discordquest.com"]
    AA["aamiaa/discord-api-diff"]
    MC["data/manual-codes.json"]
    MQ["data/manual-quests.json"]
  end

  subgraph CI["GitHub Actions (3 時間ごと / UTC 0 */3 * * *)"]
    CACHE[".cache/http-cache.json (ETag / Last-Modified)"]
    SA["scripts/sync-all.mjs"]
    SC["scripts/sync-codes.mjs"]
    SQ["scripts/sync-quests.mjs"]
  end

  subgraph Data["コンパクト静的データセット"]
    DC["public/data/codes.json"]
    DQJ["public/data/quests.json"]
  end

  subgraph Deploy["Cloudflare Pages / 静的ホスティング"]
    SPA["React 19 SPA (dist/)"]
    GEO["Edge Function: functions/api/geo.js (/api/geo)"]
  end

  subgraph Client["ブラウザクライアント"]
    UI["LumiCodeHub UI"]
    LS["localStorage + sessionStorage"]
  end

  GG --> SC
  PW --> SC
  FW --> SC
  MC --> SC
  DQ --> SQ
  AA --> SQ
  MQ --> SQ
  SA --> SC
  SA --> SQ
  CACHE <--> SC
  CACHE <--> SQ
  SC --> DC
  SQ --> DQJ
  DC --> SPA
  DQJ --> SPA
  SPA --> UI
  GEO --> UI
  UI <--> LS
```

---

## ディレクトリ構成

```text
LumiCodeHub/
├── .github/
│   └── workflows/
│       ├── release.yml              # LumiCodeHub-vX.Y.Z-dist.zip 自動ビルド・配布
│       └── sync-codes.yml           # 3 時間ごとのコード＆クエスト自動同期
├── data/
│   ├── manual-codes.json            # 手動追加／上書き／強制期限切れルール（最優先）
│   └── manual-quests.json           # Discord クエスト手動ルール（最優先）
├── docs/
│   ├── README.zh-HK.md              # 繁體中文（香港・書面語）
│   ├── README.zh-TW.md              # 繁體中文（台灣）
│   ├── README.zh-CN.md              # 简体中文
│   ├── README.en.md                 # English
│   ├── README.ja.md                 # 日本語
│   └── README.ko.md                 # 한국어
├── functions/api/geo.js             # Cloudflare Pages Function (/api/geo)
├── public/
│   ├── assets/images/               # 12 タイトル公式アイコン (game-*.png)
│   └── data/                        # codes.json / quests.json
├── scripts/
│   ├── lib/                         # http-cache.mjs / json-format.mjs / parse-sources.mjs / merge-codes.mjs / merge-quests.mjs
│   ├── sync-all.mjs
│   ├── sync-codes.mjs
│   └── sync-quests.mjs
├── src/
│   ├── components/                  # HomePage / GameTabs / CodeCard / QuestsPage / QuestCard / Sheets…
│   ├── config/                      # games.ts / gameGuides.ts / home.ts / locales.ts / motion.ts
│   ├── data/                        # i18n.ts / rewards.ts / locales/*.ts (7 言語)
│   ├── hooks/                       # useCodes / useQuests / useRedeemed / useCompletedQuests / usePreferences…
│   ├── styles/                      # tokens.css / global.css
│   └── utils/                       # apiStatus.ts / compactData.ts / date.ts / device.ts / geo.ts / liquidGlassStyles.ts / routing.ts / server.ts
├── tests/
│   ├── apple-device.test.ts
│   ├── frontend-utils.test.ts
│   ├── http-cache.test.mjs
│   ├── i18n-geo.test.ts
│   ├── json-format.test.mjs
│   ├── merge-codes.test.mjs
│   ├── merge-quests.test.mjs
│   └── parse-sources.test.mjs
└── README.md                        # メイン README（香港広東語）
```

---

## ローカル開発＆`npm` コマンド

**Node.js 22** を推奨します。

```bash
npm install
npm run dev
```

| コマンド | 実行内容 | 説明 |
| --- | --- | --- |
| `npm run dev` | `vite` | ローカル開発サーバーを起動 |
| `npm run build` | `tsc -b && vite build` | TypeScript 型チェック＆本番ビルド（`dist/`） |
| `npm run lint` | `oxlint` | `oxlint` による静的解析 |
| `npm test` | `vitest run` | 全ユニットテストを実行 |
| `npm run preview` | `vite preview` | `dist/` ビルドをローカル確認 |
| `npm run sync` | `node scripts/sync-all.mjs` | コード・Discord クエスト・公式 App Store アイコンを一括同期 |
| `npm run sync:codes` | `node scripts/sync-codes.mjs` | `public/data/codes.json` のみ同期 |
| `npm run sync:quests` | `node scripts/sync-quests.mjs` | `public/data/quests.json` のみ同期 |
| `npm run sync:icons` | `node scripts/sync-icons.mjs` | Apple App Store Batch Lookup API から 12 作品の公式 256×256 PNG アイコンと `?v=<hash>` を自動取得・更新（未変更時はスキップ、`--force` 対応） |
| `npm run sync:icons:dry` | `node scripts/sync-icons.mjs --dry-run` | 書き込みなしで公式アイコン同期をプレビュー |
| `npm run sync:dry` | `node scripts/sync-all.mjs --dry-run` | 書き込みなしで同期結果をプレビュー |

---

## 手動ルール（最優先）

対応ゲーム ID：`wuwa`, `nikke`, `ba`, `re1999`, `endfield`, `nikki`, `bd2`, `gfl2`, `azpr`, `nte`, `silver-palace`, `ananta`。

### 1. [`data/manual-codes.json`](../data/manual-codes.json)

`addOrOverride` では **`game`** キーを使用します（`forceExpire` は `{ "game", "code" }` または文字列配列に対応）。

```json
{
  "addOrOverride": [
    {
      "game": "wuwa",
      "code": "WUTHERINGGIFT",
      "status": "active",
      "rewards": ["Astrite ×50", "Premium Resonance Potion ×2", "Shell Credit ×10,000"],
      "permanent": true,
      "server": "ALL",
      "note": { "ja": "常設ギフトコード", "en": "Permanent starter gift code" }
    }
  ],
  "forceExpire": [{ "game": "nikke", "code": "OLDCODE123" }]
}
```

### 2. [`data/manual-quests.json`](../data/manual-quests.json)

クエスト側では **`gameId`** キーと **`id`** を使用します。

```json
{
  "addOrOverride": [
    {
      "id": "1234567890123456789",
      "gameId": "wuwa",
      "title": "Example Wuthering Waves Quest",
      "gameTitle": "Wuthering Waves",
      "publisher": "Kuro Games",
      "status": "active",
      "startsAt": "2027-01-01T00:00:00.000Z",
      "expiresAt": "2027-01-15T23:59:59.000Z",
      "discordUrl": "https://discord.com/quests/1234567890123456789",
      "tasks": [{ "type": "PLAY_ON_DESKTOP", "targetSeconds": 900 }],
      "rewards": [{ "kind": "in-game-code", "name": "Wuthering Waves Reward Bundle", "inGameItems": ["Astrite ×60"] }]
    }
  ],
  "forceExpire": [{ "id": "9876543210987654321" }]
}
```

---

## GitHub Actions 自動化

- **データ同期：[`.github/workflows/sync-codes.yml`](../.github/workflows/sync-codes.yml)**：3 時間ごと（UTC `0 */3 * * *`）、`workflow_dispatch`、および `data/manual-*.json` / `scripts/**` の更新時に実行されます。`.cache`（`lumicodehub-http-cache-*`）をキャッシュし、実質変更時のみコミットします。
- **リリース配布：[`.github/workflows/release.yml`](../.github/workflows/release.yml)**：`v*` タグのプッシュまたは手動実行で `LumiCodeHub-${TAG}-dist.zip` をパッケージします。

---

## デプロイ手順（Cloudflare Pages / GitHub Pages）

### Cloudflare Pages（推奨：`/api/geo` 対応）

| 項目 | 設定値 |
| --- | --- |
| リポジトリ | `myai21022/LumiCodeHub` |
| Framework preset | `React (Vite)` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION=22` |
| Edge Geo Function | [`functions/api/geo.js`](../functions/api/geo.js) が自動で `/api/geo` としてデプロイ |

### GitHub Pages（静的ホスティング）

`vite.config.ts` で `base: './'` およびハッシュルーティング（`#/home`, `#/codes/<game>`, `#/quests/<game>`）を採用しているため、`dist/` をそのまま GitHub Pages へデプロイできます。`/api/geo` がない環境では `api.country.is` → `get.geojs.io` → `yue-HK` へ自動フォールバックします。

---

## 免責事項・プライバシーポリシー

- **非公式ファンツール**：LumiCodeHub はコミュニティが運営する非公式オープンソースプロジェクトであり、各ゲームの運営元・開発元および Discord とは**一切関係ありません**。
- **アカウント情報の非収集**：ログイン、パスワード、UID、トークン、Cookie の入力や送信を求めることは**一切ありません**。データはブラウザの `localStorage` のみに保存されます（国コードのみ `sessionStorage` に一時保存）。
- **権利表記**：ゲーム名、公式アイコン、商標、報酬等の権利は各権利者に帰属します。実際の有効性や報酬配布は公式発表およびゲーム内の結果をご確認ください。
