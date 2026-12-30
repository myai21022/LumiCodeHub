# LumiCodeHub — Gacha Game Redeem Codes & Discord Quests Hub

[繁體中文（香港・廣東話）](../README.md) · [繁體中文（香港・書面語）](README.zh-HK.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![Version](https://img.shields.io/badge/version-v1.0.0-227e82?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Sync](https://img.shields.io/badge/Sync-Every_3h-0ea5e9?style=flat-square&logo=githubactions&logoColor=white)
![Games](https://img.shields.io/badge/Games-12-10b981?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-7-8b5cf6?style=flat-square)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Ready-f38020?style=flat-square&logo=cloudflarepages&logoColor=white)

An Apple-inspired **React 19 + Vite 8 + TypeScript + Motion** static web app styled with Celadon Jade Teal (`#227e82` / `#57cfd1`) accents, collecting active redemption codes and **Discord Quests** across **12 major gacha games**. Zero sign-in required—complete with a **zero-dependency Node 22 multi-source auto-sync pipeline (every 3 hours)** and **Cloudflare Pages edge IP geolocation**.

> [!NOTE]
> **Sister Site**: Playing HoYoverse titles (Genshin Impact, Honkai: Star Rail, Zenless Zone Zero, and more)? Check out our sister project **[HoYoCodeHub](https://hoyocodehub.flareup.cc.cd/#/home)** ([GitHub Repository](https://github.com/myai21022/HoYoCodeHub)).
> This is the English edition. Switch between all 7 languages using the bar above.

---

## 12 Supported Games

| Game ID (`id`) | Title | Primary Pull Currency | Redeem Mode | Official Portal / Redeem Page | Upstream Sources |
| --- | --- | --- | --- | --- | --- |
| `wuwa` | **Wuthering Waves** | Astrite | In-game (`in-game`) | [wutheringwaves.kurogames.com](https://wutheringwaves.kurogames.com/) | `gacha.gg`, `prydwen.gg`, `Fandom Wiki`, `manual-codes.json`, `Discord Quests` |
| `nikke` | **GODDESS OF VICTORY: NIKKE** | Gem | Auto-copy & web paste (`web-paste`) | [blablalink.com/cdk](https://www.blablalink.com/cdk) | `gacha.gg`, `prydwen.gg`, `Discord Quests` |
| `ba` | **Blue Archive** | Pyroxene | Auto-copy & web paste (`web-paste`) | [mcoupon.nexon.com/bluearchive](https://mcoupon.nexon.com/bluearchive) | `gacha.gg`, `Fandom Wiki`, `Discord Quests` |
| `re1999` | **Reverse: 1999** | Clear Drop | In-game (`in-game`) | [re1999.bluepoch.com](https://re1999.bluepoch.com/) | `gacha.gg`, `Fandom Wiki`, `Discord Quests` |
| `endfield` | **Arknights: Endfield** | Oroberyl | In-game (`in-game`) | [endfield.gryphline.com](https://endfield.gryphline.com/) | `gacha.gg`, `prydwen.gg`, `Discord Quests` |
| `nikki` | **Infinity Nikki** | Diamond | Auto-copy & web paste (`web-paste`) | [infinitynikki.infoldgames.com/proj/redeem_code.html](https://infinitynikki.infoldgames.com/proj/redeem_code.html) | `gacha.gg`, `Discord Quests` |
| `bd2` | **Brown Dust 2** | Dia & Draw Ticket | Auto-copy & web paste (`web-paste`) | [redeem.bd2.pmang.cloud/bd2/index.html](https://redeem.bd2.pmang.cloud/bd2/index.html) | `gacha.gg`, `Discord Quests` |
| `gfl2` | **Girls' Frontline 2: Exilium** | Collapse Piece | Auto-copy & web paste (`web-paste`) | [gf2exilium.sunborngame.com/main/code](https://gf2exilium.sunborngame.com/main/code) | `manual-codes.json`, `Discord Quests` |
| `azpr` | **Azur Promilia** | Star Crystal & Star Knot Card | In-game (`in-game`) | [azurpromilia.com](https://azurpromilia.com/) | `gacha.gg` (probe), `manual-codes.json`, `Discord Quests` |
| `nte` | **Neverness to Everness** | Annulith | In-game (`in-game`) | [nte.perfectworld.com](https://nte.perfectworld.com/) | `gacha.gg`, `Discord Quests` |
| `silver-palace` | **Silver Palace** | Reactor Crystal & Simulation Bookmark | Auto-copy & web paste (`web-paste`) | [silverpalace.elementagames.com/special/gift/](https://silverpalace.elementagames.com/special/gift/) | `gacha.gg`, `manual-codes.json`, `Discord Quests` |
| `ananta` | **ANANTA** | Launching Jan 15, 2027 | Coming soon (`coming-soon`) | [anantagame.com](https://www.anantagame.com/) | `gacha.gg` (probe), `manual-codes.json`, `Discord Quests` |

> **Note**: `web-paste` games automatically copy the code to your clipboard and open the locale-matched official portal (regional portals switch cleanly for games like `azpr` and `ananta`). `in-game` games open a step-by-step redemption guide modal.

---

## Feature Overview

### 1. Home Hero **Apple Bento Live Dashboard**
- **Animated Completion Ring**: Track how many active codes you have already claimed right from the landing page.
- **Unclaimed Primary Currency Chips**: Live totals for Astrite, Gem, Pyroxene, Clear Drop, Oroberyl, Diamond, Collapse Piece, Star Crystal, Annulith, and Reactor Crystal.
- **Latest & Expiring Soon 1-Click Copy**: Grab urgent or newly discovered codes directly from the hero Bento grid.
- **Discord Quest Spotlight Card**: Highlights active quests across the 12 games and jumps directly to `#/quests`.

### 2. **Celadon Jade Teal Palette & Dual-Layer Icon Animations**
- **Light Mode**: Warm paper canvas (`#f6f5f0` → `#e9e6dc`) paired with Celadon Jade Teal (`#227e82`).
- **Dark Mode**: Neutral charcoal (`#12151a` → `#080a0d`) paired with luminous teal (`#57cfd1`) for comfortable extended viewing.
- **Atmospheric Edge Icons & Seamless 12-Game Icon Marquee**: Pauses on hover with frosted-glass tooltips and respects `prefers-reduced-motion`.

### 3. **Apple Motion System & Liquid Glass Detection**
- **Elastic Segmented Controls**: Smooth tab transitions for Active/Expired views and top-level `Home / Codes / Quests` navigation.
- **Specular Shimmer**: Highlights newly discovered codes (within 72 hours) with a subtle diagonal sheen.
- **Celebratory Checkmark Burst**: Animated checkmark stroke, micro-particles, and strikethrough when marking a code redeemed.
- **Dynamic Island Prompt**: Quick one-tap prompt to mark a code redeemed after returning from the official portal.
- **iOS Sheet Depth & Apple Liquid Glass**: Detects Apple platforms (`iOS` / `iPadOS` / `macOS` Safari / PWA) for tailored frosted-glass rendering.

### 4. **12-Game Discord Quests Auto-Tracker (`#/quests`)**
- Dedicated `#/quests` and per-game `#/quests/<game>` hash routes (e.g., `#/quests/wuwa`).
- Filter by reward type (`all`, `in-game-code`, `orbs`, `collectible`), search localized items, and hide completed quests.
- Grouped task requirements across Desktop, Mobile, PlayStation, Xbox, and Switch with durations and redemption expiry hints.

### 5. **Multi-Source Sync Pipeline & Conditional HTTP Cache**
- Zero-dependency Node.js 22 pipeline combining `gacha.gg`, `prydwen.gg`, `Fandom Wiki` MediaWiki API, dual Discord Quests feeds, and `data/manual-*.json` overrides.
- Persists ETag / Last-Modified validators in `.cache/http-cache.json`, serializes compact JSON datasets, and skips commits when no substantial changes occur.

### 6. **7-Language i18n & IP Geo Auto-Detection**
- Supports `yue-HK` (default; HK / MO), `zh-HK`, `zh-TW` (TW), `zh-CN` (CN), `en` (international fallback), `ja` (JP), and `ko` (KR).
- Geolocation fallback chain: Cloudflare Pages Function `GET /api/geo` (`functions/api/geo.js`) → `https://api.country.is/` → `https://get.geojs.io/v1/ip/country.json` → `yue-HK`.
- Caches only the 2-letter country code in `sessionStorage` (`lumicodehub:geo:v1`); selecting a language manually switches to manual mode in `localStorage`.

### 7. **Local Progress Tracking & JSON Backup**
- Strictly local browser `localStorage` persistence:
  - `lumicodehub:redeemed:v1`: Redeemed code entries
  - `lumicodehub:completed-quests:v1`: Completed Discord Quests
  - `lumicodehub:prefs:v1`: Locale, auto/manual mode, and light/dark theme
- Export/import uses `BackupPayload` (`app: "LumiCodeHub"`, `version: 1`, `exportedAt`, `redeemed`, `completedQuests`) while remaining backward-compatible with raw `RedeemedMap` JSON. Supports both **Merge** and **Replace** modes.

---

## Architecture & Data Sync Pipeline

```mermaid
flowchart LR
  subgraph Sources["Upstream Public Feeds & Manual Rules"]
    GG["gacha.gg (codes HTML)"]
    PW["prydwen.gg (page-data JSON / HTML)"]
    FW["Fandom Wiki (MediaWiki api.php)"]
    DQ["api.discordquest.com"]
    AA["aamiaa/discord-api-diff"]
    MC["data/manual-codes.json"]
    MQ["data/manual-quests.json"]
  end

  subgraph CI["GitHub Actions (Every 3 Hours / UTC 0 */3 * * *)"]
    CACHE[".cache/http-cache.json (ETag / Last-Modified)"]
    SA["scripts/sync-all.mjs"]
    SC["scripts/sync-codes.mjs"]
    SQ["scripts/sync-quests.mjs"]
  end

  subgraph Data["Compact Static Datasets"]
    DC["public/data/codes.json"]
    DQJ["public/data/quests.json"]
  end

  subgraph Deploy["Cloudflare Pages / Static Hosting"]
    SPA["React 19 SPA (dist/)"]
    GEO["Edge Function: functions/api/geo.js (/api/geo)"]
  end

  subgraph Client["Browser Client"]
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

## Project Directory Structure

```text
LumiCodeHub/
├── .github/
│   └── workflows/
│       ├── release.yml              # Build & package LumiCodeHub-vX.Y.Z-dist.zip
│       └── sync-codes.yml           # 3-hour cron sync for codes & Discord Quests
├── data/
│   ├── manual-codes.json            # Highest-priority code overrides & force-expire list
│   └── manual-quests.json           # Highest-priority quest overrides & force-expire list
├── docs/
│   ├── README.zh-HK.md              # Traditional Chinese (Hong Kong written)
│   ├── README.zh-TW.md              # Traditional Chinese (Taiwan)
│   ├── README.zh-CN.md              # Simplified Chinese
│   ├── README.en.md                 # English
│   ├── README.ja.md                 # Japanese
│   └── README.ko.md                 # Korean
├── functions/
│   └── api/
│       └── geo.js                   # Cloudflare Pages Function (/api/geo)
├── public/
│   ├── assets/images/               # 12 official game icons (game-*.png)
│   ├── data/
│   │   ├── codes.json               # Synced redemption codes dataset
│   │   └── quests.json              # Synced Discord Quests dataset
│   ├── favicon.svg
│   └── icons.svg
├── scripts/
│   ├── lib/
│   │   ├── http-cache.mjs           # ETag / Last-Modified cache & retrying HTTP client
│   │   ├── json-format.mjs          # Compact dataset serializer & hydrator
│   │   ├── parse-sources.mjs        # gacha.gg / prydwen.gg / Fandom Wiki parsers
│   │   ├── merge-codes.mjs          # Deduplication, expiry transitions & manual merge
│   │   └── merge-quests.mjs         # 12-game quest matcher, reward parser & merger
│   ├── sync-all.mjs                 # Combined sync CLI
│   ├── sync-codes.mjs               # Code sync CLI (--dry-run supported)
│   └── sync-quests.mjs              # Quest sync CLI (--dry-run supported)
├── src/
│   ├── components/                  # HomePage, GameTabs, CodeCard, QuestsPage, QuestCard, Sheets…
│   ├── config/                      # games.ts, gameGuides.ts, home.ts, locales.ts, motion.ts
│   ├── data/                        # i18n.ts, rewards.ts, locales/*.ts (7 languages)
│   ├── hooks/                       # useCodes, useQuests, useRedeemed, useCompletedQuests, usePreferences…
│   ├── styles/                      # tokens.css, global.css
│   ├── utils/                       # apiStatus.ts, compactData.ts, date.ts, device.ts, geo.ts, liquidGlassStyles.ts, routing.ts, server.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── types.ts
├── tests/
│   ├── apple-device.test.ts         # Apple device & Liquid Glass detection tests
│   ├── frontend-utils.test.ts       # Routing, date, server, rewards, compact data & backup tests
│   ├── http-cache.test.mjs          # HTTP cache & conditional request tests
│   ├── i18n-geo.test.ts             # 7-language key parity & country-to-locale mapping tests
│   ├── json-format.test.mjs         # Compact dataset serialization tests
│   ├── merge-codes.test.mjs         # 12-game code merge & manual override tests
│   ├── merge-quests.test.mjs        # 12-game Discord Quest matching & merge tests
│   └── parse-sources.test.mjs       # Multi-source HTML / JSON / Wikitext parser tests
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md                        # Primary README (Hong Kong Cantonese)
```

---

## Local Development & npm Scripts

Requires **Node.js 22**.

```bash
npm install
npm run dev
```

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite` | Start the local Vite development server |
| `build` | `tsc -b && vite build` | Run TypeScript type-checking and build static output to `dist/` |
| `lint` | `oxlint` | Lint source files with `oxlint` |
| `test` | `vitest run` | Run all Vitest unit tests under `tests/` |
| `preview` | `vite preview` | Preview the production `dist/` bundle locally |
| `sync` | `node scripts/sync-all.mjs` | Sync redemption codes, Discord Quests, and official App Store icons |
| `sync:codes` | `node scripts/sync-codes.mjs` | Sync only `public/data/codes.json` |
| `sync:quests` | `node scripts/sync-quests.mjs` | Sync only `public/data/quests.json` |
| `sync:icons` | `node scripts/sync-icons.mjs` | Auto-fetch/update all 12 official 256×256 PNG icons & `?v=<hash>` via Apple App Store Batch Lookup API (fast-path skips unchanged; supports `--force`) |
| `sync:icons:dry` | `node scripts/sync-icons.mjs --dry-run` | Preview official icon sync changes without writing files |
| `sync:dry` | `node scripts/sync-all.mjs --dry-run` | Preview full sync output without writing files |

---

## Manual Overrides Guide

Manual override files carry the **highest priority** during merging. Pushing edits to `main` triggers GitHub Actions to recompute `public/data/`.

Supported game IDs: `wuwa`, `nikke`, `ba`, `re1999`, `endfield`, `nikki`, `bd2`, `gfl2`, `azpr`, `nte`, `silver-palace`, `ananta`.

### 1. [`data/manual-codes.json`](../data/manual-codes.json)

Uses the **`game`** key inside `addOrOverride`, and accepts either `{ "game", "code" }` objects or code strings in `forceExpire`:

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

Uses the **`gameId`** key inside `addOrOverride`, and accepts `{ "id" }` objects or quest ID strings in `forceExpire`:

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

## GitHub Actions Automation

- **Scheduled Data Sync — [`.github/workflows/sync-codes.yml`](../.github/workflows/sync-codes.yml)**: Runs every **3 hours** (`0 */3 * * *` UTC), on manual `workflow_dispatch`, and on pushes to `data/manual-*.json` or `scripts/**`. Caches `.cache` (`lumicodehub-http-cache-*`) and commits only substantial dataset diffs.
- **Release Packaging — [`.github/workflows/release.yml`](../.github/workflows/release.yml)**: Triggered by `v*` tag pushes or manual `workflow_dispatch`; builds and uploads `LumiCodeHub-${TAG}-dist.zip`.

---

## Deployment (Cloudflare Pages / GitHub Pages)

### Cloudflare Pages (Recommended — Enables `/api/geo`)

| Setting | Value |
| --- | --- |
| Repository | `myai21022/LumiCodeHub` |
| Framework preset | `React (Vite)` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION=22` |
| Edge Geo Function | Automatically deployed from [`functions/api/geo.js`](../functions/api/geo.js) as `/api/geo` |

### GitHub Pages (Static Fallback)

Because [`vite.config.ts`](../vite.config.ts) sets `base: './'` and uses hash routing (`#/home`, `#/codes/<game>`, `#/quests/<game>`), `dist/` deploys cleanly to GitHub Pages or any static host. When `/api/geo` is unavailable, the client automatically falls back to `https://api.country.is/` → `https://get.geojs.io/v1/ip/country.json` → `yue-HK`.

---

## Disclaimer & Privacy Commitment

- **Unofficial fan project**: LumiCodeHub is an independent community-maintained tool and is **not** affiliated with, endorsed by, or sponsored by any game developer, publisher, or Discord.
- **Zero account data collection**: No login, passwords, UIDs, tokens, or tracking cookies are ever collected. Progress and preferences remain exclusively in your browser's `localStorage` (with a temporary `sessionStorage` entry for the detected country code).
- **Official rights & accuracy**: All game titles, icons, trademarks, and reward assets belong to their respective rights holders. Actual code validity and quest eligibility are always governed by official announcements and in-game results.
