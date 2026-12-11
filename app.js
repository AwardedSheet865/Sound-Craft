const i18n = {
      "zh-CN": {
        playModes: { none: "不循环（播完停止）", list: "列表循环", single: "单曲循环", shuffle: "乱序循环" },
        fabMainClosed: "选歌", fabMainOpen: "收起",
        fabSubSongs: "选歌与多队列", fabSubScan: "添加路径扫描", fabSubRestore: "一键母带修音", fabSubGuide: "语言与新手引导",
        fabOnMsg: "已开启一键母带修音（高频补全 + 底噪清理 + 曲目补全）", fabOffMsg: "已关闭一键母带修音",
        switchedTrack: (t) => `已切换单曲：${t}`,
        statusOffline: "离线 Hi-Fi", splashName: "声纹 SoundCraft",
        splashTagline: "本地无损播放与老音源修复<br/>把调音台装进单手拇指区",
        summaryHead: "本地音质，随时还原",
        splashNote1: "在声波曲线上直接标出底噪与高频丢失，一点即修",
        splashNote2: "常用按键全落在底部拇指热区，地铁单手盲操",
        splashNote3: "20 个独立歌单记住播放秒数，支持选歌与路径扫描",
        toPage2: "继续", splashFoot: "纯离线零广告 · 默认全部音效关闭",
        roleStepTag: "第 2 / 2 步", roleTitle: "你是萌新还是老手？",
        roleSub: "选择你的熟悉程度，为你匹配最合适的上手方式（随时可跳过）",
        noviceTitle: "我是萌新 · 需要界面引导", noviceBadge: "4 步圈画指引",
        noviceDesc: "在主界面逐一圈出声波体检、右下角快捷菜单、专业调音与歌单入口。",
        veteranTitle: "我是老手 · 直接进主界面", veteranBadge: "零打扰直达",
        veteranDesc: "跳过新手教程，立刻进入全功能默认关闭的极简声波修音主界面。",
        backToPage1: "← 返回上一页", tourSkip: "跳过引导", tourNext: "下一步", tourDone: "开始使用",
        tourSteps: [
          { t: "实时声波体检", d: "老音源的底噪红点 (!) 与高频缺失区 (?) 直接画在曲线上，点标点即可查看原因。" },
          { t: "右下角快捷功能键", d: "大拇指轻点右下角「选歌」，可展开选歌、路径扫描、一键修音与语言切换。" },
          { t: "专业调音与双语歌词", d: "点「专业调音」展开竖向 5 段 EQ，点「双语歌词」切换对照歌词，无需翻深层菜单。" },
          { t: "20 队列歌单与路径扫描", d: "点底部歌单栏即可切换 20 个独立歌单并点选单曲，也能在底部直接扫描本地文件夹。" }
        ],
        appTitle: "声波修音", proBtn: "专业调音", lyricsBtn: "双语歌词",
        rawArtist: "未知歌手 · 点下方「曲目补全」修复",
        fixedTitle: "Love Poem (母带修复版)", fixedArtist: "IU (아이유) · 实体 CD 抓轨",
        rawBadge: "128kbps 老音源 · 高频受损", restoredBadge: "母带级还原 · 24bit/96kHz",
        scanningBadge: "正在匹配声纹与高清封面...",
        clinicTitleSpectrum: "实时声波体检", clinicTitleLyrics: "实时双语歌词",
        statusRaw: "原声未处理", statusHighOnly: "高频已补齐", statusDenoiseOnly: "底噪已清理", statusAllFixed: "母带已还原",
        legendNoise: "底噪爆音", legendHigh: "高频缺失", legendRight: "点标点查看详情",
        tipDefault: "检测到 2 处老音源损伤：底噪爆音 (-42dB) 与 >12kHz 高频缺失。",
        tipHighOnly: ">12kHz 高频细节已补齐；可点「底噪清理」消除左侧红点杂音。",
        tipDenoiseOnly: "老录音底噪与爆音已清理；可点「高频补全」恢复通透泛音。",
        tipAllFixed: "高频补全与底噪清理均已开启，当前为母带级温润声场。",
        tipPinNoise: "底噪与爆音：早期录音低频存在 -42dB 杂音，点「底噪清理」即可消除。",
        tipPinHigh: "高频丢失：压缩切掉了 12kHz 以上泛音，点「高频补全」实时恢复。",
        proEqTitle: "专业五段调音", dacTag: "USB DAC 预设已匹配",
        vocalCool: "清亮", vocalWarm: "温润", vocalZero: "人声冷暖 · 0",
        vocalWarmVal: (v) => `温润 +${v}`, vocalCoolVal: (v) => `清亮 ${v}`,
        chipSpectrum: "高频补全", chipDenoise: "底噪清理", chipAutoTag: "曲目补全",
        queueDockSub: "20 队列断点记忆 · 点击选歌",
        sheetTitle: "歌单队列与曲目选择", queueTabsLabel: "切换独立队列", queueCountHint: "共 20 队列",
        scanBoxLabel: "添加本地路径扫描", scanDoneMsg: (path) => `扫描完成：已添加 ${path} (36首无损)`,
        shortAudioLabel: "自动隐藏 <30s 短语音 / 铃声 (2条)", insertNext: "插播", unfiltered: "未过滤",
        lyricSub: ["似乎有人正在为谁默默祈祷", "屏息写下的情诗仿佛低声回响", "愿它清晰飞向你身边，不迟一分抵达"],
        qTabs: ["早高峰通勤", "母带试音", "CD 典藏"],
        qNames: ["队列 1 · 早高峰通勤歌单", "队列 2 · 录音室母带试音", "队列 3 · 实体 CD 典藏"]
      },
      "zh-TW": {
        playModes: { none: "不循環（播完停止）", list: "列表循環", single: "單曲循環", shuffle: "亂序循環" },
        fabMainClosed: "選歌", fabMainOpen: "收起",
        fabSubSongs: "選歌與多佇列", fabSubScan: "添加路徑掃描", fabSubRestore: "一鍵母帶修音", fabSubGuide: "語言與新手引導",
        fabOnMsg: "已開啟一鍵母帶修音", fabOffMsg: "已關閉一鍵母帶修音",
        switchedTrack: (t) => `已切換單曲：${t}`,
        statusOffline: "離線 Hi-Fi", splashName: "聲紋 SoundCraft",
        splashTagline: "本地無損播放與老音源修復<br/>把調音台裝進單手拇指區",
        summaryHead: "本地音質，隨時還原",
        splashNote1: "在聲波曲線上直接標出底噪與高頻遺失，一點即修",
        splashNote2: "常用按鍵全落在底部拇指熱區，通勤單手盲操",
        splashNote3: "20 個獨立歌單記住播放秒數，支援選歌與路徑掃描",
        toPage2: "繼續", splashFoot: "純離線零廣告 · 預設全部音效關閉",
        roleStepTag: "第 2 / 2 步", roleTitle: "你是萌新還是老手？",
        roleSub: "選擇你的熟悉程度，為你匹配最合適的上手方式（隨時可跳過）",
        noviceTitle: "我是萌新 · 需要介面引導", noviceBadge: "4 步圈畫指引",
        noviceDesc: "在主介面逐一圈出聲波體檢、右下角快捷選單、專業調音與歌單入口。",
        veteranTitle: "我是老手 · 直接進主介面", veteranBadge: "零打擾直達",
        veteranDesc: "跳過新手教學，立刻進入全功能預設關閉的極簡聲波修音主介面。",
        backToPage1: "← 返回上一頁", tourSkip: "跳過引導", tourNext: "下一步", tourDone: "開始使用",
        tourSteps: [
          { t: "即時聲波體檢", d: "老音源的底噪紅點 (!) 與高頻遺失區 (?) 直接畫在曲線上。" },
          { t: "右下角快捷功能鍵", d: "輕點右下角「選歌」，可展開選歌、路徑掃描、一鍵修音與語言切換。" },
          { t: "專業調音與雙語歌詞", d: "點「專業調音」展開豎向 5 段 EQ，點「雙語歌詞」切換對照歌詞。" },
          { t: "20 佇列歌單與路徑掃描", d: "點底部歌單欄即可切換 20 個獨立歌單並點選單曲，底部支援路徑掃描。" }
        ],
        appTitle: "聲波修音", proBtn: "專業調音", lyricsBtn: "雙語歌詞",
        rawArtist: "未知歌手 · 點下方「曲目補全」修復",
        fixedTitle: "Love Poem (母帶修復版)", fixedArtist: "IU (아이유) · 實體 CD 抓軌",
        rawBadge: "128kbps 老音源 · 高頻受損", restoredBadge: "母帶級還原 · 24bit/96kHz",
        scanningBadge: "正在比對聲紋與高畫質封面...",
        clinicTitleSpectrum: "即時聲波體檢", clinicTitleLyrics: "即時雙語歌詞",
        statusRaw: "原聲未處理", statusHighOnly: "高頻已補齊", statusDenoiseOnly: "底噪已清理", statusAllFixed: "母帶已還原",
        legendNoise: "底噪爆音", legendHigh: "高頻遺失", legendRight: "點標點看詳情",
        tipDefault: "偵測到 2 處老音源損傷：底噪爆音 (-42dB) 與 >12kHz 高頻遺失。",
        tipHighOnly: ">12kHz 高頻細節已補齊；可點「底噪清理」消除左側紅點雜音。",
        tipDenoiseOnly: "老錄音底噪與爆音已清理；可點「高頻補全」恢復通透泛音。",
        tipAllFixed: "高頻補全與底噪清理皆已開啟，目前為母帶級溫潤聲場。",
        tipPinNoise: "底噪與爆音：早期錄音低頻存在 -42dB 雜音，點「底噪清理」即可消除。",
        tipPinHigh: "高頻遺失：壓縮切掉了 12kHz 以上泛音，點「高頻補全」即時恢復。",
        proEqTitle: "專業五段調音", dacTag: "USB DAC 預設已匹配",
        vocalCool: "清亮", vocalWarm: "溫潤", vocalZero: "人聲冷暖 · 0",
        vocalWarmVal: (v) => `溫潤 +${v}`, vocalCoolVal: (v) => `清亮 ${v}`,
        chipSpectrum: "高頻補全", chipDenoise: "底噪清理", chipAutoTag: "曲目補全",
        queueDockSub: "20 佇列斷點記憶 · 點擊選歌",
        sheetTitle: "歌單佇列與曲目選擇", queueTabsLabel: "切換獨立佇列", queueCountHint: "共 20 佇列",
        scanBoxLabel: "添加本地路徑掃描", scanDoneMsg: (path) => `掃描完成：已加入 ${path} (36首無損)`,
        shortAudioLabel: "自動隱藏 <30s 短語音 / 鈴聲 (2筆)", insertNext: "插播", unfiltered: "未過濾",
        lyricSub: ["似乎有人正在為誰默默祈禱", "屏息寫下的情詩彷彿低聲迴響", "願它清晰飛向你身邊，不遲一分抵達"],
        qTabs: ["早高峰通勤", "母帶試音", "CD 典藏"],
        qNames: ["佇列 1 · 早高峰通勤歌單", "佇列 2 · 錄音室母帶試音", "佇列 3 · 實體 CD 典藏"]
      },
      "ja": {
        playModes: { none: "ループなし", list: "リストリピート", single: "1曲リピート", shuffle: "シャッフル再生" },
        fabMainClosed: "選曲", fabMainOpen: "閉じる",
        fabSubSongs: "選曲＆20キュー", fabSubScan: "フォルダスキャン", fabSubRestore: "一括マスター修復", fabSubGuide: "言語＆ガイド",
        fabOnMsg: "一括マスター修復をONにしました", fabOffMsg: "一括マスター修復をOFFにしました",
        switchedTrack: (t) => `再生曲を変更: ${t}`,
        statusOffline: "オフライン Hi-Fi", splashName: "SoundCraft",
        splashTagline: "ローカル高音質再生＆旧音源リマスター<br/>親指ひとつで届くスタジオ音場",
        summaryHead: "ローカル音源をいつでも復元",
        splashNote1: "波形上でノイズと高域欠損を可視化、ワンタップで修復",
        splashNote2: "主要操作を下部45%の親指エリアに集約、片手で快適",
        splashNote3: "20独立キュー記憶・曲選択・フォルダスキャン対応",
        toPage2: "次へ", splashFoot: "完全オフライン・広告なし・初期状態は全OFF",
        roleStepTag: "ステップ 2 / 2", roleTitle: "初めて使いますか？",
        roleSub: "使い慣れに合わせてモードを選べます（いつでもスキップ可能）",
        noviceTitle: "初心者 · 画面ガイドを見る", noviceBadge: "4ステップ案内",
        noviceDesc: "波形診断・右下ショートカット・Pro調音・キューを順番にご案内します。",
        veteranTitle: "上級者 · そのまま再生画面へ", veteranBadge: "すぐ開始",
        veteranDesc: "ガイドをスキップして全エフェクトOFFのメイン画面へ直接入ります。",
        backToPage1: "← 戻る", tourSkip: "スキップ", tourNext: "次へ", tourDone: "使い始める",
        tourSteps: [
          { t: "波形ヘルス診断", d: "旧音源のノイズ(!)と高域欠損(?)を波形曲線上に直接表示します。" },
          { t: "右下のクイック機能ボタン", d: "右下の「選曲」をタップすると、選曲・スキャン・一括修復・言語切替が開きます。" },
          { t: "Pro調音＆バイリンガル歌詞", d: "上部ボタンから縦型5バンドEQや歌詞へワンタップ切替。" },
          { t: "20キュー＆フォルダスキャン", d: "下部バーからタブで曲を選び、右下の「+」でローカルフォルダをスキャン。" }
        ],
        appTitle: "波形診断", proBtn: "Pro調音", lyricsBtn: "歌詞",
        rawArtist: "不明なアーティスト・下の「曲名補完」で修復",
        fixedTitle: "Love Poem (リマスター版)", fixedArtist: "IU (아이유) · CD リッピング",
        rawBadge: "128kbps 旧音源・高域欠損", restoredBadge: "マスター復元・24bit/96kHz",
        scanningBadge: "音声指紋とジャケットを照合中...",
        clinicTitleSpectrum: "リアルタイム波形診断", clinicTitleLyrics: "リアルタイム歌詞",
        statusRaw: "原音（未処理）", statusHighOnly: "高域補完済み", statusDenoiseOnly: "ノイズ低減済み", statusAllFixed: "マスター復元",
        legendNoise: "ノイズ", legendHigh: "高域欠損", legendRight: "点をタップ",
        tipDefault: "2箇所の劣化を検出：底ノイズ(-42dB) と 12kHz以上の高域欠損。",
        tipHighOnly: "12kHz以上の倍音を補完済み。「ノイズ低減」で左の雑音も除去できます。",
        tipDenoiseOnly: "旧録音の雑音を除去済み。「高域補完」で抜けの良い高音を復元できます。",
        tipAllFixed: "高域補完とノイズ低減が有効です。温かみのあるスタジオ音場です。",
        tipPinNoise: "底ノイズ：初期録音特有の-42dB雑音。「ノイズ低減」で滑らかに除去。",
        tipPinHigh: "高域欠損：圧縮で失われた12kHz以上の倍音。「高域補完」で復元。",
        proEqTitle: "5バンド EQ (Pro)", dacTag: "USB DAC プリセット適用",
        vocalCool: "クリア", vocalWarm: "ウォーム", vocalZero: "ボーカル温度 · 0",
        vocalWarmVal: (v) => `ウォーム +${v}`, vocalCoolVal: (v) => `クリア ${v}`,
        chipSpectrum: "高域補完", chipDenoise: "ノイズ低減", chipAutoTag: "曲名補完",
        queueDockSub: "20キュー記憶・タップで選曲",
        sheetTitle: "キュー＆曲選択", queueTabsLabel: "キュー切替", queueCountHint: "全 20 キュー",
        scanBoxLabel: "ローカルパスを追加スキャン", scanDoneMsg: (path) => `スキャン完了: ${path} (36曲追加)`,
        shortAudioLabel: "30秒未満の音声・着信音を隠す (2件)", insertNext: "次に再生", unfiltered: "未除外",
        lyricSub: ["誰かのために誰かが祈っているみたい", "息をひそめて書いた恋の詩が低く響く", "あなたのもとへ鮮やかに届きますように"],
        qTabs: ["通勤リスト", "マスター試聴", "CD 典蔵"],
        qNames: ["キュー 1 · 通勤プレイリスト", "キュー 2 · マスター試聴庫", "キュー 3 · CD コレクション"]
      },
      "ko": {
        playModes: { none: "반복 없음", list: "목록 반복", single: "한 곡 반복", shuffle: "무작위 반복" },
        fabMainClosed: "곡선택", fabMainOpen: "닫기",
        fabSubSongs: "곡 선택 · 멀티 큐", fabSubScan: "폴더 경로 스캔", fabSubRestore: "원클릭 마스터 복원", fabSubGuide: "언어 · 가이드",
        fabOnMsg: "원클릭 마스터 복원 켜짐", fabOffMsg: "원클릭 마스터 복원 꺼짐",
        switchedTrack: (t) => `선택된 곡: ${t}`,
        statusOffline: "오프라인 Hi-Fi", splashName: "사운드크래프트",
        splashTagline: "로컬 무손실 재생 & 구형 음원 복원<br/>한 손 엄지 영역에 담은 스튜디오 사운드",
        summaryHead: "로컬 음질, 언제든 원음 복원",
        splashNote1: "파형 위에서 노이즈와 고음 손실 위치를 바로 확인하고 복원",
        splashNote2: "핵심 조작을 하단 45% 엄지 핫존에 배치해 한 손으로도 쾌적",
        splashNote3: "20개 독립 큐 초단위 기억 · 곡 선택 및 폴더 스캔 지원",
        toPage2: "계속하기", splashFoot: "완전 오프라인·무광고 · 초기 상태 전체 OFF",
        roleStepTag: "2 / 2 단계", roleTitle: "처음이신가요, 익숙하신가요?",
        roleSub: "사용 경험에 맞춰 안내를 제공합니다 (언제든 건너뛸 수 있어요)",
        noviceTitle: "입문자 · 화면 가이드 보기", noviceBadge: "4단계 강조 안내",
        noviceDesc: "파형 진단, 우하단 빠른 메뉴, 프로 EQ, 멀티 큐를 하나씩 짚어드립니다.",
        veteranTitle: "숙련자 · 바로 메인 화면으로", veteranBadge: "바로 시작",
        veteranDesc: "가이드를 건너뛰고 모든 효과가 OFF인 메인 화면으로 즉시 이동합니다.",
        backToPage1: "← 이전으로", tourSkip: "건너뛰기", tourNext: "다음", tourDone: "시작하기",
        tourSteps: [
          { t: "실시간 파형 진단", d: "구형 음원의 바닥 노이즈(!)와 고음 손실(?) 구간을 곡선 위에 직접 표시합니다." },
          { t: "우하단 빠른 기능 버튼", d: "우하단 '곡선택'을 탭하면 곡 선택·폴더 스캔·원클릭 복원·언어 설정이 열립니다." },
          { t: "프로 튜닝 & 실시간 가사", d: "상단 버튼으로 세로형 5밴드 EQ와 실시간 가사를 원클릭 전환합니다." },
          { t: "20 멀티 큐 & 폴더 스캔", d: "하단 바에서 탭으로 곡을 고르고 우하단 '+' 버튼으로 로컬 폴더를 스캔하세요." }
        ],
        appTitle: "파형 진단", proBtn: "Pro 튜닝", lyricsBtn: "가사",
        rawArtist: "알 수 없는 아티스트 · 아래 '곡명 보정' 탭",
        fixedTitle: "Love Poem (마스터 복원)", fixedArtist: "IU (아이유) · 실물 CD 리핑",
        rawBadge: "128kbps 구형 음원 · 고음 손실", restoredBadge: "마스터 복원 · 24bit/96kHz",
        scanningBadge: "음원 지문 및 고화질 커버 매칭 중...",
        clinicTitleSpectrum: "실시간 파형 진단", clinicTitleLyrics: "실시간 이중 가사",
        statusRaw: "원음 (미적용)", statusHighOnly: "고음 복원됨", statusDenoiseOnly: "노이즈 제거됨", statusAllFixed: "마스터 복원",
        legendNoise: "노이즈", legendHigh: "고음 손실", legendRight: "핀 탭하여 확인",
        tipDefault: "구형 음원 손상 2곳 감지: 바닥 노이즈(-42dB) 및 12kHz+ 고음 손실.",
        tipHighOnly: "12kHz+ 고음 배음 복원 완료. '노이즈 제거'로 좌측 잡음도 없앨 수 있습니다.",
        tipDenoiseOnly: "바닥 노이즈와 파열음 억제 완료. '고음 복원'으로 선명한 고음을 채워보세요.",
        tipAllFixed: "고음 복원과 노이즈 억제가 모두 켜져 스튜디오 마스터 음질로 재생됩니다.",
        tipPinNoise: "바닥 노이즈: 구형 녹음 특유의 -42dB 잡음. '노이즈 제거'로 부드럽게 억제.",
        tipPinHigh: "고음 손실: 압축으로 잘린 12kHz 이상 배음. '고음 복원'으로 실시간 보강.",
        proEqTitle: "프로 5밴드 EQ", dacTag: "USB DAC 프리셋 연결",
        vocalCool: "선명하게", vocalWarm: "따뜻하게", vocalZero: "보컬 음색 · 0",
        vocalWarmVal: (v) => `온기 +${v}`, vocalCoolVal: (v) => `선명 ${v}`,
        chipSpectrum: "고음 복원", chipDenoise: "노이즈 제거", chipAutoTag: "곡명 보정",
        queueDockSub: "20 멀티 큐 기억 · 탭하여 곡 선택",
        sheetTitle: "멀티 큐 및 곡 선택", queueTabsLabel: "독립 큐 전환", queueCountHint: "총 20 큐",
        scanBoxLabel: "로컬 폴더 경로 스캔", scanDoneMsg: (path) => `스캔 완료: ${path} (36곡 추가됨)`,
        shortAudioLabel: "30초 미만 짧은 음성·벨소리 숨김 (2개)", insertNext: "예약", unfiltered: "표시 중",
        lyricSub: ["누군가의 기도가 닿기를 바라며", "낮게 울려 퍼지는 사랑의 시", "늦지 않게 네 자리에 선명히 닿기를"],
        qTabs: ["출근길 플리", "마스터 시음", "CD 아카이브"],
        qNames: ["큐 1 · 출근길 지하철 플리", "큐 2 · 스튜디오 마스터 음원", "큐 3 · 실물 CD 아카이브"]
      },
      "en": {
        playModes: { none: "No Loop", list: "List Loop", single: "Repeat One", shuffle: "Shuffle Loop" },
        fabMainClosed: "Library", fabMainOpen: "Close",
        fabSubSongs: "Songs & Queues", fabSubScan: "Scan Folder", fabSubRestore: "One-Tap Restore", fabSubGuide: "Language & Tour",
        fabOnMsg: "One-Tap Master Restore ON", fabOffMsg: "One-Tap Master Restore OFF",
        switchedTrack: (t) => `Selected: ${t}`,
        statusOffline: "Offline Hi-Fi", splashName: "SoundCraft",
        splashTagline: "Lossless Local Player & Tape Restoration<br/>Studio tuning inside your thumb zone",
        summaryHead: "Studio sound, restored anytime",
        splashNote1: "Pinpoint tape hiss & high-frequency loss directly on the curve",
        splashNote2: "Every core control sits in the bottom 45% one-handed thumb zone",
        splashNote3: "20 queues remember timestamps + song picker & folder scan",
        toPage2: "Continue", splashFoot: "100% offline, zero ads · All effects start OFF",
        roleStepTag: "Step 2 / 2", roleTitle: "New here or audiophile?",
        roleSub: "Pick your comfort level — you can skip the walkthrough anytime.",
        noviceTitle: "I'm New · Guided Tour", noviceBadge: "4-Step Spotlight",
        noviceDesc: "Highlights audio health, quick menu, Pro EQ, and queues in 15 seconds.",
        veteranTitle: "Experienced · Jump Right In", veteranBadge: "Direct Entry",
        veteranDesc: "Skip the tour and head straight into the clean, all-OFF main player.",
        backToPage1: "← Back", tourSkip: "Skip", tourNext: "Next", tourDone: "Start",
        tourSteps: [
          { t: "Live Audio Health", d: "Noise spikes (!) and rolled-off highs (?) are marked right on the curve." },
          { t: "Bottom-Right Quick Menu", d: "Tap Library at bottom-right for song picker, folder scan, auto-fix & language." },
          { t: "Pro EQ & Synced Lyrics", d: "Expand the vertical 5-band Pro EQ or switch to bilingual lyrics in one tap." },
          { t: "20 Queues & Folder Scan", d: "Switch queue tabs to pick any track, or tap '+' below to scan local folders." }
        ],
        appTitle: "Spectrum", proBtn: "Pro EQ", lyricsBtn: "Lyrics",
        rawArtist: "Unknown Artist · Tap Auto-Tag below",
        fixedTitle: "Love Poem (Master Restored)", fixedArtist: "IU (아이유) · CD Rip Lossless",
        rawBadge: "128kbps Vintage · Highs Rolled Off", restoredBadge: "Master Restored · 24bit/96kHz",
        scanningBadge: "Matching acoustic fingerprint...",
        clinicTitleSpectrum: "Audio Health", clinicTitleLyrics: "Synced Lyrics",
        statusRaw: "Raw Bypass", statusHighOnly: "Highs Restored", statusDenoiseOnly: "Denoised", statusAllFixed: "Master Restored",
        legendNoise: "Noise", legendHigh: "High Loss", legendRight: "Tap pins",
        tipDefault: "2 vintage defects found: floor hiss (-42dB) & >12kHz high-end roll-off.",
        tipHighOnly: ">12kHz harmonics restored. Tap Denoise to clear the left noise spike.",
        tipDenoiseOnly: "Tape hiss & clipping suppressed. Tap Hi-Res AI to rebuild lost highs.",
        tipAllFixed: "Hi-Res AI & Denoise active — studio master warmth restored.",
        tipPinNoise: "Floor Hiss: -42dB vintage noise spike. Toggle Denoise to clean it.",
        tipPinHigh: "High Roll-Off: >12kHz detail lost in MP3. Toggle Hi-Res AI to restore.",
        proEqTitle: "5-Band Pro EQ", dacTag: "USB DAC Preset",
        vocalCool: "Crisp", vocalWarm: "Warm", vocalZero: "Vocal Tone · 0",
        vocalWarmVal: (v) => `Warm +${v}`, vocalCoolVal: (v) => `Crisp ${v}`,
        chipSpectrum: "Hi-Res AI", chipDenoise: "Denoise", chipAutoTag: "Auto-Tag",
        queueDockSub: "20 Queue Memory · Tap to pick",
        sheetTitle: "Queues & Song Picker", queueTabsLabel: "Switch Queue", queueCountHint: "20 Queues",
        scanBoxLabel: "Scan Local Folder Path", scanDoneMsg: (path) => `Scanned ${path} (36 tracks added)`,
        shortAudioLabel: "Hide <30s voice notes & ringtones (2)", insertNext: "Next", unfiltered: "Shown",
        lyricSub: ["Someone seems to be praying for someone", "A quiet love poem echoes softly", "May it reach you clearly, right on time"],
        qTabs: ["Commute", "Studio FLAC", "CD Archive"],
        qNames: ["Queue 1 · Subway Commute", "Queue 2 · Studio Master FLAC", "Queue 3 · Physical CD Archive"]
      }
    };

    const initialQueues = () => [
      {
        id: 0, folder: "/Storage/Commute_Offline/", savedSec: 84, customTab: null, customName: null,
        songs: [
          { rawTitle: "04_알수없는트랙(乱码).mp3", fixedTitle: "Love Poem (母带修复版)", fixedArtist: "IU (아이유) · 实体 CD 抓轨", fmt: "MP3 128k", dur: 258 },
          { rawTitle: "02_NewJeans_Ditto_old.mp3", fixedTitle: "Ditto (无损典藏版)", fixedArtist: "NewJeans · 24bit 母带修复", fmt: "MP3 192k", dur: 186 },
          { rawTitle: "07_Subway_English_Unit4.mp3", fixedTitle: "BBC 地铁通勤听力 Unit 4", fixedArtist: "Offline Podcast · 人声清晰", fmt: "MP3 160k", dur: 312 }
        ]
      },
      {
        id: 1, folder: "/Storage/Lossless_FLAC/", savedSec: 248, customTab: null, customName: null,
        songs: [
          { rawTitle: "01_Hotel_California_Live.flac", fixedTitle: "Hotel California (1994 Live)", fixedArtist: "Eagles · 24bit/96kHz FLAC", fmt: "FLAC 24b", dur: 432 },
          { rawTitle: "03_Ferry_Cross_Master.flac", fixedTitle: "渡口 (母带试音版)", fixedArtist: "蔡琴 · 录音室原始母带", fmt: "FLAC 24b", dur: 274 },
          { rawTitle: "05_Blue_In_Green_Tape.flac", fixedTitle: "Blue in Green (Analog Tape)", fixedArtist: "Miles Davis · 模拟磁带抓轨", fmt: "FLAC 24b", dur: 337 }
        ]
      },
      {
        id: 2, folder: "/Storage/Old_CD_Rips/", savedSec: 92, customTab: null, customName: null,
        songs: [
          { rawTitle: "CD_Rip_09_Sym9_Old.dsf", fixedTitle: "贝多芬第九交响曲 (古典母带)", fixedArtist: "柏林爱乐乐团 · 实体 CD 典藏", fmt: "DSF 1bit", dur: 520 },
          { rawTitle: "1984_CityPop_Track03_乱码.mp3", fixedTitle: "Plastic Love (1984 实体唱片)", fixedArtist: "竹内玛莉亚 · 早期黑胶抓轨", fmt: "MP3 128k", dur: 294 },
          { rawTitle: "OST_Spirited_Away_Rip.flac", fixedTitle: "あの夏へ (千与千寻原声)", fixedArtist: "久石让 · 实体 CD 整轨分轨", fmt: "FLAC 16b", dur: 249 }
        ]
      }
    ];

    let queues = initialQueues();

    const defaultState = (onboardPage = 1, lang = "zh-CN") => ({
      lang, onboardPage, tourStep: -1, fabMenuOpen: false,
      isPlaying: false, aiSpectrumRestore: false, denoiseAntiClip: false, aiAutoTagFixed: false,
      proMode: false, lyricsOpen: false, isFavorited: false, playMode: "none",
      vocalWarmth: 0, queueSheetOpen: false, filterShortAudio: false,
      activeQueueId: 0, viewingQueueId: 0, activeSongIdx: 0, currentSec: 84,
      eqBands: [0, 0, 0, 0, 0], pinHint: null, animPhase: 0
    });

    let state = defaultState(1, "zh-CN");
    let playTimer = null;
    let snackTimer = null;
    let mainEnterTimer = null;

    // Smooth Acoustic Wave & Organic Motion Physics State
    const waveMotion = {
      bloom: 0,           // 0.0 = flat horizontal baseline -> 1.0 = full acoustic wave (used on screen entry)
      playEnergy: 0,      // 0.0 = calm resting curve -> 1.0 = full energetic playback wave (continuous)
      wakePulse: 1,       // 0.0 -> 1.0 smooth left-to-right energy ripple when pressing Play or switching tracks
      restoreMix: 0,      // smooth interpolation for High-Freq Restore (>12kHz lift)
      denoiseMix: 0,      // smooth interpolation for Denoise smoothing
      vocalMix: 0,        // smooth interpolation for Vocal Warmth
      eqMix: [0, 0, 0, 0, 0],
      lastFrameTs: 0
    };

    function triggerWaveBloom(withMainEnter = false) {
      waveMotion.bloom = 0;
      if (withMainEnter && phoneShell) {
        phoneShell.classList.remove("main-enter");
        void phoneShell.offsetWidth;
        phoneShell.classList.add("main-enter");
        if (mainEnterTimer) clearTimeout(mainEnterTimer);
        mainEnterTimer = setTimeout(() => phoneShell.classList.remove("main-enter"), 650);
      }
    }

    // Continuous wake-up ripple (NEVER snaps existing waveform back to flat 0)
    function triggerWaveWake() {
      waveMotion.wakePulse = 0;
    }

    // DOM References
    const modeDemoBtn = document.getElementById("modeDemoBtn");
    const modeCanvasBtn = document.getElementById("modeCanvasBtn");
    const goSplashBtn = document.getElementById("goSplashBtn");
    const demoWorkspace = document.getElementById("demoWorkspace");
    const nineBoard = document.getElementById("nineBoard");
    const phoneShell = document.getElementById("phoneShell");
    const splashPage1 = document.getElementById("splashPage1");
    const splashPage2 = document.getElementById("splashPage2");
    const toPage2Btn = document.getElementById("toPage2Btn");
    const backToPage1Btn = document.getElementById("backToPage1Btn");
    const pickNoviceBtn = document.getElementById("pickNoviceBtn");
    const pickVeteranBtn = document.getElementById("pickVeteranBtn");
    const tourOverlay = document.getElementById("tourOverlay");
    const tourRing = document.getElementById("tourRing");
    const tourCard = document.getElementById("tourCard");
    const tourStepBadge = document.getElementById("tourStepBadge");
    const tourTitle = document.getElementById("tourTitle");
    const tourDesc = document.getElementById("tourDesc");
    const tourSkipBtn = document.getElementById("tourSkipBtn");
    const tourNextBtn = document.getElementById("tourNextBtn");
    const upperStage = document.getElementById("upperStage");
    const titleHomeBtn = document.getElementById("titleHomeBtn");
    const proModeBtn = document.getElementById("proModeBtn");
    const lyricsBtn = document.getElementById("lyricsBtn");
    const coverPlaceholderSvg = document.getElementById("coverPlaceholderSvg");
    const coverArtSvg = document.getElementById("coverArtSvg");
    const trackTitle = document.getElementById("trackTitle");
    const trackArtist = document.getElementById("trackArtist");
    const qualityBadge = document.getElementById("qualityBadge");
    const clinicTitle = document.getElementById("clinicTitle");
    const clinicStatus = document.getElementById("clinicStatus");
    const spectrumWrap = document.getElementById("spectrumWrap");
    const spectrumBox = document.getElementById("spectrumBox");
    const lyricsView = document.getElementById("lyricsView");
    const proEqCard = document.getElementById("proEqCard");
    const pinNoise = document.getElementById("pinNoise");
    const pinHigh = document.getElementById("pinHigh");
    const diagTooltip = document.getElementById("diagTooltip");
    const seekSlider = document.getElementById("seekSlider");
    const currentTimeLabel = document.getElementById("currentTimeLabel");
    const vocalSlider = document.getElementById("vocalSlider");
    const vocalValLabel = document.getElementById("vocalValLabel");
    const chipSpectrum = document.getElementById("chipSpectrum");
    const chipDenoise = document.getElementById("chipDenoise");
    const chipAutoTag = document.getElementById("chipAutoTag");
    const playModeBtn = document.getElementById("playModeBtn");
    const iconModeNone = document.getElementById("iconModeNone");
    const iconModeList = document.getElementById("iconModeList");
    const iconModeSingle = document.getElementById("iconModeSingle");
    const iconModeShuffle = document.getElementById("iconModeShuffle");
    const prevBtn = document.getElementById("prevBtn");
    const playBtn = document.getElementById("playBtn");
    const playIcon = document.getElementById("playIcon");
    const pauseIcon = document.getElementById("pauseIcon");
    const nextBtn = document.getElementById("nextBtn");
    const favBtn = document.getElementById("favBtn");
    const queueDockBtn = document.getElementById("queueDockBtn");
    const activeQueueName = document.getElementById("activeQueueName");
    const activeQueuePos = document.getElementById("activeQueuePos");
    const mainFabBtn = document.getElementById("mainFabBtn");
    const fabIconOpen = document.getElementById("fabIconOpen");
    const fabIconClose = document.getElementById("fabIconClose");
    const fabScrim = document.getElementById("fabScrim");
    const fabMenuStack = document.getElementById("fabMenuStack");
    const fabActionSongs = document.getElementById("fabActionSongs");
    const fabActionScan = document.getElementById("fabActionScan");
    const fabActionRestore = document.getElementById("fabActionRestore");
    const fabActionGuide = document.getElementById("fabActionGuide");
    const sheetScrim = document.getElementById("sheetScrim");
    const queueSheet = document.getElementById("queueSheet");
    const closeSheetBtn = document.getElementById("closeSheetBtn");
    const shortAudioSwitch = document.getElementById("shortAudioSwitch");
    const queueTabs = document.getElementById("queueTabs");
    const songListWrap = document.getElementById("songListWrap");
    const scanPathInput = document.getElementById("scanPathInput");
    const sheetScanFab = document.getElementById("sheetScanFab");
    const snackbar = document.getElementById("snackbar");
    const stateGrid = document.getElementById("stateGrid");
    const canvas = document.getElementById("spectrumCanvas");
    const ctx = canvas.getContext("2d");

    const toggleThumbOverlay = document.getElementById("toggleThumbOverlay");
    const toggleSpecOverlay = document.getElementById("toggleSpecOverlay");
    const resetAllBtn = document.getElementById("resetAllBtn");
    const thumbOverlay = document.getElementById("thumbOverlay");
    const specOverlay = document.getElementById("specOverlay");

    const tourTargetIds = ["clinicCard", "mainFabBtn", "topRightPills", "queueDockBtn"];

    function formatTime(sec) {
      const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    function showSnackbar(msg) {
      snackbar.textContent = msg;
      snackbar.classList.add("show");
      if (snackTimer) clearTimeout(snackTimer);
      snackTimer = setTimeout(() => snackbar.classList.remove("show"), 2200);
    }

    function setLanguage(langCode) {
      if (!i18n[langCode]) return;
      state.lang = langCode;
      document.querySelectorAll("[data-set-lang]").forEach(btn => {
        btn.setAttribute("aria-pressed", String(btn.dataset.setLang === langCode));
      });
      render();
    }

    function setViewMode(mode) {
      const isCanvas = mode === "canvas";
      modeDemoBtn.setAttribute("aria-pressed", String(!isCanvas));
      modeCanvasBtn.setAttribute("aria-pressed", String(isCanvas));
      demoWorkspace.classList.toggle("hidden", isCanvas);
      nineBoard.classList.toggle("visible", isCanvas);
    }

    function applyScenario(preset) {
      if (playTimer) clearInterval(playTimer);
      const currentLang = state.lang;
      state = defaultState(0, currentLang);

      if (preset === "splash1") state.onboardPage = 1;
      else if (preset === "splash2") state.onboardPage = 2;
      else if (preset === "tour") { state.onboardPage = 0; state.tourStep = 0; upperStage.scrollTop = 0; }
      else if (preset === "fab") { state.fabMenuOpen = true; }
      else if (preset === "restored") { state.aiSpectrumRestore = true; state.denoiseAntiClip = true; state.aiAutoTagFixed = true; }
      else if (preset === "pro") { state.proMode = true; }
      else if (preset === "lyrics") { state.aiAutoTagFixed = true; state.lyricsOpen = true; }
      else if (preset === "queue") { state.queueSheetOpen = true; }

      setViewMode("demo");
      render();
      if (state.onboardPage === 0) triggerWaveBloom(true);
    }

    function positionTourElements() {
      const targetEl = document.getElementById(tourTargetIds[state.tourStep]);
      if (!targetEl) return;
      const shellRect = phoneShell.getBoundingClientRect();
      const elRect = targetEl.getBoundingClientRect();
      const pad = 4;
      let left = Math.round(elRect.left - shellRect.left - pad);
      let top = Math.round(elRect.top - shellRect.top - pad);
      let width = Math.round(elRect.width + pad * 2);
      let height = Math.round(elRect.height + pad * 2);
      if (left < 8) { width -= (8 - left); left = 8; }
      if (left + width > 352) width = 352 - left;
      if (top < 8) { height -= (8 - top); top = 8; }
      if (top + height > 792) height = 792 - top;

      tourRing.style.left = `${left}px`; tourRing.style.top = `${top}px`;
      tourRing.style.width = `${Math.max(40, width)}px`; tourRing.style.height = `${Math.max(36, height)}px`;

      const cardH = tourCard.offsetHeight || 138, gap = 14;
      const spaceBelow = 786 - (top + height), spaceAbove = top - 32;
      const cardTop = spaceBelow >= cardH + gap ? top + height + gap : Math.max(32, top - cardH - gap);
      tourCard.style.top = `${Math.round(cardTop)}px`;
    }

    function renderTour() {
      const L = i18n[state.lang];
      const active = state.onboardPage === 0 && state.tourStep >= 0 && state.tourStep < tourTargetIds.length;
      tourOverlay.classList.toggle("active", active);
      if (!active) return;
      const copy = L.tourSteps[state.tourStep];
      tourStepBadge.textContent = `${state.lang.startsWith("zh") ? "步骤" : "STEP"} ${state.tourStep + 1} / ${tourTargetIds.length}`;
      tourTitle.textContent = copy.t;
      tourDesc.textContent = copy.d;
      tourSkipBtn.textContent = L.tourSkip;
      tourNextBtn.textContent = state.tourStep === tourTargetIds.length - 1 ? L.tourDone : L.tourNext;
      requestAnimationFrame(positionTourElements);
    }

    function renderSheetContent() {
      const L = i18n[state.lang];
      // Render horizontal queue tabs (show up to 3 or scrollable if scanned)
      queueTabs.style.gridTemplateColumns = `repeat(${Math.min(4, queues.length)}, minmax(0, 1fr))`;
      queueTabs.innerHTML = queues.map((q, idx) => {
        const label = q.customTab || L.qTabs[idx] || `Queue ${idx + 1}`;
        return `<button class="queue-tab ${q.id === state.viewingQueueId ? "active" : ""}" data-tab-q="${q.id}" type="button">${label}</button>`;
      }).join("");

      queueTabs.querySelectorAll("[data-tab-q]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.viewingQueueId = Number(btn.dataset.tabQ);
          renderSheetContent();
        });
      });

      const qObj = queues.find(q => q.id === state.viewingQueueId) || queues[0];
      const songs = qObj.songs || [];
      songListWrap.innerHTML = songs.map((song, sIdx) => {
        const isCurrent = qObj.id === state.activeQueueId && sIdx === state.activeSongIdx;
        const displayTitle = state.aiAutoTagFixed ? song.fixedTitle : song.rawTitle;
        return `
          <div class="song-row ${isCurrent ? "playing-now" : ""}">
            <div class="song-row-info" data-pick-q="${qObj.id}" data-pick-s="${sIdx}">
              <span class="song-row-title">${isCurrent ? "♪ " : ""}${displayTitle}</span>
              <span class="song-row-meta">${song.fixedArtist} · ${song.fmt} · ${formatTime(song.dur)}</span>
            </div>
            <button class="insert-next-btn" data-insert-song="${displayTitle}" type="button">${L.insertNext}</button>
          </div>
        `;
      }).join("") + `
        <div class="short-audio-item ${state.filterShortAudio ? "hidden" : ""}"><span>WeChat_Voice_004.amr (14s)</span><span>${L.unfiltered}</span></div>
        <div class="short-audio-item ${state.filterShortAudio ? "hidden" : ""}"><span>System_Ringtone_02.ogg (08s)</span><span>${L.unfiltered}</span></div>
      `;

      songListWrap.querySelectorAll(".song-row-info").forEach(el => {
        el.addEventListener("click", () => {
          const targetQ = Number(el.dataset.pickQ), targetS = Number(el.dataset.pickS);
          const prevQ = queues.find(q => q.id === state.activeQueueId);
          if (prevQ) prevQ.savedSec = state.currentSec;
          state.activeQueueId = targetQ;
          state.activeSongIdx = targetS;
          state.currentSec = 0;
          state.queueSheetOpen = false;
          render();
          const picked = (queues.find(q => q.id === targetQ).songs || [])[targetS];
          showSnackbar(L.switchedTrack(state.aiAutoTagFixed ? picked.fixedTitle : picked.rawTitle));
        });
      });

      songListWrap.querySelectorAll("[data-insert-song]").forEach(btn => {
        btn.addEventListener("click", () => showSnackbar(`${L.insertNext}: ${btn.dataset.insertSong}`));
      });
    }

    function renderInspector() {
      const items = [
        { k: "右下角 FAB 菜单 / FAB 메뉴", v: state.fabMenuOpen ? "OPEN · 4개 펼침" : "OFF · 접힘", on: state.fabMenuOpen },
        { k: "播放状态 / 재생 상태", v: state.isPlaying ? "ON · 재생 중" : "OFF · 대기", on: state.isPlaying },
        { k: "高频补全 / 고음 복원", v: state.aiSpectrumRestore ? "ON · 복원됨" : "OFF · 미작동", on: state.aiSpectrumRestore },
        { k: "底噪清理 / 노이즈 제거", v: state.denoiseAntiClip ? "ON · 제거됨" : "OFF · 미작동", on: state.denoiseAntiClip },
        { k: "曲目补全 / 곡명 보정", v: state.aiAutoTagFixed ? "ON · 태그 완성" : "OFF · 깨짐 원상태", on: state.aiAutoTagFixed },
        { k: "专业调音 / 프로 EQ", v: state.proMode ? "ON · 세로 5밴드" : "OFF · 미니멀", on: state.proMode },
        { k: "双语歌词 / 실시간 가사", v: state.lyricsOpen ? "ON · 가사 뷰" : "OFF · 파형 뷰", on: state.lyricsOpen },
        { k: "实色抽屉 / 불투명 시트", v: state.queueSheetOpen ? "OPEN · 열림" : "CLOSED · 닫힘", on: state.queueSheetOpen }
      ];
      stateGrid.innerHTML = items.map(it => `<div class="state-pill"><span class="state-pill-k">${it.k}</span><span class="state-pill-v ${it.on ? "on" : ""}">${it.v}</span></div>`).join("");
    }

    function render() {
      const L = i18n[state.lang];
      splashPage1.classList.toggle("hidden", state.onboardPage !== 1);
      splashPage2.classList.toggle("hidden", state.onboardPage !== 2);
      goSplashBtn.setAttribute("aria-pressed", String(state.onboardPage > 0));

      document.getElementById("splashName").textContent = L.splashName;
      document.getElementById("splashTagline").innerHTML = L.splashTagline;
      document.getElementById("summaryHead").textContent = L.summaryHead;
      document.getElementById("splashNote1").textContent = L.splashNote1;
      document.getElementById("splashNote2").textContent = L.splashNote2;
      document.getElementById("splashNote3").textContent = L.splashNote3;
      document.getElementById("toPage2Label").textContent = L.toPage2;
      document.getElementById("splashFoot").textContent = L.splashFoot;
      document.getElementById("roleStepTag").textContent = L.roleStepTag;
      document.getElementById("roleTitle").textContent = L.roleTitle;
      document.getElementById("roleSub").textContent = L.roleSub;
      document.getElementById("noviceTitle").textContent = L.noviceTitle;
      document.getElementById("noviceBadge").textContent = L.noviceBadge;
      document.getElementById("noviceDesc").textContent = L.noviceDesc;
      document.getElementById("veteranTitle").textContent = L.veteranTitle;
      document.getElementById("veteranBadge").textContent = L.veteranBadge;
      document.getElementById("veteranDesc").textContent = L.veteranDesc;
      backToPage1Btn.textContent = L.backToPage1;

      titleHomeBtn.textContent = L.appTitle;
      proModeBtn.textContent = L.proBtn;
      lyricsBtn.textContent = L.lyricsBtn;
      document.getElementById("fabLabel").textContent = state.fabMenuOpen ? L.fabMainOpen : L.fabMainClosed;
      document.getElementById("fabSubSongs").textContent = L.fabSubSongs;
      document.getElementById("fabSubScan").textContent = L.fabSubScan;
      document.getElementById("fabSubRestore").textContent = L.fabSubRestore;
      document.getElementById("fabSubGuide").textContent = L.fabSubGuide;
      document.getElementById("legendNoise").textContent = L.legendNoise;
      document.getElementById("legendHigh").textContent = L.legendHigh;
      document.getElementById("legendRight").textContent = L.legendRight;
      document.getElementById("proEqTitle").textContent = L.proEqTitle;
      document.getElementById("dacTagLabel").textContent = L.dacTag;
      document.getElementById("vocalCoolLabel").textContent = L.vocalCool;
      document.getElementById("vocalWarmLabel").textContent = L.vocalWarm;
      document.getElementById("chipSpectrumLabel").textContent = L.chipSpectrum;
      document.getElementById("chipDenoiseLabel").textContent = L.chipDenoise;
      document.getElementById("chipAutoTagLabel").textContent = L.chipAutoTag;
      document.getElementById("queueDockSub").textContent = L.queueDockSub;
      document.getElementById("sheetTitle").textContent = L.sheetTitle;
      document.getElementById("queueTabsLabel").textContent = L.queueTabsLabel;
      document.getElementById("queueCountHint").textContent = L.queueCountHint;
      document.getElementById("scanBoxLabel").textContent = L.scanBoxLabel;
      document.getElementById("shortAudioLabel").textContent = L.shortAudioLabel;
      document.getElementById("lyricSub1").textContent = L.lyricSub[0];
      document.getElementById("lyricSub2").textContent = L.lyricSub[1];
      document.getElementById("lyricSub3").textContent = L.lyricSub[2];

      phoneShell.classList.toggle("cover-recognized", state.aiAutoTagFixed);
      coverPlaceholderSvg.style.display = state.aiAutoTagFixed ? "none" : "block";
      coverArtSvg.style.display = state.aiAutoTagFixed ? "block" : "none";

      const activeQ = queues.find(q => q.id === state.activeQueueId) || queues[0];
      const curSong = (activeQ.songs || [])[state.activeSongIdx] || activeQ.songs[0];
      if (curSong) {
        const isDefaultFirst = activeQ.id === 0 && state.activeSongIdx === 0;
        trackTitle.textContent = state.aiAutoTagFixed ? (isDefaultFirst ? L.fixedTitle : curSong.fixedTitle) : curSong.rawTitle;
        trackArtist.textContent = state.aiAutoTagFixed ? (isDefaultFirst ? L.fixedArtist : curSong.fixedArtist) : L.rawArtist;
        seekSlider.max = curSong.dur;
        if (currentTimeLabel.nextElementSibling) currentTimeLabel.nextElementSibling.textContent = formatTime(curSong.dur);
      }

      qualityBadge.classList.remove("restored", "scanning");
      if (state.aiSpectrumRestore) { qualityBadge.textContent = L.restoredBadge; qualityBadge.classList.add("restored"); }
      else qualityBadge.textContent = L.rawBadge;

      proModeBtn.setAttribute("aria-pressed", String(state.proMode));
      lyricsBtn.setAttribute("aria-pressed", String(state.lyricsOpen));


      const allRestored = state.aiSpectrumRestore && state.denoiseAntiClip && state.aiAutoTagFixed;
      mainFabBtn.setAttribute("aria-expanded", String(state.fabMenuOpen));
      fabIconOpen.style.display = state.fabMenuOpen ? "none" : "block";
      fabIconClose.style.display = state.fabMenuOpen ? "block" : "none";
      fabScrim.classList.toggle("open", state.fabMenuOpen);
      fabMenuStack.classList.toggle("open", state.fabMenuOpen);
      fabActionRestore.setAttribute("aria-pressed", String(allRestored));

      spectrumWrap.style.display = state.lyricsOpen ? "none" : "block";
      lyricsView.classList.toggle("active", state.lyricsOpen);
      clinicTitle.textContent = state.lyricsOpen ? L.clinicTitleLyrics : L.clinicTitleSpectrum;

      clinicStatus.classList.toggle("restored", state.aiSpectrumRestore && state.denoiseAntiClip);
      if (state.aiSpectrumRestore && state.denoiseAntiClip) { clinicStatus.textContent = L.statusAllFixed; diagTooltip.textContent = L.tipAllFixed; }
      else if (state.aiSpectrumRestore) { clinicStatus.textContent = L.statusHighOnly; diagTooltip.textContent = state.pinHint === "noise" ? L.tipPinNoise : L.tipHighOnly; }
      else if (state.denoiseAntiClip) { clinicStatus.textContent = L.statusDenoiseOnly; diagTooltip.textContent = state.pinHint === "high" ? L.tipPinHigh : L.tipDenoiseOnly; }
      else { clinicStatus.textContent = L.statusRaw; diagTooltip.textContent = state.pinHint === "noise" ? L.tipPinNoise : (state.pinHint === "high" ? L.tipPinHigh : L.tipDefault); }

      pinNoise.classList.toggle("resolved", state.denoiseAntiClip);
      pinHigh.classList.toggle("resolved", state.aiSpectrumRestore);
      proEqCard.classList.toggle("open", state.proMode);

      seekSlider.value = state.currentSec;
      seekSlider.classList.toggle("active-slider", state.isPlaying);
      currentTimeLabel.textContent = formatTime(state.currentSec);

      vocalSlider.value = state.vocalWarmth;
      vocalSlider.classList.toggle("active-slider", state.vocalWarmth !== 0);
      vocalValLabel.classList.toggle("modified", state.vocalWarmth !== 0);
      vocalValLabel.textContent = state.vocalWarmth === 0 ? L.vocalZero : (state.vocalWarmth > 0 ? L.vocalWarmVal(state.vocalWarmth) : L.vocalCoolVal(state.vocalWarmth));

      chipSpectrum.setAttribute("aria-pressed", String(state.aiSpectrumRestore));
      chipDenoise.setAttribute("aria-pressed", String(state.denoiseAntiClip));
      chipAutoTag.setAttribute("aria-pressed", String(state.aiAutoTagFixed));

      playModeBtn.setAttribute("aria-pressed", String(state.playMode !== "none"));
      iconModeNone.style.display = state.playMode === "none" ? "block" : "none";
      iconModeList.style.display = state.playMode === "list" ? "block" : "none";
      iconModeSingle.style.display = state.playMode === "single" ? "block" : "none";
      iconModeShuffle.style.display = state.playMode === "shuffle" ? "block" : "none";

      favBtn.setAttribute("aria-pressed", String(state.isFavorited));
      phoneShell.classList.toggle("is-playing", state.isPlaying);
      playBtn.setAttribute("aria-pressed", String(state.isPlaying));
      playIcon.style.display = state.isPlaying ? "none" : "block";
      pauseIcon.style.display = state.isPlaying ? "block" : "none";

      const curIdx = queues.findIndex(q => q.id === state.activeQueueId);
      activeQueueName.textContent = activeQ.customName || L.qNames[curIdx] || `Queue ${curIdx + 1}`;
      activeQueuePos.textContent = `${formatTime(state.currentSec)} ▸`;
      queueDockBtn.setAttribute("aria-expanded", String(state.queueSheetOpen));
      sheetScrim.classList.toggle("open", state.queueSheetOpen);
      queueSheet.classList.toggle("open", state.queueSheetOpen);
      shortAudioSwitch.setAttribute("aria-checked", String(state.filterShortAudio));

      syncEqUI();
      renderTour();
      renderSheetContent();
      renderInspector();
    }

    /* =========================================================================
       SMOOTH AREA-CURVE SPECTRUM RENDERER (EXACT 18911.jpg VISUAL STYLE!)
       ========================================================================= */
    function syncCanvasDpr() {
      const rect = spectrumBox.getBoundingClientRect();
      const w = Math.max(260, Math.round(rect.width || 304));
      const h = Math.max(120, Math.round(rect.height || 136));
      const dpr = Math.min(3, Math.max(2, window.devicePixelRatio || 2));
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    }

    function drawSpectrum(ts) {
      const { w, h } = syncCanvasDpr();
      ctx.clearRect(0, 0, w, h);

      const now = ts || performance.now();
      const dt = Math.min(0.05, Math.max(0.008, (now - (waveMotion.lastFrameTs || now)) / 1000));
      waveMotion.lastFrameTs = now;

      // Smoothly advance flat-to-wave bloom on screen entry (0 -> 1 over ~0.9s)
      if (waveMotion.bloom < 1) {
        waveMotion.bloom = Math.min(1, waveMotion.bloom + dt * 1.15);
      }
      // Smoothly advance continuous left-to-right wake-up ripple when Play starts or track changes
      if (waveMotion.wakePulse < 1) {
        waveMotion.wakePulse = Math.min(1, waveMotion.wakePulse + dt * 1.55);
      }

      // Smoothly interpolate playback energy (continuous rise on Play, smooth settle on Pause)
      const targetPlay = state.isPlaying ? 1 : 0;
      waveMotion.playEnergy += (targetPlay - waveMotion.playEnergy) * Math.min(1, dt * 5.2);
      waveMotion.restoreMix += ((state.aiSpectrumRestore ? 1 : 0) - waveMotion.restoreMix) * Math.min(1, dt * 7.5);
      waveMotion.denoiseMix += ((state.denoiseAntiClip ? 1 : 0) - waveMotion.denoiseMix) * Math.min(1, dt * 7.5);
      waveMotion.vocalMix += (state.vocalWarmth - waveMotion.vocalMix) * Math.min(1, dt * 9);
      for (let b = 0; b < 5; b++) {
        waveMotion.eqMix[b] += (state.eqBands[b] - waveMotion.eqMix[b]) * Math.min(1, dt * 10);
      }

      // Crisp 0.5px-aligned subtle horizontal grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
      ctx.lineWidth = 1;
      for (let y = 26; y < h - 18; y += 26) {
        ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5); ctx.stroke();
      }

      // Shaded missing high-frequency zone box (>12kHz) smoothly fades out as restoreMix -> 1
      const highX = Math.round(w * 0.72) + 0.5;
      const missingAlpha = Math.max(0, 1 - waveMotion.restoreMix);
      if (missingAlpha > 0.02) {
        ctx.fillStyle = `rgba(245, 195, 91, ${(0.07 * missingAlpha).toFixed(3)})`;
        ctx.fillRect(highX, 12, w - highX - 10, h - 32);
        ctx.strokeStyle = `rgba(245, 195, 91, ${(0.28 * missingAlpha).toFixed(3)})`;
        ctx.setLineDash([3, 3]);
        ctx.strokeRect(highX, 12.5, Math.round(w - highX - 10), Math.round(h - 32));
        ctx.setLineDash([]);
      }

      // Build crisp smooth acoustic curve points with Left-to-Right Flat-to-Wave Bloom
      const pts = [];
      const steps = 48;
      const baseLine = h - 22;
      // Smooth continuous amplitude lift: calm 0.56 resting wave -> 1.00 energetic playing wave
      const activeScale = 0.56 + 0.44 * waveMotion.playEnergy;

      for (let i = 0; i <= steps; i++) {
        const norm = i / steps;
        const x = 10 + norm * (w - 20);

        // Screen-entry flat-to-wave rise (left-to-right cascade)
        const rawLocal = Math.max(0, Math.min(1, (waveMotion.bloom * 1.32) - norm * 0.32));
        const easedRise = 1 - Math.pow(1 - rawLocal, 3);

        // Seamless left-to-right traveling acoustic wake-up surge on Play / track switch (no snap!)
        const distToWake = Math.abs(norm - waveMotion.wakePulse);
        const wakeBoost = waveMotion.wakePulse < 1
          ? Math.exp(-(distToWake * distToWake) / 0.018) * Math.sin(waveMotion.wakePulse * Math.PI) * 11
          : 0;

        // Rich multi-harmonic live wave motion when playing + gentle idle breath when paused
        const liveWave =
          Math.sin(state.animPhase * 0.085 + i * 0.38) * 9.5 +
          Math.sin(state.animPhase * 0.14 - i * 0.62) * 5.0 +
          Math.cos(state.animPhase * 0.045 + norm * 6.5) * 4.0;
        const idleBreath = Math.sin(now * 0.0018 + norm * 4.2) * 1.5;
        const motion = liveWave * waveMotion.playEnergy + idleBreath * (1 - waveMotion.playEnergy);

        let amp = (32 + Math.sin(norm * Math.PI * 1.15) * 42 + Math.cos(i * 1.05) * 6) * activeScale + motion + wakeBoost;
        if (norm > 0.25 && norm < 0.65) amp += waveMotion.vocalMix * 3.2;
        amp += waveMotion.eqMix[Math.min(4, Math.floor(norm * 5))] * 2.2;

        // High-frequency drop smoothly lifts as restoreMix -> 1
        if (norm > 0.72) {
          const drop = (norm - 0.72) / 0.28;
          const dropFactor = 1 - drop * 0.74 * (1 - waveMotion.restoreMix);
          amp = amp * dropFactor;
        }
        // Noise floor jitter smoothly disappears as denoiseMix -> 1
        if (norm > 0.15 && norm < 0.65) {
          amp += (i % 2 === 0 ? 4.5 : -3.5) * (1 - waveMotion.denoiseMix);
        }

        // Apply flat-to-wave envelope: starts completely flat at baseLine - 2, blooms organically upward
        const finalAmp = Math.max(2, amp * easedRise);
        const y = Math.max(16, Math.min(baseLine - 2, baseLine - finalAmp));
        pts.push({ x, y });
      }

      // Smooth Quadratic Bezier Path Helper
      function traceSmoothCurve() {
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length - 1; i++) {
          const xc = (pts[i].x + pts[i + 1].x) / 2;
          const yc = (pts[i].y + pts[i + 1].y) / 2;
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
        }
        ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      }

      // Area Fill Gradient under curve (smoothly blends violet -> cyan as restoreMix increases)
      const rm = waveMotion.restoreMix;
      const topR = Math.round(168 + (124 - 168) * rm);
      const topG = Math.round(148 + (232 - 148) * rm);
      const topB = Math.round(255 + (248 - 255) * rm);
      const areaGrad = ctx.createLinearGradient(0, 14, 0, baseLine);
      areaGrad.addColorStop(0, `rgba(${topR}, ${topG}, ${topB}, ${(0.36 + 0.12 * waveMotion.playEnergy).toFixed(3)})`);
      areaGrad.addColorStop(0.58, `rgba(123, 97, 255, ${(0.20 + 0.08 * waveMotion.playEnergy).toFixed(3)})`);
      areaGrad.addColorStop(1, "rgba(123, 97, 255, 0.02)");

      ctx.beginPath();
      ctx.moveTo(pts[0].x, baseLine);
      ctx.lineTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const xc = (pts[i].x + pts[i + 1].x) / 2;
        const yc = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, xc, yc);
      }
      ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
      ctx.lineTo(pts[pts.length - 1].x, baseLine);
      ctx.closePath();
      ctx.fillStyle = areaGrad;
      ctx.fill();

      // Razor-sharp Retina Top Stroke Line with subtle luminous glow when playing
      ctx.save();
      ctx.beginPath();
      traceSmoothCurve();
      ctx.strokeStyle = `rgb(${Math.round(185 + (124 - 185) * rm)}, ${Math.round(167 + (232 - 167) * rm)}, ${Math.round(255 + (248 - 255) * rm)})`;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      if (waveMotion.playEnergy > 0.05) {
        ctx.shadowColor = rm > 0.5 ? "rgba(124, 232, 248, 0.65)" : "rgba(185, 167, 255, 0.65)";
        ctx.shadowBlur = 10 * waveMotion.playEnergy;
      }
      ctx.stroke();
      ctx.restore();

      // Crisp Retina Axis Labels
      ctx.fillStyle = "#989AB8";
      ctx.font = '500 10px "PingFang SC", "SF Pro Display", sans-serif';
      ctx.fillText("60Hz", 10, h - 6);
      ctx.fillText("1kHz", Math.round(w * 0.34), h - 6);
      ctx.fillText("8kHz", Math.round(w * 0.65), h - 6);
      ctx.fillText("16kHz+", w - 42, h - 6);

      if (waveMotion.playEnergy > 0.005) state.animPhase += dt * 60 * waveMotion.playEnergy;
      requestAnimationFrame(drawSpectrum);
    }

    // Event Listeners
    document.querySelectorAll("[data-set-lang]").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.setLang)));
    modeDemoBtn.addEventListener("click", () => { setViewMode("demo"); if (state.onboardPage === 0) triggerWaveBloom(true); });
    modeCanvasBtn.addEventListener("click", () => setViewMode("canvas"));
    goSplashBtn.addEventListener("click", () => { setViewMode("demo"); state.onboardPage = state.onboardPage === 0 ? 1 : 0; state.tourStep = -1; render(); if (state.onboardPage === 0) triggerWaveBloom(true); });
    toPage2Btn.addEventListener("click", () => { state.onboardPage = 2; render(); });
    backToPage1Btn.addEventListener("click", () => { state.onboardPage = 1; render(); });
    pickNoviceBtn.addEventListener("click", () => { state.onboardPage = 0; state.tourStep = 0; upperStage.scrollTop = 0; render(); triggerWaveBloom(true); });
    pickVeteranBtn.addEventListener("click", () => { state.onboardPage = 0; state.tourStep = -1; render(); triggerWaveBloom(true); });
    tourSkipBtn.addEventListener("click", () => { state.tourStep = -1; render(); });
    tourNextBtn.addEventListener("click", () => { state.tourStep = state.tourStep < tourTargetIds.length - 1 ? state.tourStep + 1 : -1; render(); });
    window.addEventListener("resize", () => { if (state.onboardPage === 0 && state.tourStep >= 0) positionTourElements(); });
    titleHomeBtn.addEventListener("click", () => { const wasLyrics = state.lyricsOpen; state.lyricsOpen = false; render(); upperStage.scrollTop = 0; if (wasLyrics) triggerWaveBloom(false); });

    mainFabBtn.addEventListener("click", () => { state.fabMenuOpen = !state.fabMenuOpen; render(); });
    fabScrim.addEventListener("click", () => { state.fabMenuOpen = false; render(); });
    fabActionSongs.addEventListener("click", () => { state.fabMenuOpen = false; state.queueSheetOpen = true; render(); });
    fabActionScan.addEventListener("click", () => { state.fabMenuOpen = false; state.queueSheetOpen = true; render(); setTimeout(() => scanPathInput.focus(), 260); });
    fabActionRestore.addEventListener("click", () => {
      const L = i18n[state.lang];
      const next = !(state.aiSpectrumRestore && state.denoiseAntiClip && state.aiAutoTagFixed);
      state.aiSpectrumRestore = next; state.denoiseAntiClip = next; state.aiAutoTagFixed = next;
      state.pinHint = null; state.fabMenuOpen = false; render();
      showSnackbar(next ? L.fabOnMsg : L.fabOffMsg);
    });
    fabActionGuide.addEventListener("click", () => { state.fabMenuOpen = false; state.onboardPage = 1; state.tourStep = -1; render(); });

    sheetScanFab.addEventListener("click", () => {
      const L = i18n[state.lang];
      const rawPath = (scanPathInput.value || "/Storage/Music/HiRes_2026/").trim();
      const folderName = rawPath.split("/").filter(Boolean).pop() || "HiRes";
      const newId = queues.length;
      queues.push({
        id: newId, folder: rawPath, savedSec: 0, customTab: folderName, customName: `${folderName} (Scanned)`,
        songs: [
          { rawTitle: `01_${folderName}_Track01.flac`, fixedTitle: `${folderName} · 母带曲目 01`, fixedArtist: "Local Hi-Res · 24bit/96kHz", fmt: "FLAC 24b", dur: 245 },
          { rawTitle: `02_${folderName}_Live_Rip.mp3`, fixedTitle: `${folderName} · 现场录音 02`, fixedArtist: "Scanned Archive", fmt: "MP3 192k", dur: 218 }
        ]
      });
      state.viewingQueueId = newId;
      render();
      showSnackbar(L.scanDoneMsg(rawPath));
    });

    document.querySelectorAll("[data-jump]").forEach(btn => btn.addEventListener("click", () => applyScenario(btn.dataset.jump)));
    document.querySelectorAll("[data-flow-target]").forEach(node => node.addEventListener("click", () => applyScenario(node.dataset.flowTarget)));

    playBtn.addEventListener("click", () => {
      state.isPlaying = !state.isPlaying;
      if (playTimer) clearInterval(playTimer);
      if (state.isPlaying) {
        triggerWaveWake();
        playTimer = setInterval(() => {
          const qObj = queues.find(q => q.id === state.activeQueueId) || queues[0];
          const songs = qObj.songs || [];
          const curSong = songs[state.activeSongIdx] || { dur: 258 };
          if (state.currentSec >= curSong.dur) {
            if (state.playMode === "single") state.currentSec = 0;
            else if (state.playMode === "shuffle" && songs.length > 1) { state.activeSongIdx = (state.activeSongIdx + 1 + Math.floor(Math.random() * (songs.length - 1))) % songs.length; state.currentSec = 0; render(); }
            else if (state.playMode === "list") { state.activeSongIdx = (state.activeSongIdx + 1) % Math.max(1, songs.length); state.currentSec = 0; render(); }
            else { state.isPlaying = false; clearInterval(playTimer); render(); return; }
          } else state.currentSec += 1;
          qObj.savedSec = state.currentSec;
          seekSlider.value = state.currentSec;
          currentTimeLabel.textContent = formatTime(state.currentSec);
          activeQueuePos.textContent = `${formatTime(state.currentSec)} ▸`;
        }, 1000);
      }
      render();
    });

    chipSpectrum.addEventListener("click", () => { state.aiSpectrumRestore = !state.aiSpectrumRestore; state.pinHint = null; render(); });
    chipDenoise.addEventListener("click", () => { state.denoiseAntiClip = !state.denoiseAntiClip; state.pinHint = null; render(); });
    chipAutoTag.addEventListener("click", () => {
      const L = i18n[state.lang];
      if (!state.aiAutoTagFixed) { qualityBadge.textContent = L.scanningBadge; qualityBadge.classList.add("scanning"); setTimeout(() => { state.aiAutoTagFixed = true; render(); }, 320); }
      else { state.aiAutoTagFixed = false; render(); }
    });
    proModeBtn.addEventListener("click", () => {
      state.proMode = !state.proMode;
      render();
      if (state.proMode) setTimeout(() => { upperStage.scrollTo({ top: upperStage.scrollHeight, behavior: "smooth" }); }, 50);
    });
    lyricsBtn.addEventListener("click", () => { state.lyricsOpen = !state.lyricsOpen; render(); if (!state.lyricsOpen) triggerWaveBloom(false); });
    pinNoise.addEventListener("click", () => { state.pinHint = "noise"; render(); });
    pinHigh.addEventListener("click", () => { state.pinHint = "high"; render(); });
    seekSlider.addEventListener("input", () => {
      state.currentSec = Number(seekSlider.value);
      const qObj = queues.find(q => q.id === state.activeQueueId);
      if (qObj) qObj.savedSec = state.currentSec;
      currentTimeLabel.textContent = formatTime(state.currentSec);
      activeQueuePos.textContent = `${formatTime(state.currentSec)} ▸`;
    });
    vocalSlider.addEventListener("input", () => { state.vocalWarmth = Number(vocalSlider.value); render(); });
    function syncEqUI() {
      for (let i = 0; i < 5; i++) {
        const val = state.eqBands[i];
        const pct = ((6 - val) / 12) * 100; // +6dB = 0% top, 0dB = 50% mid, -6dB = 100% bottom
        const thumb = document.getElementById(`eqThumb${i}`);
        const fill = document.getElementById(`eqFill${i}`);
        const valEl = document.getElementById(`eqVal${i}`);
        if (thumb) thumb.style.top = `${pct}%`;
        if (fill) {
          fill.style.top = `${Math.min(50, pct)}%`;
          fill.style.height = `${Math.abs(pct - 50)}%`;
        }
        if (valEl) valEl.textContent = `${val > 0 ? "+" : ""}${val}dB`;
      }
    }

    document.querySelectorAll(".eq-fader").forEach(fader => {
      const idx = Number(fader.dataset.band);
      const track = fader.querySelector(".eq-track");
      const updateFromY = (clientY) => {
        const rect = track.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
        const val = Math.round(6 - ratio * 12);
        state.eqBands[idx] = val;
        fader.setAttribute("aria-valuenow", String(val));
        syncEqUI();
      };
      fader.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        fader.classList.add("dragging");
        fader.setPointerCapture(e.pointerId);
        updateFromY(e.clientY);
      });
      fader.addEventListener("pointerup", () => fader.classList.remove("dragging"));
      fader.addEventListener("pointercancel", () => fader.classList.remove("dragging"));
      fader.addEventListener("pointermove", (e) => {
        if (e.buttons === 1 || fader.hasPointerCapture(e.pointerId)) {
          updateFromY(e.clientY);
        }
      });
    });

    const playModeOrder = ["none", "list", "single", "shuffle"];
    playModeBtn.addEventListener("click", () => {
      state.playMode = playModeOrder[(playModeOrder.indexOf(state.playMode) + 1) % playModeOrder.length];
      render();
      showSnackbar(i18n[state.lang].playModes[state.playMode]);
    });
    favBtn.addEventListener("click", () => { state.isFavorited = !state.isFavorited; render(); });
    prevBtn.addEventListener("click", () => {
      const qObj = queues.find(q => q.id === state.activeQueueId) || queues[0];
      state.activeSongIdx = (state.activeSongIdx - 1 + qObj.songs.length) % qObj.songs.length;
      state.currentSec = 0; render(); triggerWaveWake();
    });
    nextBtn.addEventListener("click", () => {
      const qObj = queues.find(q => q.id === state.activeQueueId) || queues[0];
      state.activeSongIdx = (state.activeSongIdx + 1) % qObj.songs.length;
      state.currentSec = 0; render(); triggerWaveWake();
    });

    queueDockBtn.addEventListener("click", () => { state.queueSheetOpen = !state.queueSheetOpen; state.viewingQueueId = state.activeQueueId; render(); });
    closeSheetBtn.addEventListener("click", () => { state.queueSheetOpen = false; render(); triggerWaveWake(); });
    sheetScrim.addEventListener("click", () => { state.queueSheetOpen = false; render(); });
    shortAudioSwitch.addEventListener("click", () => { state.filterShortAudio = !state.filterShortAudio; render(); });

    toggleThumbOverlay.addEventListener("click", () => {
      const next = toggleThumbOverlay.getAttribute("aria-pressed") !== "true";
      toggleThumbOverlay.setAttribute("aria-pressed", String(next));
      thumbOverlay.classList.toggle("visible", next);
    });
    toggleSpecOverlay.addEventListener("click", () => {
      const next = toggleSpecOverlay.getAttribute("aria-pressed") !== "true";
      toggleSpecOverlay.setAttribute("aria-pressed", String(next));
      specOverlay.classList.toggle("visible", next);
    });
    resetAllBtn.addEventListener("click", () => {
      if (playTimer) clearInterval(playTimer);
      queues = initialQueues();
      state = defaultState(0, state.lang);
      setViewMode("demo"); render(); upperStage.scrollTop = 0;
    });

    render();
    drawSpectrum();
