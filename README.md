# LumiCodeHub — 主流二遊兌換碼同 Discord 任務收集站

[繁體中文（香港・廣東話）](README.md) · [繁體中文（香港・書面語）](docs/README.zh-HK.md) · [繁體中文（台灣）](docs/README.zh-TW.md) · [简体中文](docs/README.zh-CN.md) · [English](docs/README.en.md) · [日本語](docs/README.ja.md) · [한국어](docs/README.ko.md)

![Version](https://img.shields.io/badge/version-v1.0.0-227e82?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Sync](https://img.shields.io/badge/Sync-Every_3h-0ea5e9?style=flat-square&logo=githubactions&logoColor=white)
![Games](https://img.shields.io/badge/Games-12-10b981?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-7-8b5cf6?style=flat-square)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Ready-f38020?style=flat-square&logo=cloudflarepages&logoColor=white)

一個參考 Apple 原生 App 質感、以青瓷玉青（Celadon Jade Teal `#227e82` / `#57cfd1`）為主調打造嘅 **React 19 + Vite 8 + TypeScript + Motion** 靜態網站，幫你一站式追齊 **12 款主流二次元手遊**嘅最新兌換碼同 **Discord 任務**獎勵！唔使開帳戶、唔使裝任何插件，內建 **零依賴 Node 22 多來源自動同步管線（每 3 小時）**同 **Cloudflare Pages 邊緣地區偵測**，一開即用，搵碼、複製、打剔樣樣都咁順手。

> [!NOTE]
> **姊妹網站（Sister Site）**：玩埋 HoYoverse 旗下遊戲（原神、星鐵、絕區零等）？即刻去隔離姊妹站 **[HoYoCodeHub](https://hoyocodehub.flareup.cc.cd/#/home)**（[GitHub Repository](https://github.com/myai21022/HoYoCodeHub)）一次過拎齊！
> 呢份係主說明文件（香港廣東話口語版）。想睇書面語或者其他語言，直接撳頂部條 7 語系切換列就得！

---

## 12 款支援遊戲一覽

| 遊戲識別碼 (`id`) | 遊戲名稱 | 主要抽卡資源 | 兌換模式 | 官方兌換／官網入口 | 上游資料來源 |
| --- | --- | --- | --- | --- | --- |
| `wuwa` | **鳴潮**（Wuthering Waves） | 星聲 / Astrite | 遊戲內兌換 (`in-game`) | [wutheringwaves.kurogames.com](https://wutheringwaves.kurogames.com/) | `gacha.gg`、`prydwen.gg`、`Fandom Wiki`、`manual-codes.json`、`Discord Quests` |
| `nikke` | **勝利女神：妮姬**（GODDESS OF VICTORY: NIKKE） | 珠寶 / Gem | 自動複製並開網頁貼上 (`web-paste`) | [blablalink.com/cdk](https://www.blablalink.com/cdk) | `gacha.gg`、`prydwen.gg`、`Discord Quests` |
| `ba` | **蔚藍檔案**（Blue Archive） | 青輝石 / Pyroxene | 自動複製並開網頁貼上 (`web-paste`) | [mcoupon.nexon.com/bluearchive](https://mcoupon.nexon.com/bluearchive) | `gacha.gg`、`Fandom Wiki`、`Discord Quests` |
| `re1999` | **重返未來：1999**（Reverse: 1999） | 純雨滴 / Clear Drop | 遊戲內兌換 (`in-game`) | [re1999.bluepoch.com](https://re1999.bluepoch.com/) | `gacha.gg`、`Fandom Wiki`、`Discord Quests` |
| `endfield` | **明日方舟：終末地**（Arknights: Endfield） | 嵌晶玉 / Oroberyl | 遊戲內兌換 (`in-game`) | [endfield.gryphline.com](https://endfield.gryphline.com/) | `gacha.gg`、`prydwen.gg`、`Discord Quests` |
| `nikki` | **無限暖暖**（Infinity Nikki） | 鑽石 / Diamond | 自動複製並開網頁貼上 (`web-paste`) | [infinitynikki.infoldgames.com/proj/redeem_code.html](https://infinitynikki.infoldgames.com/proj/redeem_code.html) | `gacha.gg`、`Discord Quests` |
| `bd2` | **棕色塵埃2**（Brown Dust 2） | 鑽石 / Dia & 抽獎券 | 自動複製並開網頁貼上 (`web-paste`) | [redeem.bd2.pmang.cloud/bd2/index.html](https://redeem.bd2.pmang.cloud/bd2/index.html) | `gacha.gg`、`Discord Quests` |
| `gfl2` | **少女前線2：追放**（Girls' Frontline 2: Exilium） | 坍塌晶條 / Collapse Piece | 自動複製並開網頁貼上 (`web-paste`) | [gf2exilium.sunborngame.com/main/code](https://gf2exilium.sunborngame.com/main/code) | `manual-codes.json`、`Discord Quests` |
| `azpr` | **藍色星原：旅謠**（Azur Promilia） | 星晶 / Star Crystal & 星結卡 | 遊戲內兌換 (`in-game`) | [azurpromilia.com](https://azurpromilia.com/) | `gacha.gg`（探測）、`manual-codes.json`、`Discord Quests` |
| `nte` | **異環**（Neverness to Everness） | 環石 / Annulith | 遊戲內兌換 (`in-game`) | [nte.perfectworld.com](https://nte.perfectworld.com/) | `gacha.gg`、`Discord Quests` |
| `silver-palace` | **白銀之城**（Silver Palace） | 反應結晶 / Reactor Crystal & 模擬書籤 | 自動複製並開網頁貼上 (`web-paste`) | [silverpalace.elementagames.com/special/gift/](https://silverpalace.elementagames.com/special/gift/) | `gacha.gg`、`manual-codes.json`、`Discord Quests` |
| `ananta` | **無限大**（ANANTA） | 預定 `2027.01.15` 全球上線 | 敬請期待 (`coming-soon`) | [anantagame.com](https://www.anantagame.com/) | `gacha.gg`（探測）、`manual-codes.json`、`Discord Quests` |

> **小貼士**：標註 `web-paste` 嘅遊戲會喺你撳「前往兌換」嗰陣自動複製序號並彈去對應語言嘅官方禮包頁（例如《藍色星原：旅謠》按地區自動轉去全球、日本或國服官網；《無限大》會喺全球／JP／CN 官網之間切換）；標註 `in-game` 嘅遊戲就直接開步驟教學彈窗，照住遊戲入面嘅路徑入碼就搞掂。

---

## 完整功能一覽

### 1. 首頁 Hero **Apple Bento 即時儀表板**
- **動態領取進度環**：一打開首頁即刻見到你領咗幾多組有效兌換碼，搭配流暢圓環動畫。
- **未領主要抽卡資源 Chips**：自動統計星聲、珠寶、青輝石、純雨滴、嵌晶玉、鑽石、坍塌晶條、星晶、環石、反應結晶等未領資源總量。
- **最新／就快到期一鍵複製**：最趕時間同最新收錄嘅碼直接擺喺首頁 Bento 面板，唔使跳頁都可以一鍵複製。
- **進行中 Discord 任務焦點卡片**：偵測到 12 款遊戲有新任務會即刻亮起，撳一下直達 `#/quests`。

### 2. **青瓷玉青設計語言同雙層遊戲圖示動畫**
- **淺色模式**：暖紙色背景 `#f6f5f0` 順滑過渡去 Footer `#e9e6dc`，配青瓷玉青 `#227e82` 強調色，成版冇生硬線條。
- **深色模式**：中性炭灰 `#12151a` 過渡去 `#080a0d`，配亮玉青 `#57cfd1`，睇得耐都唔攰。
- **景深邊緣圖示 + 無縫 12 遊戲 Icon Marquee**：滑鼠移上去自動暫停兼彈出毛玻璃提示框，完全尊重 `prefers-reduced-motion` 設定。

### 3. **Apple 動效系統同 Liquid Glass 適配**
- **彈性 Segmented Control**：流暢切換「有效兌換碼／已失效紀錄」同頂部 `首頁 / 兌換碼 / 任務` 導航。
- **新碼微光掠過（Specular Shimmer）**：72 小時內新搵到嘅有效碼會有斜向反光提示。
- **打剔慶祝微動畫**：打剔「已兌換」有手繪勾號、微粒子綻放同刪除線劃過效果。
- **底部靈動島（Dynamic Island）提示條**：跳完去官方網站換完碼返嚟，撳一下就標記「已兌換」。
- **iOS Sheet 景深彈窗 & Apple 裝置 Liquid Glass 偵測**：支援自動辨識 iOS / iPadOS / macOS Safari / PWA 環境並套用對應毛玻璃質感。

### 4. **12 款遊戲 Discord 任務自動追蹤（`#/quests`）**
- 支援獨立路由 `#/quests` 同指定遊戲篩選 `#/quests/<game>`（例如 `#/quests/wuwa`）。
- 支援獎勵類型篩選（全部／遊戲內兌換碼／Discord Orbs／裝飾收藏品）、關鍵字搜尋同隱藏已完成任務。
- 自動整理各平台（Desktop、Mobile、PlayStation、Xbox、Switch）任務需求同時長，並標示個人專屬兌換說明與期限。

### 5. **多來源自動同步管線 + HTTP 快取**
- 零外部 npm 依賴嘅 Node.js 22 腳本，統一整合 `gacha.gg`、`prydwen.gg`、`Fandom Wiki` MediaWiki API、兩條 Discord Quests Feed 同本地 `data/manual-*.json` 手動規則。
- 內建 `.cache/http-cache.json` 條件式請求快取（ETag / Last-Modified），配合精簡 JSON 格式（compact dataset）同實質變更偵測，零垃圾 Commit。

### 6. **7 語系 i18n 同 IP 地區自動偵測**
- 內建 7 種語系：`yue-HK`（預設／香港・澳門）、`zh-HK`（香港書面語）、`zh-TW`（台灣）、`zh-CN`（中國大陸）、`en`（國際英文）、`ja`（日本）、`ko`（韓國）。
- 自動偵測降級順序：
  1. Cloudflare Pages Edge Function `GET /api/geo`（`functions/api/geo.js`，讀取 `request.cf.country` / `CF-IPCountry`）
  2. `https://api.country.is/`
  3. `https://get.geojs.io/v1/ip/country.json`
  4. 全部唔通就安全預設返 `yue-HK`
- 國家代碼只暫存喺 `sessionStorage`（`lumicodehub:geo:v1`）；使用者手動揀語系後會記落 `localStorage` 並停止自動覆蓋。

### 7. **純本機進度追蹤同 JSON 備份**
- 所有狀態都淨係留喺你自己瀏覽器嘅 `localStorage`：
  - `lumicodehub:redeemed:v1`：已兌換碼紀錄
  - `lumicodehub:completed-quests:v1`：已完成 Discord 任務紀錄
  - `lumicodehub:prefs:v1`：語系、自動／手動模式同淺深色主題
- 匯出／匯入採用 `BackupPayload`（`app: "LumiCodeHub"`, `version: 1`, `exportedAt`, `redeemed`, `completedQuests`），同時向下相容純 `RedeemedMap` JSON，支援「合併」或「覆蓋」兩種匯入模式。

---

## 系統架構同資料同步管線

```mermaid
flowchart LR
  subgraph Sources["上游公開來源同手動規則"]
    GG["gacha.gg (codes HTML)"]
    PW["prydwen.gg (page-data JSON / HTML)"]
    FW["Fandom Wiki (MediaWiki api.php)"]
    DQ["api.discordquest.com"]
    AA["aamiaa/discord-api-diff"]
    MC["data/manual-codes.json"]
    MQ["data/manual-quests.json"]
  end

  subgraph CI["GitHub Actions (每 3 小時 / UTC 0 */3 * * *)"]
    CACHE[".cache/http-cache.json (ETag / Last-Modified)"]
    SA["scripts/sync-all.mjs"]
    SC["scripts/sync-codes.mjs"]
    SQ["scripts/sync-quests.mjs"]
  end

  subgraph Data["精簡靜態資料集"]
    DC["public/data/codes.json"]
    DQJ["public/data/quests.json"]
  end

  subgraph Deploy["Cloudflare Pages / 靜態託管"]
    SPA["React 19 SPA (dist/)"]
    GEO["Edge Function: functions/api/geo.js (/api/geo)"]
  end

  subgraph Client["瀏覽器本機"]
    UI["LumiCodeHub 介面"]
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

## 專案目錄結構

```text
LumiCodeHub/
├── .github/
│   └── workflows/
│       ├── release.yml              # v* Tag 或手動打包發行 LumiCodeHub-vX.Y.Z-dist.zip
│       └── sync-codes.yml           # 每 3 小時自動同步兌換碼同 Discord 任務
├── data/
│   ├── manual-codes.json            # 手動補充／覆寫／強制失效兌換碼規則（最高優先權）
│   └── manual-quests.json           # 手動補充／覆寫／強制結束 Discord 任務規則（最高優先權）
├── docs/
│   ├── README.zh-HK.md              # 繁體中文（香港・書面語）
│   ├── README.zh-TW.md              # 繁體中文（台灣）
│   ├── README.zh-CN.md              # 简体中文
│   ├── README.en.md                 # English
│   ├── README.ja.md                 # 日本語
│   └── README.ko.md                 # 한국어
├── functions/
│   └── api/
│       └── geo.js                   # Cloudflare Pages Function（/api/geo）
├── public/
│   ├── assets/images/               # 12 款遊戲官方圖示 (game-*.png)
│   ├── data/
│   │   ├── codes.json               # 同步管線輸出嘅兌換碼資料集
│   │   └── quests.json              # 同步管線輸出嘅 Discord 任務資料集
│   ├── favicon.svg
│   └── icons.svg
├── scripts/
│   ├── lib/
│   │   ├── http-cache.mjs           # ETag / Last-Modified 快取同逾時重試 HTTP client
│   │   ├── json-format.mjs          # 精簡 JSON 序列化同還原工具
│   │   ├── parse-sources.mjs        # gacha.gg / prydwen.gg / Fandom Wiki 解析器
│   │   ├── merge-codes.mjs          # 兌換碼去重、失效轉換同手動覆寫合併
│   │   └── merge-quests.mjs         # 12 遊戲任務配對、獎勵整理同合併
│   ├── sync-all.mjs                 # 一次過同步兌換碼同 Discord 任務 CLI
│   ├── sync-codes.mjs               # 同步兌換碼 CLI（支援 --dry-run）
│   └── sync-quests.mjs              # 同步 Discord 任務 CLI（支援 --dry-run）
├── src/
│   ├── components/                  # HomePage、GameTabs、CodeCard、QuestsPage、QuestCard、Sheets…
│   ├── config/                      # games.ts、gameGuides.ts、home.ts、locales.ts、motion.ts
│   ├── data/                        # i18n.ts、rewards.ts、locales/*.ts (7 語系)
│   ├── hooks/                       # useCodes、useQuests、useRedeemed、useCompletedQuests、usePreferences…
│   ├── styles/                      # tokens.css、global.css
│   ├── utils/                       # apiStatus.ts、compactData.ts、date.ts、device.ts、geo.ts、liquidGlassStyles.ts、routing.ts、server.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── types.ts
├── tests/
│   ├── apple-device.test.ts         # Apple 裝置同 Liquid Glass 偵測測試
│   ├── frontend-utils.test.ts       # 路由、日期、伺服器、獎勵、精簡資料同備份驗證測試
│   ├── http-cache.test.mjs          # HTTP 快取同條件請求測試
│   ├── i18n-geo.test.ts             # 7 語系鍵值一致性同 IP 地區映射測試
│   ├── json-format.test.mjs         # 精簡資料集壓縮／還原測試
│   ├── merge-codes.test.mjs         # 12 遊戲兌換碼合併同手動覆寫測試
│   ├── merge-quests.test.mjs        # 12 遊戲 Discord 任務配對同合併測試
│   └── parse-sources.test.mjs       # 多來源 HTML / JSON / Wikitext 解析測試
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md                        # 主說明文件（香港廣東話）
```

---

## 本機開發同 `npm` 指令一覽

先安裝依賴（建議用 **Node.js 22**）：

```bash
npm install
npm run dev
```

| 指令 | 實際執行 | 用途說明 |
| --- | --- | --- |
| `npm run dev` | `vite` | 啟動本機開發伺服器 |
| `npm run build` | `tsc -b && vite build` | TypeScript 型別檢查加 Vite 正式打包輸出至 `dist/` |
| `npm run lint` | `oxlint` | 執行程式碼靜態檢查 |
| `npm test` | `vitest run` | 執行全部單元測試（解析、合併、路由、i18n、地區、Apple 裝置） |
| `npm run preview` | `vite preview` | 本機預覽 `dist/` 打包結果 |
| `npm run sync` | `node scripts/sync-all.mjs` | 一次過同步兌換碼、Discord 任務同官方 App Store 圖示 |
| `npm run sync:codes` | `node scripts/sync-codes.mjs` | 淨係同步 `public/data/codes.json` |
| `npm run sync:quests` | `node scripts/sync-quests.mjs` | 淨係同步 `public/data/quests.json` |
| `npm run sync:icons` | `node scripts/sync-icons.mjs` | 透過 Apple App Store Batch Lookup API 自動抓取／更新 12 款官方遊戲 PNG 圖示同 `?v=<hash>`（未變動自動跳過；支援 `--force`） |
| `npm run sync:icons:dry` | `node scripts/sync-icons.mjs --dry-run` | 預覽圖示同步結果，唔會寫入檔案 |
| `npm run sync:dry` | `node scripts/sync-all.mjs --dry-run` | 預覽完整同步結果，唔會寫入檔案 |

---

## 手動新增或覆寫規則指南

手動規則擁有**最高優先權**。修改以下 JSON 檔再 Push 上 `main`，GitHub Actions 就會自動重新合併並更新 `public/data/`。

支援嘅 12 個遊戲 ID：`wuwa`、`nikke`、`ba`、`re1999`、`endfield`、`nikki`、`bd2`、`gfl2`、`azpr`、`nte`、`silver-palace`、`ananta`。

### 1. [`data/manual-codes.json`](data/manual-codes.json)

欄位名係 **`"game"`**；`forceExpire` 支援 `{ "game": "...", "code": "..." }` 或者純字串序號。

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
      "note": {
        "yueHK": "長期有效禮包碼",
        "zhHK": "長期有效禮包碼",
        "zhTW": "長期有效禮包碼",
        "zhCN": "长期有效礼包码",
        "en": "Permanent starter gift code",
        "ja": "常設ギフトコード",
        "ko": "상시 기프트 코드"
      }
    }
  ],
  "forceExpire": [
    { "game": "nikke", "code": "OLDCODE123" }
  ]
}
```

### 2. [`data/manual-quests.json`](data/manual-quests.json)

注意任務規則嘅遊戲欄位係 **`"gameId"`**，任務 ID 係 **`"id"`**；`forceExpire` 支援 `{ "id": "..." }` 或者純字串任務 ID。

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
      "rewards": [
        {
          "kind": "in-game-code",
          "name": "Wuthering Waves Reward Bundle",
          "inGameItems": ["Astrite ×60", "Shell Credit ×20,000"]
        }
      ]
    }
  ],
  "forceExpire": [
    { "id": "9876543210987654321" }
  ]
}
```

---

## GitHub Actions 自動化

- **資料同步：[`.github/workflows/sync-codes.yml`](.github/workflows/sync-codes.yml)**：每 3 小時（UTC `0 */3 * * *`）自動行同步，亦會喺 Push 修改 `data/manual-*.json` 或 `scripts/**` 時即時觸發；使用 `lumicodehub-http-cache-*` 快取 `.cache`，只有實質變更先會 Commit。
- **自動發行：[`.github/workflows/release.yml`](.github/workflows/release.yml)**：Push `v*` Tag 或手動觸發 `workflow_dispatch`，自動建置並打包 `LumiCodeHub-${TAG}-dist.zip`。

---

## 部署指南（Cloudflare Pages / GitHub Pages）

### Cloudflare Pages（推薦，支援 `/api/geo`）

1. 登入 Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**，選擇 **`myai21022/LumiCodeHub`**。
2. 填入建置設定：
   - **Framework preset**：`React (Vite)`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Environment variables**：新增 `NODE_VERSION` = `22`
3. 撳 **Save and Deploy**！Cloudflare Pages 會自動部署 `functions/api/geo.js` 做 `/api/geo` Edge Function。

### GitHub Pages（純靜態備選）

由於 `vite.config.ts` 設定咗 `base: './'` 同 Hash 路由（`#/home`、`#/codes/<game>`、`#/quests/<game>`），亦可以直接部署 `dist/` 去 GitHub Pages（喺 Repo **Settings → Pages** 揀 GitHub Actions 部署 `dist/` 即可）。喺冇 `/api/geo` 嘅平台，前端會自動降級用 `api.country.is` → `get.geojs.io` → `yue-HK`。

---

## 免責聲明同私隱承諾

- **非官方玩家工具**：LumiCodeHub 係由玩家整理嘅非官方開源專案，同上述各遊戲發行商、開發商及 Discord **完全無關**。
- **零私隱收集**：本站**絕對唔會**叫你登入、輸入或者上載任何遊戲帳戶、密碼、UID、Token 或 Cookie。
- **純本機儲存**：所有「已兌換」同「已完成任務」紀錄只會存喺你自己裝置嘅瀏覽器 `localStorage`；IP 地區偵測結果只喺 `sessionStorage` 暫存兩位數國家代碼。
- **版權聲明**：所有遊戲名稱、官方圖示、商標、兌換碼及任務獎勵權利均歸各自官方所有，實際發放結果以官方公告同遊戲內為準。
