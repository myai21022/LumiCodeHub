import type { GameId, Locale } from '../types';

export interface GameGuideSteps {
  web: string[];
  inGame: string[];
}

export const GAME_GUIDE_STEPS: Record<GameId, Record<Locale, GameGuideSteps>> = {
  wuwa: {
    'yue-HK': {
      web: [],
      inGame: [
        '登入《鳴潮》，確保聯覺等級已達 2 級並解鎖信箱功能。',
        '打開遊戲主選單（ESC 或右上角終端圖示）→ 點右上角「設定」齒輪。',
        '揀左側「其他設定」→ 喺「兌換碼」一欄按「兌換」。',
        '貼上兌換碼確認，獎勵就會寄去遊戲內信箱。',
      ],
    },
    'zh-HK': {
      web: [],
      inGame: [
        '登入《鳴潮》，並確保聯覺等級達到 2 級以解鎖郵件功能。',
        '開啟遊戲終端選單（ESC 或右上角圖示）→ 點擊「設定」齒輪。',
        '切換至左側「其他設定」→ 在「兌換碼」欄位點擊「兌換」。',
        '貼上兌換碼並確認，獎勵將寄送至遊戲內信箱。',
      ],
    },
    'zh-TW': {
      web: [],
      inGame: [
        '登入《鳴潮》，確認聯覺等級達到 2 級並解鎖郵件功能。',
        '開啟終端選單（ESC 或右上角圖示）→ 點擊「設定」齒輪。',
        '切換至左側「其他設定」→ 在「兌換碼」欄位點擊「兌換」。',
        '貼上兌換碼並確認，獎勵將寄送至遊戲內信箱。',
      ],
    },
    'zh-CN': {
      web: [],
      inGame: [
        '登录《鸣潮》，确认联觉等级达到 2 级并解锁邮件功能。',
        '打开终端菜单（ESC 或右上角图标）→ 点击“设置”齿轮。',
        '切换至左侧“其他设置”→ 在“兑换码”栏位点击“兑换”。',
        '粘贴兑换码并确认，奖励将发送至游戏内邮箱。',
      ],
    },
    en: {
      web: [],
      inGame: [
        'Launch Wuthering Waves and reach Union Level 2 to unlock the in-game Mail.',
        'Open the Terminal menu (ESC or top-right icon) and select Settings (gear icon).',
        'Go to Other Settings (bottom tab) and tap Redeem next to Redemption Code.',
        'Paste the code and confirm; rewards arrive via in-game Mail.',
      ],
    },
    ja: {
      web: [],
      inGame: [
        '『鳴潮』にログインし、ユニオンレベル2以上でメール機能を解放します。',
        '端末メニュー（ESCまたは右上アイコン）→「設定」歯車を開きます。',
        '左下の「その他の設定」→「交換コード」欄の「交換」を選択します。',
        'コードを貼り付けて確定すると、ゲーム内メールに報酬が届きます。',
      ],
    },
    ko: {
      web: [],
      inGame: [
        '《명조: 워더링 웨이브》에 접속해 연각 레벨 2를 달성하여 우편함을 해금하세요.',
        '메뉴(ESC 또는 우측 상단 아이콘) → 설정(톱니바퀴)을 엽니다.',
        '좌측 하단 「기타 설정」 → 「교환 코드」 옆 교환 버튼을 누릅니다.',
        '코드를 붙여넣고 확인하면 게임 내 우편으로 보상이 지급됩니다.',
      ],
    },
  },
  nikke: {
    'yue-HK': {
      web: [
        '先喺本站複製 CDK 兌換碼，再撳「兌換」打開 Blablalink 官方兌換頁。',
        '登入你綁定《勝利女神：妮姬》嘅 Level Infinite 帳戶。',
        '揀啱伺服器，貼上 CDK 並撳「兌換」。',
        '獎勵會直接寄去遊戲內信箱，記得喺限期內領取。',
      ],
      inGame: [
        '喺遊戲大廳撳右上角「公告」鈴鐺圖示。',
        '向下滑搵到「CD-Key 兌換入口」並點擊「前往」。',
        '輸入或貼上兌換碼確認即可喺信箱拎獎。',
      ],
    },
    'zh-HK': {
      web: [
        '先於本站複製 CDK 兌換碼，再點擊前往 Blablalink 官方兌換頁。',
        '登入與《勝利女神：妮姬》綁定的 Level Infinite 帳號。',
        '選擇正確的伺服器，貼上 CDK 後點擊「兌換」。',
        '獎勵將寄送至遊戲內信箱，請於期限內領取。',
      ],
      inGame: [
        '在遊戲大廳點擊右上角「公告」鈴鐺圖示。',
        '捲動並找到「CD-Key 兌換入口」，點擊「前往」。',
        '輸入或貼上兌換碼確認，獎勵即會發放至信箱。',
      ],
    },
    'zh-TW': {
      web: [
        '先於本站複製 CDK 兌換碼，再點擊前往 Blablalink 官方兌換頁。',
        '登入與《勝利女神：妮姬》綁定的 Level Infinite 帳號。',
        '選擇正確的伺服器，貼上 CDK 後點擊「兌換」。',
        '獎勵將寄送至遊戲內信箱，請於期限內領取。',
      ],
      inGame: [
        '在遊戲大廳點擊右上角「公告」鈴鐺圖示。',
        '捲動找到「CD-Key 兌換入口」並點擊「前往」。',
        '輸入或貼上兌換碼確認，獎勵會寄送至信箱。',
      ],
    },
    'zh-CN': {
      web: [
        '先在本站复制 CDK 兑换码，再点击前往 Blablalink 官方兑换页。',
        '登录绑定《胜利女神：妮姬》的 Level Infinite 账号。',
        '选择正确的服务器，粘贴 CDK 后点击“兑换”。',
        '奖励将发放至游戏内邮箱，请注意及时领取。',
      ],
      inGame: [
        '在游戏大厅点击右上角“公告”铃铛图标。',
        '滑动找到“CD-Key 兑换入口”并点击“前往”。',
        '输入或粘贴兑换码确认，奖励将寄送至邮箱。',
      ],
    },
    en: {
      web: [
        'Copy the CDK from LumiCodeHub, then open the official Blablalink CDK portal.',
        'Sign in with the Level Infinite account linked to GODDESS OF VICTORY: NIKKE.',
        'Select your server, paste the CDK, and press Redeem.',
        'Rewards are delivered to your in-game Mailbox.',
      ],
      inGame: [
        'From the lobby, tap the Notice bell icon in the top-right corner.',
        'Scroll down to the CD-Key Redemption Portal banner and tap Go.',
        'Paste the code and confirm to receive rewards in Mail.',
      ],
    },
    ja: {
      web: [
        'LumiCodeHubでCDKをコピーし、Blablalink公式交換ページを開きます。',
        '『勝利の女神：NIKKE』と連携済みのLevel Infiniteアカウントでログインします。',
        'サーバーを選び、CDKを貼り付けて「交換」を押します。',
        '報酬はゲーム内メールに届きます。',
      ],
      inGame: [
        'ロビー右上の「お知らせ」ベルアイコンをタップします。',
        '「CD-Key交換所」のバナーを開きます。',
        'コードを入力して確定するとメールに報酬が届きます。',
      ],
    },
    ko: {
      web: [
        'LumiCodeHub에서 CDK를 복사한 뒤 Blablalink 공식 교환 페이지를 엽니다.',
        '《승리의 여신: 니케》와 연동된 Level Infinite 계정으로 로그인하세요.',
        '서버를 선택하고 CDK를 붙여넣어 교환 버튼을 누릅니다.',
        '보상은 게임 내 우편함으로 지급됩니다.',
      ],
      inGame: [
        '로비 우측 상단 공지(종) 아이콘을 누릅니다.',
        '「CD-Key 교환 포털」 배너를 찾아 이동합니다.',
        '코드를 입력해 확인하면 우편함으로 보상이 발송됩니다.',
      ],
    },
  },
  ba: {
    'yue-HK': {
      web: [
        '喺本站複製序號，然後打開 Nexon 官方序號兌換頁。',
        '揀選地區與伺服器，再輸入你遊戲內嘅「會員代碼」（可喺設定搵到）。',
        '貼上兌換序號並撳確認。',
        '登入《蔚藍檔案》打開信箱即可領取青輝石或物資。',
      ],
      inGame: [
        '打開右上角選單 →「帳號」→「序號」（部分裝置僅限 Android）。',
        '貼上兌換碼確認，獎勵就會寄去遊戲內信箱。',
      ],
    },
    'zh-HK': {
      web: [
        '於本站複製序號後，前往 Nexon 官方序號兌換網頁。',
        '選擇地區與伺服器，輸入遊戲內的「會員代碼」。',
        '貼上兌換序號並點擊確認兌換。',
        '返回《蔚藍檔案》遊戲信箱領取獎勵。',
      ],
      inGame: [
        '開啟右上角選單 →「帳號」→「序號」（iOS 請使用網頁兌換）。',
        '輸入兌換碼確認，獎勵將寄送至信箱。',
      ],
    },
    'zh-TW': {
      web: [
        '於本站複製序號後，前往 Nexon 官方序號兌換網頁。',
        '選擇地區與伺服器，輸入遊戲內的「會員代碼」。',
        '貼上兌換序號並點擊確認兌換。',
        '返回《蔚藍檔案》遊戲信箱領取獎勵。',
      ],
      inGame: [
        '開啟右上角選單 →「帳號」→「序號」（iOS 請使用網頁兌換）。',
        '輸入兌換碼確認，獎勵將寄送至信箱。',
      ],
    },
    'zh-CN': {
      web: [
        '在本站复制兑换码后，前往 Nexon 官方兑换网页。',
        '选择区域与服务器，输入游戏内的“会员代码”。',
        '粘贴兑换码并点击确认。',
        '返回《蔚蓝档案》游戏内邮箱领取奖励。',
      ],
      inGame: [
        '打开右上角菜单 → “账号” → “兑换码”（iOS 请使用网页版）。',
        '输入兑换码确认，奖励将发至邮箱。',
      ],
    },
    en: {
      web: [
        'Copy the coupon code and open the official Nexon Blue Archive coupon page.',
        'Select your region/server and enter your Member Code (found in Account settings).',
        'Paste the coupon code and submit.',
        'Claim your Pyroxenes and items from your in-game Mailbox.',
      ],
      inGame: [
        'Open Menu → Account → Coupon (Android/PC clients; iOS uses the web portal).',
        'Enter the code and confirm to deliver rewards to your Mail.',
      ],
    },
    ja: {
      web: [
        'コードをコピーし、Nexon公式クーポンページを開きます（グローバル版向け）。',
        '地域・サーバーを選択し、ゲーム内の「会員コード」を入力します。',
        'クーポンコードを貼り付けて送信します。',
        'ゲーム内メールボックスから報酬を受け取ります。',
      ],
      inGame: [
        'メニュー → アカウント → クーポン入力画面を開きます（iOSはWeb経由）。',
        'コードを入力して確定するとメールに届きます。',
      ],
    },
    ko: {
      web: [
        '쿠폰 코드를 복사하고 Nexon 공식 블루 아카이브 쿠폰 페이지를 엽니다.',
        '지역과 서버를 선택한 뒤 게임 내 회원코드를 입력하세요.',
        '쿠폰 번호를 붙여넣고 등록합니다.',
        '《블루 아카이브》 우편함에서 보상을 수령하세요.',
      ],
      inGame: [
        '메뉴 → 계정 → 쿠폰 입력으로 이동합니다 (iOS는 웹 페이지 이용).',
        '코드를 입력해 확인하면 우편함으로 지급됩니다.',
      ],
    },
  },
  re1999: {
    'yue-HK': {
      web: [],
      inGame: [
        '登入《重返未來：1999》進入主畫面。',
        '撳左下方「≡」選單按鈕 → 揀「設定」。',
        '喺「帳號」分頁搵到「兌換碼」，撳「前往」。',
        '貼上兌換碼確認，獎勵即時送到遊戲信箱。',
      ],
    },
    'zh-HK': {
      web: [],
      inGame: [
        '登入《重返未來：1999》並進入主畫面。',
        '點擊左下角「≡」選單按鈕 → 選擇「設定」。',
        '於「帳號」分頁找到「兌換碼」，點擊「前往」。',
        '貼上兌換碼並確認，獎勵將發放至遊戲信箱。',
      ],
    },
    'zh-TW': {
      web: [],
      inGame: [
        '登入《重返未來：1999》並進入主畫面。',
        '點擊左下角「≡」選單按鈕 → 選擇「設定」。',
        '在「帳號」分頁找到「兌換碼」，點擊「前往」。',
        '貼上兌換碼並確認，獎勵將發放至遊戲信箱。',
      ],
    },
    'zh-CN': {
      web: [],
      inGame: [
        '登录《重返未来：1999》进入主界面。',
        '点击左下角“≡”菜单按钮 → 选择“设置”。',
        '在“账号”页签找到“兑换码奖励”，点击“前往”。',
        '粘贴兑换码并确认，奖励会发放至游戏邮箱。',
      ],
    },
    en: {
      web: [],
      inGame: [
        'Launch Reverse: 1999 and head to the main screen.',
        'Tap the Menu button (bottom-left) → Settings.',
        'Open the Account tab and select Go next to Exchange Code Reward.',
        'Paste the code and confirm; rewards arrive instantly via Mail.',
      ],
    },
    ja: {
      web: [],
      inGame: [
        '『リバース：1999』にログインし、ホーム画面を開きます。',
        '左下のメニューボタン →「設定」を選択します。',
        '「アカウント」タブの「交換コード報酬」→「移動」を押します。',
        'コードを貼り付けて確定するとメールに報酬が届きます。',
      ],
    },
    ko: {
      web: [],
      inGame: [
        '《리버스: 1999》 메인 화면에서 좌측 하단 메뉴 버튼을 누릅니다.',
        '「설정」 → 「계정」 탭으로 이동합니다.',
        '「교환 코드 보상」 옆 「이동」 버튼을 클릭하세요.',
        '코드를 붙여넣고 확인하면 우편함으로 보상이 즉시 지급됩니다.',
      ],
    },
  },
  endfield: {
    'yue-HK': {
      web: [],
      inGame: [
        '登入《明日方舟：終末地》完成初期引導。',
        '打開終端選單（ESC 或右上角）→「設定」。',
        '喺「平台與帳號」分頁揀「兌換碼」。',
        '貼上兌換碼確認，獎勵會寄去遊戲內信箱。',
      ],
    },
    'zh-HK': {
      web: [],
      inGame: [
        '登入《明日方舟：終末地》並完成新手引導。',
        '開啟遊戲選單（ESC 或右上角）→「設定」。',
        '切換至「平台與帳號」分頁，點擊「兌換碼」。',
        '貼上兌換碼並確認，獎勵將發送至遊戲內信箱。',
      ],
    },
    'zh-TW': {
      web: [],
      inGame: [
        '登入《明日方舟：終末地》並完成新手引導。',
        '開啟遊戲選單（ESC 或右上角）→「設定」。',
        '切換至「平台與帳號」分頁，點擊「兌換碼」。',
        '貼上兌換碼並確認，獎勵將發送至遊戲內信箱。',
      ],
    },
    'zh-CN': {
      web: [],
      inGame: [
        '登录《明日方舟：终末地》并完成新手引导。',
        '打开菜单（ESC 或右上角）→ “设置”。',
        '切换至“平台与账号”页签，点击“兑换码”。',
        '粘贴兑换码并确认，奖励将发送至游戏内邮箱。',
      ],
    },
    en: {
      web: [],
      inGame: [
        'Launch Arknights: Endfield and open the main menu (ESC or top-right).',
        'Go to Settings → Platform & Account.',
        'Select Exchange Code, paste the code, and confirm.',
        'Claim your Oroberyl and supplies from your in-game Mail.',
      ],
    },
    ja: {
      web: [],
      inGame: [
        '『アークナイツ：エンドフィールド』でメニュー（ESCまたは右上）を開きます。',
        '「設定」→「プラットフォーム＆アカウント」タブを開きます。',
        '「交換コード」にコードを貼り付けて確定します。',
        'ゲーム内メールから報酬を受け取ります。',
      ],
    },
    ko: {
      web: [],
      inGame: [
        '《명일방주: 엔드필드》 메뉴(ESC 또는 우측 상단) → 설정으로 이동합니다.',
        '「플랫폼 및 계정」 탭에서 「교환 코드」를 선택하세요.',
        '코드를 붙여넣고 확인을 누릅니다.',
        '게임 내 우편함에서 보상을 수령하세요.',
      ],
    },
  },
  nikki: {
    'yue-HK': {
      web: [
        '喺本站複製兌換碼，再打開《無限暖暖》官方網頁兌換頁。',
        '登入 Infold 帳戶並揀啱伺服器同角色。',
        '貼上兌換碼撳「兌換」，獎勵就會寄去遊戲內美鴨梨信箱。',
      ],
      inGame: [
        '打開美鴨梨選單 →「設定」齒輪 →「其他」。',
        '揀「兌換碼」貼上並確認即可領獎。',
      ],
    },
    'zh-HK': {
      web: [
        '於本站複製兌換碼後，前往《無限暖暖》官方兌換網頁。',
        '登入 Infold 帳號並選擇伺服器與角色。',
        '貼上兌換碼並點擊兌換，獎勵將發送至遊戲內信箱。',
      ],
      inGame: [
        '開啟美鴨梨選單 →「設定」→「其他」。',
        '選擇「兌換碼」並貼上確認即可領取。',
      ],
    },
    'zh-TW': {
      web: [
        '於本站複製兌換碼後，前往《無限暖暖》官方兌換網頁。',
        '登入 Infold 帳號並選擇伺服器與角色。',
        '貼上兌換碼並點擊兌換，獎勵將發送至遊戲內信箱。',
      ],
      inGame: [
        '開啟美鴨梨選單 →「設定」→「其他」。',
        '選擇「兌換碼」並貼上確認即可領取。',
      ],
    },
    'zh-CN': {
      web: [
        '在本站复制兑换码后，前往《无限暖暖》官方兑换网页。',
        '登录叠纸/Infold 账号并选择服务器与角色。',
        '粘贴兑换码并点击兑换，奖励将发送至游戏内邮箱。',
      ],
      inGame: [
        '打开美鸭梨菜单 → “设置” → “其他”。',
        '选择“兑换码”并粘贴确认即可领取。',
      ],
    },
    en: {
      web: [
        'Copy the code and open the official Infinity Nikki redemption page.',
        'Sign in with your Infold account and select your server & stylist.',
        'Paste the code and press Redeem; rewards arrive in your in-game Mail.',
      ],
      inGame: [
        'Open the Pear-Pal menu → Settings (gear icon) → Other.',
        'Select Redeem Code, paste the code, and confirm.',
      ],
    },
    ja: {
      web: [
        'コードをコピーし、『インフィニティニッキ』公式交換ページを開きます。',
        'Infoldアカウントでログインし、サーバーとキャラクターを選択します。',
        'コードを貼り付けて確定するとゲーム内メールに届きます。',
      ],
      inGame: [
        'ビアリーメニュー →「設定」→「その他」を開きます。',
        '「交換コード」に貼り付けて確定します。',
      ],
    },
    ko: {
      web: [
        '코드를 복사하고 《인피니티 니키》 공식 교환 페이지를 엽니다.',
        'Infold 계정으로 로그인해 서버와 캐릭터를 선택합니다.',
        '코드를 붙여넣고 교환하면 우편함으로 보상이 지급됩니다.',
      ],
      inGame: [
        '피어팔 메뉴 → 설정 → 기타를 엽니다.',
        '「리딤코드」에 코드를 붙여넣고 확인하세요.',
      ],
    },
  },
  bd2: {
    'yue-HK': {
      web: [
        '喺本站複製序號，再打開官方 Pmang 兌換頁。',
        '輸入你喺遊戲內設定睇到嘅「暱稱」。',
        '貼上序號並撳「送出」，獎勵就會寄去遊戲內信箱。',
      ],
      inGame: [
        '打開主畫面右上角「其他」（Android/PC 可直接輸入；iOS 請用網頁兌換）。',
        '點「登錄優惠券」並貼上序號即可。',
      ],
    },
    'zh-HK': {
      web: [
        '於本站複製序號後，前往《棕色塵埃2》Pmang 官方兌換頁。',
        '輸入與遊戲角色相符的「暱稱」。',
        '貼上序號並點擊送出，獎勵將寄送至遊戲信箱。',
      ],
      inGame: [
        '於主畫面右上角開啟「其他」→「登錄優惠券」（iOS 請使用網頁版）。',
        '輸入或貼上序號並確認即可領取。',
      ],
    },
    'zh-TW': {
      web: [
        '於本站複製序號後，前往《棕色塵埃2》Pmang 官方兌換頁。',
        '輸入與遊戲角色相符的「暱稱」。',
        '貼上序號並點擊送出，獎勵將寄送至遊戲信箱。',
      ],
      inGame: [
        '於主畫面右上角開啟「其他」→「登錄優惠券」（iOS 請使用網頁版）。',
        '輸入或貼上序號並確認即可領取。',
      ],
    },
    'zh-CN': {
      web: [
        '在本站复制兑换码后，前往《棕色尘埃2》Pmang 官方兑换页。',
        '输入游戏内角色的“昵称”。',
        '粘贴兑换码并提交，奖励将发送至游戏邮箱。',
      ],
      inGame: [
        '在主界面右上角打开“其他” → “登录优惠券”（iOS 请使用网页版）。',
        '输入兑换码确认即可领取。',
      ],
    },
    en: {
      web: [
        'Copy the coupon code and open the official Brown Dust 2 Pmang portal.',
        'Enter your exact in-game Nickname.',
        'Paste the coupon code and hit Submit; rewards go to your Mailbox.',
      ],
      inGame: [
        'Open Etc (top-right) → Register Coupon (Android/PC; iOS uses the web portal).',
        'Paste the code and confirm to claim rewards via Mail.',
      ],
    },
    ja: {
      web: [
        'コードをコピーし、『ブラウンダスト2』公式クーポンページを開きます。',
        'ゲーム内のニックネームを正確に入力します。',
        'クーポンコードを貼り付けて送信するとメールに届きます。',
      ],
      inGame: [
        'ホーム右上の「その他」→「クーポン登録」を開きます（iOSはWeb経由）。',
        'コードを入力して確定します。',
      ],
    },
    ko: {
      web: [
        '코드를 복사하고 《브라운더스트2》 Pmang 공식 쿠폰 페이지를 엽니다.',
        '게임 내 닉네임을 정확히 입력하세요.',
        '쿠폰 코드를 붙여넣고 제출하면 우편함으로 지급됩니다.',
      ],
      inGame: [
        '홈 우측 상단 기타 → 쿠폰 등록을 엽니다 (iOS는 웹 페이지 이용).',
        '코드를 입력해 확인하세요.',
      ],
    },
  },
  gfl2: {
    'yue-HK': {
      web: [
        '喺本站複製兌換碼，再打開《少女前線2：追放》官方兌換頁。',
        '輸入你嘅指揮官 UID、貼上兌換碼同驗證碼。',
        '確認送出後，去遊戲內信箱領取坍塌晶條同物資。',
      ],
      inGame: [
        '喺艾莫號主畫面撳左下方角色頭像 →「設定」。',
        '揀右下角「兌換碼」貼上並確認即可。',
      ],
    },
    'zh-HK': {
      web: [
        '於本站複製兌換碼後，前往官方網頁兌換中心。',
        '輸入指揮官 UID、貼上兌換碼並完成驗證碼確認。',
        '獎勵將寄送至《少女前線2：追放》遊戲信箱。',
      ],
      inGame: [
        '在遊戲主畫面點擊左下角頭像 →「設定」。',
        '點擊「兌換碼」並貼上確認即可領獎。',
      ],
    },
    'zh-TW': {
      web: [
        '於本站複製兌換碼後，前往官方網頁兌換中心。',
        '輸入指揮官 UID、貼上兌換碼並完成驗證碼確認。',
        '獎勵將寄送至《少女前線2：追放》遊戲信箱。',
      ],
      inGame: [
        '在遊戲主畫面點擊左下角頭像 →「設定」。',
        '點擊「兌換碼」並貼上確認即可領獎。',
      ],
    },
    'zh-CN': {
      web: [
        '在本站复制兑换码后，前往官方网页兑换中心。',
        '输入指挥官 UID、粘贴兑换码并完成验证码确认。',
        '奖励将发放至《少女前线2：追放》游戏邮箱。',
      ],
      inGame: [
        '在游戏主界面点击左下角头像 → “设置”。',
        '点击“兑换码”并粘贴确认即可领奖。',
      ],
    },
    en: {
      web: [
        "Copy the code and open the official Girls' Frontline 2: Exilium redeem page.",
        'Enter your Commander UID, paste the code, and complete the captcha.',
        'Submit to send rewards directly to your in-game Mail.',
      ],
      inGame: [
        'Tap your profile avatar (bottom-left) → Settings (gear icon).',
        'Select Redeem Code, paste the code, and confirm.',
      ],
    },
    ja: {
      web: [
        'コードをコピーし、『ドールズフロントライン2：エクシリウム』公式交換ページを開きます。',
        '指揮官UID・交換コード・認証コードを入力します。',
        '送信後、ゲーム内メールから報酬を受け取ります。',
      ],
      inGame: [
        'ホーム左下のプロフィールアイコン →「設定」を開きます。',
        '「交換コード」に貼り付けて確定します。',
      ],
    },
    ko: {
      web: [
        '코드를 복사하고 《소녀전선2: 망명》 공식 교환 페이지를 엽니다.',
        '지휘관 UID와 교환 코드, 인증 번호를 입력하세요.',
        '제출 후 게임 내 우편함에서 보상을 수령하세요.',
      ],
      inGame: [
        '메인 화면 좌측 하단 프로필 → 설정으로 이동합니다.',
        '「교환 코드」에 코드를 붙여넣고 확인하세요.',
      ],
    },
  },
  azpr: {
    'yue-HK': {
      web: [],
      inGame: [
        '登入《藍色星原：旅謠》進入主世界後打開系統選單。',
        '進入「設定」→「帳號 / 其他」分頁。',
        '揀「兌換碼」，貼上兌換碼確認，再去信箱拎獎。',
      ],
    },
    'zh-HK': {
      web: [],
      inGame: [
        '登入《藍色星原：旅謠》後開啟遊戲主選單。',
        '進入「設定」→「帳號／其他」分頁。',
        '點擊「兌換碼」並貼上確認，獎勵將寄送至信箱。',
      ],
    },
    'zh-TW': {
      web: [],
      inGame: [
        '登入《藍色星原：旅謠》後開啟遊戲主選單。',
        '進入「設定」→「帳號／其他」分頁。',
        '點擊「兌換碼」並貼上確認，獎勵將寄送至信箱。',
      ],
    },
    'zh-CN': {
      web: [],
      inGame: [
        '登录《蓝色星原：旅谣》后打开游戏主菜单。',
        '进入“设置” → “账号/其他”页签。',
        '点击“兑换码”并粘贴确认，奖励将发送至邮箱。',
      ],
    },
    en: {
      web: [],
      inGame: [
        'Launch Azur Promilia and open the in-game menu.',
        'Navigate to Settings → Account / Other.',
        'Select Redeem Code, paste the code, and claim rewards from your Mail.',
      ],
    },
    ja: {
      web: [],
      inGame: [
        '『アズールプロミリア』にログインし、ゲーム内メニューを開きます。',
        '「設定」→「アカウント／その他」タブを選択します。',
        '「交換コード」にコードを貼り付けて確定し、メールで受け取ります。',
      ],
    },
    ko: {
      web: [],
      inGame: [
        '《아주르 프로밀리아》에 접속해 게임 내 메뉴를 엽니다.',
        '「설정」 → 「계정 / 기타」 탭으로 이동하세요.',
        '「교환 코드」에 붙여넣고 확인한 뒤 우편함에서 수령합니다.',
      ],
    },
  },
  nte: {
    'yue-HK': {
      web: [],
      inGame: [
        '登入《異環》，解鎖手機終端選單。',
        '撳入「設定」→「帳號 / 兌換碼」。',
        '貼上兌換碼確認，獎勵就會送到海特洛市遊戲信箱。',
      ],
    },
    'zh-HK': {
      web: [],
      inGame: [
        '登入《異環》並開啟遊戲內手機選單。',
        '前往「設定」→「帳號／兌換碼」。',
        '貼上兌換碼確認，獎勵將寄送至遊戲信箱。',
      ],
    },
    'zh-TW': {
      web: [],
      inGame: [
        '登入《異環》並開啟遊戲內手機選單。',
        '前往「設定」→「帳號／兌換碼」。',
        '貼上兌換碼確認，獎勵將寄送至遊戲信箱。',
      ],
    },
    'zh-CN': {
      web: [],
      inGame: [
        '登录《异环》并打开游戏内终端菜单。',
        '前往“设置” → “账号/兑换码”。',
        '粘贴兑换码确认，奖励将发送至游戏邮箱。',
      ],
    },
    en: {
      web: [],
      inGame: [
        'Launch Neverness to Everness and open the in-game terminal menu.',
        'Open Settings → Account / Redemption Code.',
        'Paste the code and confirm; rewards arrive via in-game Mail.',
      ],
    },
    ja: {
      web: [],
      inGame: [
        '『Neverness to Everness』でゲーム内端末メニューを開きます。',
        '「設定」→「アカウント／交換コード」を選択します。',
        'コードを貼り付けて確定するとメールに報酬が届きます。',
      ],
    },
    ko: {
      web: [],
      inGame: [
        '《이환 (NTE)》 게임 내 단말기 메뉴를 엽니다.',
        '「설정」 → 「계정 / 교환 코드」로 이동하세요.',
        '코드를 붙여넣고 확인하면 우편함으로 보상이 지급됩니다.',
      ],
    },
  },
  'silver-palace': {
    'yue-HK': {
      web: [
        '喺本站複製禮包碼，再撳「兌換」打開《白銀之城》官方禮包兌換頁。',
        '登入你嘅 Elementa 帳戶，揀好伺服器同角色。',
        '貼上禮包碼並撳「兌換」，反應結晶同獎勵會寄去遊戲信箱。',
      ],
      inGame: [
        '打開遊戲內選單 →「設定」→「帳號」。',
        '揀「兌換碼」貼上並確認即可喺信箱拎獎。',
      ],
    },
    'zh-HK': {
      web: [
        '於本站複製禮包碼後，前往《白銀之城》官方網頁兌換頁。',
        '登入 Elementa 帳號並選擇伺服器與角色。',
        '貼上禮包碼並確認兌換，獎勵將寄送至遊戲信箱。',
      ],
      inGame: [
        '開啟遊戲內選單 →「設定」→「帳號」。',
        '點擊「兌換碼」並貼上確認即可於信箱領取。',
      ],
    },
    'zh-TW': {
      web: [
        '於本站複製禮包碼後，前往《白銀之城》官方網頁兌換頁。',
        '登入 Elementa 帳號並選擇伺服器與角色。',
        '貼上禮包碼並確認兌換，獎勵將寄送至遊戲信箱。',
      ],
      inGame: [
        '開啟遊戲內選單 →「設定」→「帳號」。',
        '點擊「兌換碼」並貼上確認即可於信箱領取。',
      ],
    },
    'zh-CN': {
      web: [
        '在本站复制礼包码后，前往《白银之城》官方网页兑换页。',
        '登录 Elementa 账号并选择服务器与角色。',
        '粘贴礼包码并确认兑换，奖励将发送至游戏邮箱。',
      ],
      inGame: [
        '打开游戏内菜单 → “设置” → “账号”。',
        '点击“兑换码”并粘贴确认即可在邮箱领取。',
      ],
    },
    en: {
      web: [
        'Copy the code and open the official Silver Palace gift redemption portal.',
        'Sign in with your Elementa account and select your server & character.',
        'Paste the code and press Redeem; rewards arrive in your in-game Mail.',
      ],
      inGame: [
        'Open the main menu → Settings → Account.',
        'Select Redeem Code, paste the code, and confirm.',
      ],
    },
    ja: {
      web: [
        'コードをコピーし、『シルバーパレス』公式ギフト交換ページを開きます。',
        'Elementaアカウントでログインし、サーバーとキャラクターを選択します。',
        'コードを貼り付けて確定するとゲーム内メールに届きます。',
      ],
      inGame: [
        'ゲーム内メニュー →「設定」→「アカウント」を開きます。',
        '「交換コード」に貼り付けて確定します。',
      ],
    },
    ko: {
      web: [
        '코드를 복사하고 《실버 팰리스》 공식 기프트 교환 페이지를 엽니다.',
        'Elementa 계정으로 로그인해 서버와 캐릭터를 선택하세요.',
        '코드를 붙여넣고 교환하면 우편함으로 보상이 발송됩니다.',
      ],
      inGame: [
        '게임 내 메뉴 → 설정 → 계정으로 이동합니다.',
        '「교환 코드」에 붙여넣고 확인하세요.',
      ],
    },
  },
  ananta: {
    'yue-HK': {
      web: [
        '《無限大》定於 2027 年 1 月 15 日全球上線，目前仲未開放兌換碼系統。',
        '開服之後，本站會自動追蹤所有有效兌換碼同更新兌換教學。',
        '歡迎先去官方預約網站睇最新消息同預約獎勵。',
      ],
      inGame: [],
    },
    'zh-HK': {
      web: [
        '《無限大》預定 2027 年 1 月 15 日全球上線，目前尚未開放兌換碼系統。',
        '正式上線後，本站將自動追蹤所有有效兌換碼並更新兌換教學。',
        '歡迎先前往官方事前預約網站，留意最新消息與開服資訊。',
      ],
      inGame: [],
    },
    'zh-TW': {
      web: [
        '《無限大》預定 2027 年 1 月 15 日全球上線，目前尚未開放兌換碼系統。',
        '正式上線後，本站將自動追蹤所有有效兌換碼並更新兌換教學。',
        '歡迎先前往官方事前預約網站，掌握最新消息與開服資訊。',
      ],
      inGame: [],
    },
    'zh-CN': {
      web: [
        '《无限大》预定 2027 年 1 月 15 日全球上线，目前尚未开放兑换码系统。',
        '正式上线后，本站将自动追踪所有有效兑换码并更新兑换教程。',
        '欢迎先前往官方预约网站，关注最新消息与开服动态。',
      ],
      inGame: [],
    },
    en: {
      web: [
        'ANANTA is scheduled for a global launch on January 15, 2027; code redemption is not yet live.',
        'Automatic code tracking and official step-by-step guides will activate at launch.',
        'Visit the official pre-registration website for the latest updates and launch rewards.',
      ],
      inGame: [],
    },
    ja: {
      web: [
        '『無限大ANANTA』は2027年1月15日グローバル配信予定のため、交換コード機能はまだ開始していません。',
        '配信開始後、有効な交換コードの自動追跡と交換ガイドが有効になります。',
        '最新情報や事前登録の詳細は公式サイトをご覧ください。',
      ],
      inGame: [],
    },
    ko: {
      web: [
        '《무한대 ANANTA》는 2027년 1월 15일 글로벌 출시 예정으로, 아직 리딤코드 기능이 열리지 않았습니다.',
        '정식 출시와 함께 유효한 리딤코드 자동 추적 및 교환 안내가 활성화됩니다.',
        '공식 사전예약 사이트를 방문해 최신 소식과 출시 일정을 확인해 보세요.',
      ],
      inGame: [],
    },
  },
};
