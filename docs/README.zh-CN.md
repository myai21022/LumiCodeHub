# LumiCodeHub — 主流二游兑换码与 Discord 任务收集站

[繁體中文（香港・廣東話）](../README.md) · [繁體中文（香港・書面語）](README.zh-HK.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![Version](https://img.shields.io/badge/version-v1.0.0-227e82?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Sync](https://img.shields.io/badge/Sync-Every_3h-0ea5e9?style=flat-square&logo=githubactions&logoColor=white)
![Games](https://img.shields.io/badge/Games-12-10b981?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-7-8b5cf6?style=flat-square)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Ready-f38020?style=flat-square&logo=cloudflarepages&logoColor=white)

这是一个参考 Apple 原生应用质感、以青瓷玉青（Celadon Jade Teal `#227e82` / `#57cfd1`）为主色调打造的 **React 19 + Vite 8 + TypeScript + Motion** 静态网站，集中收录 **12 款主流二次元手游**的最新兑换码与 **Discord 任务**奖励。无需注册账号或安装浏览器插件，内置 **零外部依赖 Node 22 多来源自动同步管线（每 3 小时）**与 **Cloudflare Pages 边缘地区检测**，开箱即用。

> [!NOTE]
> **姊妹网站（Sister Site）**：如果你也在游玩 HoYoverse 旗下作品（《原神》、《崩坏：星穹铁道》、《绝区零》等），欢迎访问姊妹站 **[HoYoCodeHub](https://hoyocodehub.flareup.cc.cd/#/home)**（[GitHub 仓库](https://github.com/myai21022/HoYoCodeHub)）。
> 本文档为简体中文版本。如需查阅粤语口语、香港书面语、台湾繁体或其他语言，请点击上方 7 语系切换栏。

---

## 12 款支持游戏一览

| 游戏标识 (`id`) | 游戏名称 | 主要抽卡资源 | 兑换模式 | 官方兑换／官网入口 | 上游数据来源 |
| --- | --- | --- | --- | --- | --- |
| `wuwa` | **鸣潮**（Wuthering Waves） | 星声 / Astrite | 游戏内兑换 (`in-game`) | [wutheringwaves.kurogames.com](https://wutheringwaves.kurogames.com/) | `gacha.gg`、`prydwen.gg`、`Fandom Wiki`、`manual-codes.json`、`Discord Quests` |
| `nikke` | **胜利女神：妮姬**（GODDESS OF VICTORY: NIKKE） | 珠宝 / Gem | 自动复制并打开网页粘贴 (`web-paste`) | [blablalink.com/cdk](https://www.blablalink.com/cdk) | `gacha.gg`、`prydwen.gg`、`Discord Quests` |
| `ba` | **蔚蓝档案**（Blue Archive） | 青辉石 / Pyroxene | 自动复制并打开网页粘贴 (`web-paste`) | [mcoupon.nexon.com/bluearchive](https://mcoupon.nexon.com/bluearchive) | `gacha.gg`、`Fandom Wiki`、`Discord Quests` |
| `re1999` | **重返未来：1999**（Reverse: 1999） | 纯雨滴 / Clear Drop | 游戏内兑换 (`in-game`) | [re1999.bluepoch.com](https://re1999.bluepoch.com/) | `gacha.gg`、`Fandom Wiki`、`Discord Quests` |
| `endfield` | **明日方舟：终末地**（Arknights: Endfield） | 嵌晶玉 / Oroberyl | 游戏内兑换 (`in-game`) | [endfield.gryphline.com](https://endfield.gryphline.com/) | `gacha.gg`、`prydwen.gg`、`Discord Quests` |
| `nikki` | **无限暖暖**（Infinity Nikki） | 钻石 / Diamond | 自动复制并打开网页粘贴 (`web-paste`) | [infinitynikki.infoldgames.com/proj/redeem_code.html](https://infinitynikki.infoldgames.com/proj/redeem_code.html) | `gacha.gg`、`Discord Quests` |
| `bd2` | **棕色尘埃2**（Brown Dust 2） | 钻石 / Dia & 抽奖券 | 自动复制并打开网页粘贴 (`web-paste`) | [redeem.bd2.pmang.cloud/bd2/index.html](https://redeem.bd2.pmang.cloud/bd2/index.html) | `gacha.gg`、`Discord Quests` |
| `gfl2` | **少女前线2：追放**（Girls' Frontline 2: Exilium） | 坍塌晶条 / Collapse Piece | 自动复制并打开网页粘贴 (`web-paste`) | [gf2exilium.sunborngame.com/main/code](https://gf2exilium.sunborngame.com/main/code) | `manual-codes.json`、`Discord Quests` |
| `azpr` | **蓝色星原：旅谣**（Azur Promilia） | 星晶 / Star Crystal & 星结卡 | 游戏内兑换 (`in-game`) | [azurpromilia.com](https://azurpromilia.com/) | `gacha.gg`（探测）、`manual-codes.json`、`Discord Quests` |
| `nte` | **异环**（Neverness to Everness） | 环石 / Annulith | 游戏内兑换 (`in-game`) | [nte.perfectworld.com](https://nte.perfectworld.com/) | `gacha.gg`、`Discord Quests` |
| `silver-palace` | **白银之城**（Silver Palace） | 反应结晶 / Reactor Crystal & 模拟书签 | 自动复制并打开网页粘贴 (`web-paste`) | [silverpalace.elementagames.com/special/gift/](https://silverpalace.elementagames.com/special/gift/) | `gacha.gg`、`manual-codes.json`、`Discord Quests` |
| `ananta` | **无限大**（ANANTA） | 预定 `2027.01.15` 全球上线 | 敬请期待 (`coming-soon`) | [anantagame.com](https://www.anantagame.com/) | `gacha.gg`（探测）、`manual-codes.json`、`Discord Quests` |

> **说明**：采用 `web-paste` 模式的游戏会在点击“前往兑换”时自动复制兑换码并跳转至对应语言官方兑换页（《蓝色星原：旅谣》和《无限大》会依地区自动切换国际、日本或中国大陆官网）；`in-game` 游戏则直接展示游戏内兑换步骤指引。

---

## 完整功能概览

### 1. 首页 Hero **Apple Bento 实时仪表盘**
- **动态进度环**：打开首页即可通过圆环动画直观查看当前有效兑换码的领取进度。
- **未领主要抽卡资源 Chips**：实时汇总星声、珠宝、青辉石、纯雨滴、嵌晶玉、钻石、坍塌晶条、星晶、环石、反应结晶等未领取奖励总量。
- **最新／即将到期一键复制**：直接在首页展示最新和即将过期的兑换码，无需进入列表页也能一键复制。
- **进行中 Discord 任务焦点卡片**：检测到进行中的任务时实时提示，点击直达 `#/quests`。

### 2. **青瓷玉青视觉系统与双层图标动画**
- **浅色模式**：暖纸色背景 `#f6f5f0` 顺滑过渡至 Footer `#e9e6dc`，搭配青瓷玉青 `#227e82` 强调色。
- **深色模式**：中性炭灰底色 `#12151a` 过渡至 `#080a0d`，搭配亮玉青 `#57cfd1`，长时间浏览依然舒适。
- **景深边缘图标与 12 游戏无缝 Icon Marquee**：悬停自动暂停并弹出毛玻璃提示框，完整支持 `prefers-reduced-motion`。

### 3. **Apple 动效系统与 Liquid Glass 适配**
- **弹性 Segmented Control**：流畅切换“有效兑换码／已失效归档”及顶部 `首页 / 兑换码 / 任务` 导航。
- **新码微光掠过（Specular Shimmer）**：72 小时内新收录的有效兑换码自带斜向微光提示。
- **打勾庆祝微动画**：勾选“已兑换”时触发手绘对勾、微粒子绽放与删除线划过动画。
- **底部灵动岛（Dynamic Island）提示条**：从官网兑换页返回后，一键标记“已兑换”。
- **iOS Sheet 景深弹窗与 Apple 设备检测**：自动识别 Apple 平台并适配对应的 Liquid Glass 毛玻璃质感。

### 4. **12 款游戏 Discord 任务自动追踪（`#/quests`）**
- 支持独立路由 `#/quests` 与游戏筛选 `#/quests/<game>`（例如 `#/quests/wuwa`）。
- 支持按奖励类型筛选（全部／游戏内兑换码／Discord Orbs／装饰收藏品）、关键词搜索及隐藏已完成任务。
- 自动分组展示各平台（Desktop、Mobile、PlayStation、Xbox、Switch）任务要求、时长与个人码兑换期限。

### 5. **多来源自动同步管线与 HTTP 条件缓存**
- 零外部 npm 依赖的 Node.js 22 脚本，整合 `gacha.gg`、`prydwen.gg`、`Fandom Wiki` MediaWiki API、两条 Discord Quests 数据源与 `data/manual-*.json` 手动规则。
- 内置 `.cache/http-cache.json`（ETag / Last-Modified）条件缓存与精简 JSON 格式，仅在数据存在实质变更时才提交更新。

### 6. **7 语系 i18n 与 IP 地区自动检测**
- 内置 7 种语言：`yue-HK`（默认／香港・澳门）、`zh-HK`（香港书面语）、`zh-TW`（台湾）、`zh-CN`（中国大陆）、`en`（English）、`ja`（日本語）、`ko`（한국어）。
- 自动检测降级顺序：Cloudflare Pages Function `GET /api/geo`（`functions/api/geo.js`）→ `https://api.country.is/` → `https://get.geojs.io/v1/ip/country.json` → 默认 `yue-HK`。
- 国家代码仅暂存于 `sessionStorage`（`lumicodehub:geo:v1`）；用户手动切换语言后会保存至 `localStorage` 并停止自动覆盖。

### 7. **纯本地进度追踪与 JSON 备份**
- 所有记录仅保存在本地浏览器 `localStorage`：
  - `lumicodehub:redeemed:v1`：已兑换码记录
  - `lumicodehub:completed-quests:v1`：已完成 Discord 任务记录
  - `lumicodehub:prefs:v1`：语言、自动／手动模式与浅深色主题
- 导出／导入使用 `BackupPayload`（`app: "LumiCodeHub"`, `version: 1`, `exportedAt`, `redeemed`, `completedQuests`），兼容旧版纯 `RedeemedMap` JSON，并支持“合并”和“覆盖”两种模式。

---

## 系统架构与数据同步管线

```mermaid
flowchart LR
  subgraph Sources["上游公开来源与手动规则"]
    GG["gacha.gg (codes HTML)"]
    PW["prydwen.gg (page-data JSON / HTML)"]
    FW["Fandom Wiki (MediaWiki api.php)"]
    DQ["api.discordquest.com"]
    AA["aamiaa/discord-api-diff"]
    MC["data/manual-codes.json"]
    MQ["data/manual-quests.json"]
  end

  subgraph CI["GitHub Actions (每 3 小时 / UTC 0 */3 * * *)"]
    CACHE[".cache/http-cache.json (ETag / Last-Modified)"]
    SA["scripts/sync-all.mjs"]
    SC["scripts/sync-codes.mjs"]
    SQ["scripts/sync-quests.mjs"]
  end

  subgraph Data["精简静态数据集"]
    DC["public/data/codes.json"]
    DQJ["public/data/quests.json"]
  end

  subgraph Deploy["Cloudflare Pages / 静态托管"]
    SPA["React 19 SPA (dist/)"]
    GEO["Edge Function: functions/api/geo.js (/api/geo)"]
  end

  subgraph Client["客户端浏览器"]
    UI["LumiCodeHub 界面"]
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

## 项目目录结构

```text
LumiCodeHub/
├── .github/
│   └── workflows/
│       ├── release.yml              # v* Tag 或手动打包 LumiCodeHub-vX.Y.Z-dist.zip
│       └── sync-codes.yml           # 每 3 小时自动同步兑换码与 Discord 任务
├── data/
│   ├── manual-codes.json            # 手动补充／覆写／强制失效兑换码规则（最高优先级）
│   └── manual-quests.json           # 手动补充／覆写／强制结束 Discord 任务规则（最高优先级）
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
│   ├── assets/images/               # 12 款游戏官方图标 (game-*.png)
│   ├── data/
│   │   ├── codes.json               # 同步管线输出的兑换码数据集
│   │   └── quests.json              # 同步管线输出的 Discord 任务数据集
│   ├── favicon.svg
│   └── icons.svg
├── scripts/
│   ├── lib/
│   │   ├── http-cache.mjs           # ETag / Last-Modified 缓存与超时重试 HTTP 客户端
│   │   ├── json-format.mjs          # 精简 JSON 序列化与还原工具
│   │   ├── parse-sources.mjs        # gacha.gg / prydwen.gg / Fandom Wiki 解析器
│   │   ├── merge-codes.mjs          # 兑换码去重、失效转换与手动覆写合并
│   │   └── merge-quests.mjs         # 12 游戏任务匹配、奖励整理与合并
│   ├── sync-all.mjs                 # 同时执行兑换码与任务同步 CLI
│   ├── sync-codes.mjs               # 兑换码同步 CLI（支持 --dry-run）
│   └── sync-quests.mjs              # Discord 任务同步 CLI（支持 --dry-run）
├── src/
│   ├── components/                  # HomePage、GameTabs、CodeCard、QuestsPage、QuestCard、Sheets…
│   ├── config/                      # games.ts、gameGuides.ts、home.ts、locales.ts、motion.ts
│   ├── data/                        # i18n.ts、rewards.ts、locales/*.ts (7 语系)
│   ├── hooks/                       # useCodes、useQuests、useRedeemed、useCompletedQuests、usePreferences…
│   ├── styles/                      # tokens.css、global.css
│   ├── utils/                       # apiStatus.ts、compactData.ts、date.ts、device.ts、geo.ts、liquidGlassStyles.ts、routing.ts、server.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── types.ts
├── tests/
│   ├── apple-device.test.ts         # Apple 设备与 Liquid Glass 检测测试
│   ├── frontend-utils.test.ts       # 路由、日期、服务器、奖励、精简数据与备份验证测试
│   ├── http-cache.test.mjs          # HTTP 缓存与条件请求测试
│   ├── i18n-geo.test.ts             # 7 语系键值一致性与 IP 地区映射测试
│   ├── json-format.test.mjs         # 精简数据集压缩／还原测试
│   ├── merge-codes.test.mjs         # 12 游戏兑换码合并与手动覆写测试
│   ├── merge-quests.test.mjs        # 12 游戏 Discord 任务匹配与合并测试
│   └── parse-sources.test.mjs       # 多来源 HTML / JSON / Wikitext 解析测试
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md                        # 主说明文件（香港广东话）
```

---

## 本地开发与 `npm` 指令一览

请先安装依赖（推荐使用 **Node.js 22**）：

```bash
npm install
npm run dev
```

| 指令 | 实际执行 | 用途说明 |
| --- | --- | --- |
| `npm run dev` | `vite` | 启动本地开发服务器 |
| `npm run build` | `tsc -b && vite build` | TypeScript 类型检查与 Vite 正式构建，输出至 `dist/` |
| `npm run lint` | `oxlint` | 执行代码静态检查 |
| `npm test` | `vitest run` | 执行全部单元测试 |
| `npm run preview` | `vite preview` | 在本地预览 `dist/` 构建产物 |
| `npm run sync` | `node scripts/sync-all.mjs` | 同步兑换码、Discord 任务与官方 App Store 图标 |
| `npm run sync:codes` | `node scripts/sync-codes.mjs` | 仅同步 `public/data/codes.json` |
| `npm run sync:quests` | `node scripts/sync-quests.mjs` | 仅同步 `public/data/quests.json` |
| `npm run sync:icons` | `node scripts/sync-icons.mjs` | 通过 Apple App Store Batch Lookup API 自动抓取／更新 12 款官方游戏 PNG 图标与 `?v=<hash>`（未变动自动跳过；支持 `--force`） |
| `npm run sync:icons:dry` | `node scripts/sync-icons.mjs --dry-run` | 预览官方图标同步结果（不写入文件） |
| `npm run sync:dry` | `node scripts/sync-all.mjs --dry-run` | 预览完整同步结果（不写入文件） |

---

## 手动新增与覆写规则指南

手动规则拥有**最高优先级**。修改以下文件并推送至 `main` 后，GitHub Actions 会自动重新合并并更新 `public/data/`。

支持的 12 个游戏 ID：`wuwa`、`nikke`、`ba`、`re1999`、`endfield`、`nikki`、`bd2`、`gfl2`、`azpr`、`nte`、`silver-palace`、`ananta`。

### 1. [`data/manual-codes.json`](../data/manual-codes.json)

字段名为 **`"game"`**；`forceExpire` 支持 `{ "game": "...", "code": "..." }` 对象或纯字符串序号。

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
        "zhCN": "长期有效礼包码",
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

任务规则的游戏字段为 **`"gameId"`**，任务 ID 为 **`"id"`**；`forceExpire` 支持 `{ "id": "..." }` 或纯字符串 ID。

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

## GitHub Actions 自动化

- **数据同步：[`.github/workflows/sync-codes.yml`](../.github/workflows/sync-codes.yml)**：每 3 小时（UTC `0 */3 * * *`）自动同步，推送修改 `data/manual-*.json` 或 `scripts/**` 时也会立即触发；缓存 `.cache`（`lumicodehub-http-cache-*`），仅在有实质变更时提交。
- **自动发布：[`.github/workflows/release.yml`](../.github/workflows/release.yml)**：推送 `v*` Git Tag 或通过 `workflow_dispatch` 触发，自动构建并打包 `LumiCodeHub-${TAG}-dist.zip`。

---

## 部署指南（Cloudflare Pages / GitHub Pages）

### Cloudflare Pages（推荐，支持 `/api/geo`）

1. 登录 Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**，选择 **`myai21022/LumiCodeHub`**。
2. 填写构建参数：
   - **Framework preset**：`React (Vite)`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
   - **Environment variables**：新增 `NODE_VERSION` = `22`
3. 点击 **Save and Deploy** 即可完成部署；Cloudflare Pages 会自动识别并部署 `functions/api/geo.js` 为 `/api/geo`。

### GitHub Pages（纯静态部署）

由于 `vite.config.ts` 已设置 `base: './'` 并使用 Hash 路由（`#/home`、`#/codes/<game>`、`#/quests/<game>`），也可以直接将 `dist/` 部署至 GitHub Pages。在未提供 `/api/geo` 的托管平台上，前端会自动依次降级查询 `api.country.is` → `get.geojs.io` → 默认 `yue-HK`。

---

## 免责声明与隐私承诺

- **非官方玩家项目**：LumiCodeHub 是由社群维护的非官方开源工具，与各游戏开发商、发行商及 Discord **无任何从属或合作关系**。
- **零隐私数据收集**：本站**绝不会**要求登录、输入或上传任何账号、密码、UID、Token 或 Cookie。
- **仅限本地存储**：所有“已兑换”和“已完成任务”记录仅保存在浏览器 `localStorage` 中；IP 地区检测结果仅暂存于 `sessionStorage`。
- **权利保留**：所有游戏名称、官方图标、商标、兑换码及任务奖励权利均归各自官方所有，实际发放结果以官方公告与游戏内为准。
