# LumiCodeHub — 주요 서브컬처 게임 리딤코드 & Discord 퀘스트 허브

[繁體中文（香港・廣東話）](../README.md) · [繁體中文（香港・書面語）](README.zh-HK.md) · [繁體中文（台灣）](README.zh-TW.md) · [简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

![Version](https://img.shields.io/badge/version-v1.0.0-227e82?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Sync](https://img.shields.io/badge/Sync-Every_3h-0ea5e9?style=flat-square&logo=githubactions&logoColor=white)
![Games](https://img.shields.io/badge/Games-12-10b981?style=flat-square)
![Languages](https://img.shields.io/badge/Languages-7-8b5cf6?style=flat-square)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-Ready-f38020?style=flat-square&logo=cloudflarepages&logoColor=white)

Apple 네이티브 앱의 감성과 청자 제이드 틸(`#227e82` / `#57cfd1`) 컬러를 바탕으로 제작된 **React 19 + Vite 8 + TypeScript + Motion** 정적 웹 앱입니다. **주요 게임 12종**의 최신 리딤코드와 **Discord 퀘스트** 보상을 한곳에 모았습니다. 로그인이나 확장 프로그램 없이 바로 사용할 수 있으며, **무의존성 Node 22 다중 소스 자동 동기화 파이프라인(3시간 주기)** 및 **Cloudflare Pages 엣지 지역 감지**를 내장하고 있습니다.

> [!NOTE]
> **자매 사이트(Sister Site)**: HoYoverse 게임(원신, 붕괴: 스타레일, 젠레스 존 제로 등)도 플레이하신다면 자매 사이트 **[HoYoCodeHub](https://hoyocodehub.flareup.cc.cd/#/home)**([GitHub 저장소](https://github.com/myai21022/HoYoCodeHub))를 방문해 보세요.
> 이 문서는 한국어 버전입니다. 상단 7개 언어 전환 바에서 다른 언어를 선택할 수 있습니다.

---

## 지원 게임 12종 목록

| 게임 ID (`id`) | 게임명 | 주요 뽑기 재화 | 교환 방식 | 공식 교환 페이지 / 홈페이지 | 데이터 출처 |
| --- | --- | --- | --- | --- | --- |
| `wuwa` | **명조: 워더링 웨이브** | 별의 소리 / Astrite | 게임 내 입력 (`in-game`) | [wutheringwaves.kurogames.com](https://wutheringwaves.kurogames.com/) | `gacha.gg`, `prydwen.gg`, `Fandom Wiki`, `manual-codes.json`, `Discord Quests` |
| `nikke` | **승리의 여신: 니케** | 쥬얼 / Gem | 자동 복사 후 웹 붙여넣기 (`web-paste`) | [blablalink.com/cdk](https://www.blablalink.com/cdk) | `gacha.gg`, `prydwen.gg`, `Discord Quests` |
| `ba` | **블루 아카이브** | 청휘석 / Pyroxene | 자동 복사 후 웹 붙여넣기 (`web-paste`) | [mcoupon.nexon.com/bluearchive](https://mcoupon.nexon.com/bluearchive) | `gacha.gg`, `Fandom Wiki`, `Discord Quests` |
| `re1999` | **리버스: 1999** | 맑은 빗방울 / Clear Drop | 게임 내 입력 (`in-game`) | [re1999.bluepoch.com](https://re1999.bluepoch.com/) | `gacha.gg`, `Fandom Wiki`, `Discord Quests` |
| `endfield` | **명일방주: 엔드필드** | 오로베릴 / Oroberyl | 게임 내 입력 (`in-game`) | [endfield.gryphline.com](https://endfield.gryphline.com/) | `gacha.gg`, `prydwen.gg`, `Discord Quests` |
| `nikki` | **인피니티 니키** | 다이아 / Diamond | 자동 복사 후 웹 붙여넣기 (`web-paste`) | [infinitynikki.infoldgames.com/proj/redeem_code.html](https://infinitynikki.infoldgames.com/proj/redeem_code.html) | `gacha.gg`, `Discord Quests` |
| `bd2` | **브라운더스트2** | 다이아 / 뽑기권 | 자동 복사 후 웹 붙여넣기 (`web-paste`) | [redeem.bd2.pmang.cloud/bd2/index.html](https://redeem.bd2.pmang.cloud/bd2/index.html) | `gacha.gg`, `Discord Quests` |
| `gfl2` | **소녀전선2: 망명** | 붕괴 결정 샤드 / Collapse Piece | 자동 복사 후 웹 붙여넣기 (`web-paste`) | [gf2exilium.sunborngame.com/main/code](https://gf2exilium.sunborngame.com/main/code) | `manual-codes.json`, `Discord Quests` |
| `azpr` | **아주르 프로밀리아** | 별결정 / 별매듭 카드 | 게임 내 입력 (`in-game`) | [azurpromilia.com](https://azurpromilia.com/) | `gacha.gg`(탐색), `manual-codes.json`, `Discord Quests` |
| `nte` | **네버니스 투 에버니스 (NTE / 異環)** | 환석 / Annulith | 게임 내 입력 (`in-game`) | [nte.perfectworld.com](https://nte.perfectworld.com/) | `gacha.gg`, `Discord Quests` |
| `silver-palace` | **실버 팰리스** | Reactor Crystal / Simulation Bookmark | 자동 복사 후 웹 붙여넣기 (`web-paste`) | [silverpalace.elementagames.com/special/gift/](https://silverpalace.elementagames.com/special/gift/) | `gacha.gg`, `manual-codes.json`, `Discord Quests` |
| `ananta` | **무한대 ANANTA** | `2027.01.15` 글로벌 출시 예정 | 출시 예정 (`coming-soon`) | [anantagame.com](https://www.anantagame.com/) | `gacha.gg`(탐색), `manual-codes.json`, `Discord Quests` |

> **안내**: `web-paste` 방식 게임은 코드를 자동으로 클립보드에 복사한 뒤 현재 언어에 맞는 공식 교환 페이지를 엽니다(`azpr`, `ananta`는 지역에 따라 글로벌/JP/CN 사이트로 이동). `in-game` 방식 게임은 게임 내 교환 방법 안내 모달을 바로 열어줍니다.

---

## 주요 기능

### 1. 홈 Hero **Apple Bento 실시간 대시보드**
- **진행률 원형 게이지**: 홈 화면에서 현재 유효 코드의 수령 진행률을 한눈에 확인할 수 있습니다.
- **미수령 주요 재화 Chips**: 별의 소리, 쥬얼, 청휘석, 맑은 빗방울, 오로베릴, 다이아, 붕괴 결정 샤드, 별결정, 환석, Reactor Crystal 등의 미수령 수량을 자동 집계합니다.
- **최신 / 마감 임박 원클릭 복사**: 목록 페이지로 이동하지 않고도 홈에서 즉시 복사할 수 있습니다.
- **Discord 퀘스트 스포트라이트 카드**: 진행 중인 퀘스트를 감지하여 `#/quests`로 바로 연결합니다.

### 2. **청자 제이드 틸 디자인 & 이중 아이콘 애니메이션**
- **라이트 모드**: 따뜻한 종이 톤 배경(`#f6f5f0` → `#e9e6dc`)과 청자 틸 `#227e82` 포인트.
- **다크 모드**: 눈의 피로를 줄인 뉴트럴 차콜(`#12151a` → `#080a0d`)과 밝은 틸 `#57cfd1`.
- **심도 배경 아이콘 & 12종 게임 심리스 Icon Marquee**: 마우스 오버 시 일시 정지 및 글래스 툴팁을 표시하며 `prefers-reduced-motion`을 준수합니다.

### 3. **Apple 모션 & Liquid Glass 감지**
- 탄성 Segmented Control, 72시간 내 신착 코드 시머 효과, 체크 시 미세 파티클 애니메이션, **Dynamic Island** 복귀 알림 바를 제공합니다.
- Apple 기기(iOS / iPadOS / macOS Safari / PWA)를 자동 감지해 Liquid Glass 질감을 적용합니다.

### 4. **12종 게임 Discord 퀘스트 자동 추적 (`#/quests`)**
- `#/quests` 및 `#/quests/<game>` 라우팅 지원.
- 보상 유형 필터(전체 / 게임 코드 / Discord Orbs / 컬렉터블), 검색, 완료 퀘스트 숨기기 제공.
- Desktop / Mobile / PlayStation / Xbox / Switch 플랫폼별 수행 시간과 만료 기한을 깔끔하게 정리해 보여줍니다.

### 5. **다중 소스 자동 동기화 & HTTP 조건부 캐시**
- 외부 npm 의존성 없는 Node.js 22 파이프라인으로 `gacha.gg`, `prydwen.gg`, `Fandom Wiki` MediaWiki API, Discord Quests 피드 2종, `data/manual-*.json` 규칙을 병합합니다.
- `.cache/http-cache.json`(ETag / Last-Modified) 조건부 캐시와 컴팩트 JSON 직렬화를 사용하며, 실질적 변경이 있을 때만 커밋합니다.

### 6. **7개 언어 i18n & IP 지역 자동 감지**
- 지원 언어: `yue-HK`(기본값), `zh-HK`, `zh-TW`, `zh-CN`, `en`, `ja`, `ko`.
- 감지 폴백 체인: Cloudflare Pages Function `GET /api/geo`(`functions/api/geo.js`) → `https://api.country.is/` → `https://get.geojs.io/v1/ip/country.json` → `yue-HK`.
- 국가 코드는 `sessionStorage`(`lumicodehub:geo:v1`)에만 임시 보관하며, 언어를 수동 변경하면 `localStorage`에 저장되어 자동 덮어쓰기가 중단됩니다.

### 7. **완전 로컬 저장 & JSON 백업**
- 모든 상태는 브라우저 `localStorage`에만 저장됩니다:
  - `lumicodehub:redeemed:v1`: 교환 완료 코드 기록
  - `lumicodehub:completed-quests:v1`: 완료된 Discord 퀘스트 기록
  - `lumicodehub:prefs:v1`: 언어, 자동/수동 모드 및 라이트/다크 테마
- `BackupPayload`(`app: "LumiCodeHub"`, `version: 1`, `exportedAt`, `redeemed`, `completedQuests`) 형식의 내보내기/가져오기를 지원하며, 기존 `RedeemedMap` JSON과도 호환됩니다(병합/덮어쓰기 선택 가능).

---

## 시스템 아키텍처 및 동기화 파이프라인

```mermaid
flowchart LR
  subgraph Sources["외부 공개 소스 및 수동 규칙"]
    GG["gacha.gg (codes HTML)"]
    PW["prydwen.gg (page-data JSON / HTML)"]
    FW["Fandom Wiki (MediaWiki api.php)"]
    DQ["api.discordquest.com"]
    AA["aamiaa/discord-api-diff"]
    MC["data/manual-codes.json"]
    MQ["data/manual-quests.json"]
  end

  subgraph CI["GitHub Actions (3시간 주기 / UTC 0 */3 * * *)"]
    CACHE[".cache/http-cache.json (ETag / Last-Modified)"]
    SA["scripts/sync-all.mjs"]
    SC["scripts/sync-codes.mjs"]
    SQ["scripts/sync-quests.mjs"]
  end

  subgraph Data["컴팩트 정적 데이터셋"]
    DC["public/data/codes.json"]
    DQJ["public/data/quests.json"]
  end

  subgraph Deploy["Cloudflare Pages / 정적 호스팅"]
    SPA["React 19 SPA (dist/)"]
    GEO["Edge Function: functions/api/geo.js (/api/geo)"]
  end

  subgraph Client["브라우저 클라이언트"]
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

## 프로젝트 디렉터리 구조

```text
LumiCodeHub/
├── .github/workflows/
│   ├── release.yml                  # LumiCodeHub-vX.Y.Z-dist.zip 자동 빌드/배포
│   └── sync-codes.yml               # 3시간마다 코드 및 Discord 퀘스트 동기화
├── data/
│   ├── manual-codes.json            # 수동 코드 추가/덮어쓰기/강제 만료(최우선)
│   └── manual-quests.json           # 수동 퀘스트 규칙(최우선)
├── docs/                            # 6개 언어 README (zh-HK / zh-TW / zh-CN / en / ja / ko)
├── functions/api/geo.js             # Cloudflare Pages Function (/api/geo)
├── public/
│   ├── assets/images/               # 게임 12종 공식 아이콘 (game-*.png)
│   └── data/                        # codes.json / quests.json
├── scripts/
│   ├── lib/                         # http-cache.mjs / json-format.mjs / parse-sources.mjs / merge-codes.mjs / merge-quests.mjs
│   ├── sync-all.mjs
│   ├── sync-codes.mjs
│   └── sync-quests.mjs
├── src/
│   ├── components/                  # HomePage / GameTabs / CodeCard / QuestsPage / QuestCard / Sheets…
│   ├── config/                      # games.ts / gameGuides.ts / home.ts / locales.ts / motion.ts
│   ├── data/                        # i18n.ts / rewards.ts / locales/*.ts (7개 언어)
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
└── README.md                        # 메인 README (홍콩 광둥어)
```

---

## 로컬 개발 및 `npm` 스크립트

**Node.js 22** 환경을 권장합니다.

```bash
npm install
npm run dev
```

| 스크립트 | 실행 명령 | 설명 |
| --- | --- | --- |
| `dev` | `vite` | 로컬 개발 서버 실행 |
| `build` | `tsc -b && vite build` | TypeScript 타입 체크 및 `dist/` 프로덕션 빌드 |
| `lint` | `oxlint` | `oxlint` 정적 검사 |
| `test` | `vitest run` | 전체 단위 테스트 실행 |
| `preview` | `vite preview` | `dist/` 결과물 로컬 미리보기 |
| `sync` | `node scripts/sync-all.mjs` | 코드·Discord 퀘스트·공식 App Store 아이콘 일괄 동기화 |
| `sync:codes` | `node scripts/sync-codes.mjs` | `public/data/codes.json`만 동기화 |
| `sync:quests` | `node scripts/sync-quests.mjs` | `public/data/quests.json`만 동기화 |
| `sync:icons` | `node scripts/sync-icons.mjs` | Apple App Store Batch Lookup API로 12개 게임 공식 256×256 PNG 아이콘과 `?v=<hash>` 자동 수집·갱신 (미변경 시 건너뜀, `--force` 지원) |
| `sync:icons:dry` | `node scripts/sync-icons.mjs --dry-run` | 파일 저장 없이 아이콘 동기화 미리보기 |
| `sync:dry` | `node scripts/sync-all.mjs --dry-run` | 파일 저장 없이 동기화 미리보기 |

---

## 수동 규칙 안내 (최우선 순위)

지원 게임 ID: `wuwa`, `nikke`, `ba`, `re1999`, `endfield`, `nikki`, `bd2`, `gfl2`, `azpr`, `nte`, `silver-palace`, `ananta`.

### 1. [`data/manual-codes.json`](../data/manual-codes.json)

`addOrOverride`에서는 **`game`** 키를 사용합니다(`forceExpire`는 `{ "game", "code" }` 또는 문자열 배열 지원).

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
      "note": { "ko": "상시 기프트 코드", "en": "Permanent starter gift code" }
    }
  ],
  "forceExpire": [{ "game": "nikke", "code": "OLDCODE123" }]
}
```

### 2. [`data/manual-quests.json`](../data/manual-quests.json)

퀘스트 규칙에서는 **`gameId`** 키와 **`id`**를 사용합니다.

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

## GitHub Actions 자동화

- **데이터 동기화: [`.github/workflows/sync-codes.yml`](../.github/workflows/sync-codes.yml)**: 3시간마다(UTC `0 */3 * * *`), 수동 `workflow_dispatch`, 또는 `data/manual-*.json` / `scripts/**` 변경 시 자동 실행됩니다. `.cache`(`lumicodehub-http-cache-*`)를 캐시하고 실질 변경이 있을 때만 커밋합니다.
- **릴리스 패키징: [`.github/workflows/release.yml`](../.github/workflows/release.yml)**: `v*` 태그 푸시 또는 수동 실행 시 `LumiCodeHub-${TAG}-dist.zip`을 빌드 및 첨부합니다.

---

## 배포 가이드 (Cloudflare Pages / GitHub Pages)

### Cloudflare Pages (권장 — `/api/geo` 지원)

| 항목 | 설정값 |
| --- | --- |
| 저장소 | `myai21022/LumiCodeHub` |
| Framework preset | `React (Vite)` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION=22` |
| Edge Geo Function | [`functions/api/geo.js`](../functions/api/geo.js)가 자동으로 `/api/geo`에 배포됨 |

### GitHub Pages (정적 배포)

`vite.config.ts`에 `base: './'` 및 해시 라우팅(`#/home`, `#/codes/<game>`, `#/quests/<game>`)이 설정되어 있어 `dist/`를 GitHub Pages에 바로 배포할 수 있습니다. `/api/geo`가 없는 환경에서는 `api.country.is` → `get.geojs.io` → `yue-HK` 순서로 자동 폴백합니다.

---

## 면책 조항 및 개인정보 보호

- **비공식 팬 프로젝트**: LumiCodeHub는 커뮤니티가 운영하는 비공식 오픈소스 프로젝트이며, 각 게임 개발사·퍼블리셔 및 Discord와 **아무런 관련이 없습니다**.
- **계정 정보 미수집**: 로그인, 비밀번호, UID, 토큰, 쿠키를 요구하거나 수집하지 않습니다. 모든 기록은 브라우저 `localStorage`에만 저장됩니다(국가 코드는 `sessionStorage`에 임시 저장).
- **권리 안내**: 모든 게임명, 공식 아이콘, 상표, 보상 콘텐츠의 권리는 각 권리자에게 있으며, 실제 유효성 및 지급 결과는 공식 공지와 게임 내 기준을 따릅니다.
