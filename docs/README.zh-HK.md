# LumiCodeHub — 主流二次元手遊兌換碼與 Discord 任務收集站

[繁體中文（香港・廣東話）](../README.md) · [繁體中文（香港・書面語）](README.zh-HK.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![Version](https://img.shields.io/badge/version-v1.0.0-227e82?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Sync](https://img.shields.io/badge/Sync-Every_3h-0ea5e9?style=flat-square&logo=githubactions&logoColor=white)
![Games](https://img.shields.io/badge/Games-12-10b981?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-7-8b5cf6?style=flat-square)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Ready-f38020?style=flat-square&logo=cloudflarepages&logoColor=white)

這是一個參考 Apple 原生應用程式質感、採用青瓷玉青（Celadon Jade Teal `#227e82` / `#57cfd1`）主色調打造的 **React 19 + Vite 8 + TypeScript + Motion** 靜態網站，集中收錄 **12 款主流二次元手遊**的最新兌換碼及 **Discord 任務**獎勵。無須註冊帳戶或安裝瀏覽器擴充功能，內建 **零外部依賴 Node 22 多來源自動同步管線（每 3 小時）**及 **Cloudflare Pages 邊緣地區偵測**，開箱即用。

> [!NOTE]
> **姊妹網站（Sister Site）**：如有遊玩 HoYoverse 旗下作品（《原神》、《崩壞：星穹鐵道》、《絕區零》等），歡迎瀏覽姊妹站 **[HoYoCodeHub](https://hoyocodehub.flareup.cc.cd/#/home)**（[GitHub 儲存庫](https://github.com/myai21022/HoYoCodeHub)）。
> 本文件為繁體中文（香港書面語）版本；如欲查閱廣東話口語或其他語系，請使用上方 7 語系切換列。

---

## 12 款支援遊戲一覽

| 遊戲識別碼 (`id`) | 遊戲名稱 | 主要抽卡資源 | 兌換模式 | 官方兌換／官網入口 | 上游資料來源 |
| --- | --- | --- | --- | --- | --- |
| `wuwa` | **鳴潮**（Wuthering Waves） | 星聲 / Astrite | 遊戲內兌換 (`in-game`) | [wutheringwaves.kurogames.com](https://wutheringwaves.kurogames.com/) | `gacha.gg`、`prydwen.gg`、`Fandom Wiki`、`manual-codes.json`、`Discord Quests` |
| `nikke` | **勝利女神：妮姬**（GODDESS OF VICTORY: NIKKE） | 珠寶 / Gem | 自動複製並開啟網頁貼上 (`web-paste`) | [blablalink.com/cdk](https://www.blablalink.com/cdk) | `gacha.gg`、`prydwen.gg`、`Discord Quests` |
| `ba` | **蔚藍檔案**（Blue Archive） | 青輝石 / Pyroxene | 自動複製並開啟網頁貼上 (`web-paste`) | [mcoupon.nexon.com/bluearchive](https://mcoupon.nexon.com/bluearchive) | `gacha.gg`、`Fandom Wiki`、`Discord Quests` |
| `re1999` | **重返未來：1999**（Reverse: 1999） | 純雨滴 / Clear Drop | 遊戲內兌換 (`in-game`) | [re1999.bluepoch.com](https://re1999.bluepoch.com/) | `gacha.gg`、`Fandom Wiki`、`Discord Quests` |
| `endfield` | **明日方舟：終末地**（Arknights: Endfield） | 嵌晶玉 / Oroberyl | 遊戲內兌換 (`in-game`) | [endfield.gryphline.com](https://endfield.gryphline.com/) | `gacha.gg`、`prydwen.gg`、`Discord Quests` |
| `nikki` | **無限暖暖**（Infinity Nikki） | 鑽石 / Diamond | 自動複製並開啟網頁貼上 (`web-paste`) | [infinitynikki.infoldgames.com/proj/redeem_code.html](https://infinitynikki.infoldgames.com/proj/redeem_code.html) | `gacha.gg`、`Discord Quests` |
| `bd2` | **棕色塵埃2**（Brown Dust 2） | 鑽石 / Dia & 抽獎券 | 自動複製並開啟網頁貼上 (`web-paste`) | [redeem.bd2.pmang.cloud/bd2/index.html](https://redeem.bd2.pmang.cloud/bd2/index.html) | `gacha.gg`、`Discord Quests` |
| `gfl2` | **少女前線2：追放**（Girls' Frontline 2: Exilium） | 坍塌晶條 / Collapse Piece | 自動複製並開啟網頁貼上 (`web-paste`) | [gf2exilium.sunborngame.com/main/code](https://gf2exilium.sunborngame.com/main/code) | `manual-codes.json`、`Discord Quests` |
| `azpr` | **藍色星原：旅謠**（Azur Promilia） | 星晶 / Star Crystal & 星結卡 | 遊戲內兌換 (`in-game`) | [azurpromilia.com](https://azurpromilia.com/) | `gacha.gg`（探測）、`manual-codes.json`、`Discord Quests` |
| `nte` | **異環**（Neverness to Everness） | 環石 / Annulith | 遊戲內兌換 (`in-game`) | [nte.perfectworld.com](https://nte.perfectworld.com/) | `gacha.gg`、`Discord Quests` |
| `silver-palace` | **白銀之城**（Silver Palace） | 反應結晶 / Reactor Crystal & 模擬書籤 | 自動複製並開啟網頁貼上 (`web-paste`) | [silverpalace.elementagames.com/special/gift/](https://silverpalace.elementagames.com/special/gift/) | `gacha.gg`、`manual-codes.json`、`Discord Quests` |
| `ananta` | **無限大**（ANANTA） | 預定 `2027.01.15` 全球上線 | 敬請期待 (`coming-soon`) | [anantagame.com](https://www.anantagame.com/) | `gacha.gg`（探測）、`manual-codes.json`、`Discord Quests` |

> **說明**：採用 `web-paste` 模式的遊戲會於點擊「前往兌換」時自動複製序號並導向對應語系的官方兌換頁（《藍色星原：旅謠》及《無限大》亦會依地區自動導向國際、日本或中國大陸官網）；`in-game` 遊戲則直接顯示遊戲內兌換步驟教學。

---

## 完整功能概覽

### 1. 首頁 Hero **Apple Bento 即時儀表板**
- **動態領取進度環**：開啟首頁即以圓環動畫顯示目前有效兌換碼的領取進度。
- **未領主要抽卡資源 Chips**：即時統計星聲、珠寶、青輝石、純雨滴、嵌晶玉、鑽石、坍塌晶條、星晶、環石及反應結晶等未領資源。
- **最新／即將到期一鍵複製**：於首頁直接列出最新與快到期的兌換碼，無須切換頁面即可一鍵複製。
- **進行中 Discord 任務焦點卡片**：偵測到現正進行中的任務時即時提示，點擊直達 `#/quests`。

### 2. **青瓷玉青視覺系統與雙層圖示動畫**
- **淺色模式**：暖紙色畫布 `#f6f5f0` 自然過渡至 Footer `#e9e6dc`，配以青瓷玉青 `#227e82` 強調色。
- **深色模式**：中性炭灰底色 `#12151a` 過渡至 `#080a0d`，配以亮玉青 `#57cfd1`，長時間閱讀依然舒適。
- **景深邊緣圖示及 12 遊戲無縫 Icon Marquee**：懸停暫停並顯示毛玻璃提示框，完整支援 `prefers-reduced-motion`。

### 3. **Apple 動效系統與 Liquid Glass 適配**
- **彈性 Segmented Control**：流暢切換「有效兌換碼／已失效紀錄」以及 `首頁 / 兌換碼 / 任務` 頂部導航。
- **新碼微光掠過（Specular Shimmer）**：72 小時內新收錄的有效碼附帶斜向微光提示。
- **勾選慶祝微動畫**：標記「已兌換」時觸發手繪勾號、微粒子綻放及刪除線效果。
- **底部靈動島（Dynamic Island）提示條**：跳轉官方兌換頁返回後，可一鍵標記「已兌換」。
- **iOS Sheet 景深彈窗與 Apple 裝置偵測**：自動識別 Apple 平台並套用對應的 Liquid Glass 質感樣式。

### 4. **12 款遊戲 Discord 任務自動追蹤（`#/quests`）**
- 支援 `#/quests` 及指定遊戲篩選 `#/quests/<game>`（例如 `#/quests/wuwa`）。
- 提供獎勵類型篩選（全部／遊戲內兌換碼／Discord Orbs／裝飾收藏品）、搜尋列及隱藏已完成任務選項。
- 自動分組顯示跨平台（Desktop、Mobile、PlayStation、Xbox、Switch）任務需求、時長及個人碼兌換期限。

### 5. **多來源自動同步管線與 HTTP 條件快取**
- 採用零外部 npm 依賴的 Node.js 22 腳本，整合 `gacha.gg`、`prydwen.gg`、`Fandom Wiki` MediaWiki API、雙 Discord Quests 資料源及 `data/manual-*.json` 手動覆寫規則。
- 內建 `.cache/http-cache.json`（ETag / Last-Modified）快取與精簡 JSON 序列化，僅於資料出現實質變動時提交更新。

### 6. **7 語系 i18n 與 IP 地區自動偵測**
- 支援 7 種介面語系：`yue-HK`（預設／香港・澳門）、`zh-HK`（香港書面語）、`zh-TW`（台灣）、`zh-CN`（中國大陸）、`en`（English）、`ja`（日本語）、`ko`（한국어）。
- 自動偵測降級順序：Cloudflare Pages Function `GET /api/geo`（`functions/api/geo.js`）→ `https://api.country.is/` → `https://get.geojs.io/v1/ip/country.json` → 預設 `yue-HK`。
- 國家代碼僅暫存於 `sessionStorage`（`lumicodehub:geo:v1`）；使用者手動切換語系後會保存至 `localStorage` 並停用自動覆蓋。

### 7. **純本機進度追蹤與 JSON 備份**
- 所有個人資料僅儲存於瀏覽器 `localStorage`：
  - `lumicodehub:redeemed:v1`：已兌換兌換碼紀錄
  - `lumicodehub:completed-quests:v1`：已完成 Discord 任務紀錄
  - `lumicodehub:prefs:v1`：語系、自動／手動模式與淺色／深色主題
- 匯出／匯入採用 `BackupPayload`（`app: "LumiCodeHub"`, `version: 1`, `exportedAt`, `redeemed`, `completedQuests`），亦相容舊版純 `RedeemedMap` JSON，並支援「合併」與「覆蓋」兩種模式。

---

## 系統架構與資料同步管線

```mermaid
flowchart LR
  subgraph Sources["上游公開來源與手動規則"]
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

  subgraph Client["用戶端瀏覽器"]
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
│       ├── release.yml              # v* Tag 或手動觸發打包 LumiCodeHub-vX.Y.Z-dist.zip
│       └── sync-codes.yml           # 每 3 小時自動同步兌換碼與 Discord 任務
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
│   │   ├── codes.json               # 同步管線產生的兌換碼資料集
│   │   └── quests.json              # 同步管線產生的 Discord 任務資料集
│   ├── favicon.svg
│   └── icons.svg
├── scripts/
│   ├── lib/
│   │   ├── http-cache.mjs           # ETag / Last-Modified 快取與逾時重試 HTTP 客戶端
│   │   ├── json-format.mjs          # 精簡 JSON 序列化與還原工具
│   │   ├── parse-sources.mjs        # gacha.gg / prydwen.gg / Fandom Wiki 解析器
│   │   ├── merge-codes.mjs          # 兌換碼去重、失效轉換與手動覆寫合併
│   │   └── merge-quests.mjs         # 12 遊戲任務配對、獎勵整理與合併
│   ├── sync-all.mjs                 # 同時執行兌換碼與任務同步 CLI
│   ├── sync-codes.mjs               # 兌換碼同步 CLI（支援 --dry-run）
│   └── sync-quests.mjs              # Discord 任務同步 CLI（支援 --dry-run）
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
│   ├── apple-device.test.ts         # Apple 裝置與 Liquid Glass 偵測測試
│   ├── frontend-utils.test.ts       # 路由、日期、伺服器、獎勵、精簡資料與備份驗證測試
│   ├── http-cache.test.mjs          # HTTP 快取與條件請求測試
│   ├── i18n-geo.test.ts             # 7 語系鍵值一致性與 IP 地區映射測試
│   ├── json-format.test.mjs         # 精簡資料集壓縮／還原測試
│   ├── merge-codes.test.mjs         # 12 遊戲兌換碼合併與手動覆寫測試
│   ├── merge-quests.test.mjs        # 12 遊戲 Discord 任務配對與合併測試
│   └── parse-sources.test.mjs       # 多來源 HTML / JSON / Wikitext 解析測試
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md                        # 主說明文件（香港廣東話）
```

---

## 本地開發與 `npm` 指令一覽

先安裝專案相依套件（建議使用 **Node.js 22**）：

```bash
npm install
npm run dev
```

| 指令 | 實際執行內容 | 用途說明 |
| --- | --- | --- |
| `npm run dev` | `vite` | 啟動本地開發伺服器 |
| `npm run build` | `tsc -b && vite build` | TypeScript 型別檢查與 Vite 正式建置，輸出至 `dist/` |
| `npm run lint` | `oxlint` | 執行程式碼靜態檢查 |
| `npm test` | `vitest run` | 執行全部單元測試 |
| `npm run preview` | `vite preview` | 於本地預覽 `dist/` 建置成品 |
| `npm run sync` | `node scripts/sync-all.mjs` | 同步兌換碼、Discord 任務與官方 App Store 圖示 |
| `npm run sync:codes` | `node scripts/sync-codes.mjs` | 僅同步 `public/data/codes.json` |
| `npm run sync:quests` | `node scripts/sync-quests.mjs` | 僅同步 `public/data/quests.json` |
| `npm run sync:icons` | `node scripts/sync-icons.mjs` | 透過 Apple App Store Batch Lookup API 自動抓取／更新 12 款官方遊戲 PNG 圖示與 `?v=<hash>`（未變動自動跳過；支援 `--force`） |
| `npm run sync:icons:dry` | `node scripts/sync-icons.mjs --dry-run` | 預覽官方圖示同步結果（不寫入檔案） |
| `npm run sync:dry` | `node scripts/sync-all.mjs --dry-run` | 預覽完整同步結果（不寫入檔案） |

---

## 手動新增與覆寫規則指南

手動規則具備**最高優先權**。修改以下檔案並推送至 `main` 後，GitHub Actions 將自動重新合併並更新 `public/data/`。

支援的 12 個遊戲識別碼：`wuwa`、`nikke`、`ba`、`re1999`、`endfield`、`nikki`、`bd2`、`gfl2`、`azpr`、`nte`、`silver-palace`、`ananta`。

### 1. [`data/manual-codes.json`](../data/manual-codes.json)

欄位名稱為 **`"game"`**；`forceExpire` 支援 `{ "game": "...", "code": "..." }` 物件或純字串序號。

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
        "zhHK": "長期有效禮包碼",
        "en": "Permanent starter gift code"
      }
    }
  ],
  "forceExpire": [
    { "game": "nikke", "code": "OLDCODE123" }
  ]
}
```

### 2. [`data/manual-quests.json`](../data/manual-quests.json)

任務規則的遊戲欄位為 **`"gameId"`**，任務編號為 **`"id"`**；`forceExpire` 支援 `{ "id": "..." }` 或純字串 ID。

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

- **資料同步：[`.github/workflows/sync-codes.yml`](../.github/workflows/sync-codes.yml)**：每 3 小時（UTC `0 */3 * * *`）定時同步，亦於推送修改 `data/manual-*.json` 或 `scripts/**` 時即時觸發；快取 `.cache`（索引鍵 `lumicodehub-http-cache-*`），僅於出現實質變動時提交。
- **自動發佈：[`.github/workflows/release.yml`](../.github/workflows/release.yml)**：推送 `v*` Git Tag 或透過 `workflow_dispatch` 觸發，建置並封裝 `LumiCodeHub-${TAG}-dist.zip`。

---

## 部署指南（Cloudflare Pages / GitHub Pages）

### Cloudflare Pages（推薦，支援 `/api/geo`）

1. 登入 Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**，選擇 **`myai21022/LumiCodeHub`**。
2. 設定建置參數：
   - **Framework preset**：`React (Vite)`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Environment variables**：新增 `NODE_VERSION` = `22`
3. 點擊 **Save and Deploy** 即可完成部署；Cloudflare Pages 會自動識別並部署 `functions/api/geo.js` 為 `/api/geo`。

### GitHub Pages（純靜態部署）

由於 `vite.config.ts` 設定了 `base: './'` 與 Hash 路由（`#/home`、`#/codes/<game>`、`#/quests/<game>`），亦可直接將 `dist/` 部署至 GitHub Pages。在未提供 `/api/geo` 的平台，前端會自動依序降級查詢 `api.country.is` → `get.geojs.io` → 預設 `yue-HK`。

---

## 免責聲明與私隱承諾

- **非官方玩家專案**：LumiCodeHub 為社群維護的非官方開源工具，與各遊戲開發商、發行商及 Discord **並無任何從屬或合作關係**。
- **零私隱資料收集**：本站**絕不會**要求使用者登入、輸入或上載任何帳戶、密碼、UID、Token 或 Cookie。
- **僅限本機儲存**：所有「已兌換」與「已完成任務」紀錄只儲存於瀏覽器 `localStorage`；IP 地區偵測結果僅暫存於 `sessionStorage`。
- **權利保留**：所有遊戲名稱、官方圖示、商標、兌換碼及任務獎勵權利均歸各自官方所有，實際發放內容以官方公告與遊戲內為準。
