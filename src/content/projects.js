// 作品資料：首頁顯示「個人專案」與「精選 AI 協作」，其餘 AI 協作視覺作品放在 /ai-works
// 預覽圖放進 src/assets/projects/，檔名填到 image 欄位

// 排序原則：實務性質的專案在前，課程作業型往後
// TODO：duration 請填上實際起訖月份；highlight 請確認與當時的技術決策相符
export const PERSONAL_PROJECTS = [
  {
    name: '衛生局稽查流程優化（提案專案）',
    description:
      '實地訪談台南市衛生局菸酒業務單位，釐清現行紙本派案流程的痛點，' +
      '產出流程圖與可操作 prototype 並參與提案，將使用者需求轉譯為系統設計方向。',
    role: '需求訪談 / 流程設計 / 原型製作',
    duration: '',
    highlight:
      '使用單位講的是「表單很難填」，實際卡點是派案與回報分屬兩套流程；先畫流程圖對齊認知，再用 prototype 讓對方在畫面上確認，需求才收斂得下來。',
    tags: ['需求訪談', '流程設計', 'Prototype', 'Vue 3'],
    repo: '',
    link: 'https://fabio7621.github.io/tabacoco/#/',
    image: 'tabacoco.jpg',
  },
  {
    name: '大東洋（企業官網切版）',
    description: '服務案例 — 企業官網靜態切版，著重 RWD 與版面細節處理。',
    role: '獨立負責前端切版',
    duration: '',
    highlight:
      '首頁的鮮活報報,不使用JS利用CSS的position的z-index前後圖層關係，讓每個選單在hover時能顯示各自相對應的圖片。',
    tags: ['HTML', 'CSS', 'RWD'],
    repo: '',
    link: 'https://www.freshlife.com.tw/',
    image: 'don.jpg',
  },
  {
    name: '蔡教練',
    description: '服務案例 — 教練個人形象網站靜態切版，含 RWD 排版。',
    role: '獨立負責前端切版',
    duration: '',
    highlight:
      '以形象頁為主的單頁結構，把版面拆成可重複套用的區塊，讓後續增減段落不用重寫樣式。',
    tags: ['HTML', 'CSS', 'RWD'],
    repo: 'https://github.com/fabio7621/tsai-coach',
    link: 'https://fabio7621.github.io/tsai-coach/',
    image: 'ten.jpg',
  },
  {
    name: 'HelmentShop',
    description:
      '安全帽電商網站前後台，Vue 3 Options API + Vite + Pinia + Router，串接 RESTful API。',
    role: '獨立開發',
    duration: '',
    highlight:
      '購物車狀態要在商品頁、結帳頁與後台之間同步，用 props 傳遞會讓路由層層耦合，改以 Pinia 集中管理並統一處理 API 失敗時的回滾。',
    tags: ['Vue 3', 'Vite', 'Pinia', 'RESTful API'],
    repo: 'https://github.com/fabio7621/HelmentShop',
    link: 'https://fabio7621.github.io/HelmentShop/#/',
    image: 'helment.jpg',
  },
  {
    name: 'MusicShop',
    description:
      'React.js + Vite + chart.js 打造的音樂商店與儀錶板，練習資料視覺化與商品列表互動。',
    role: '獨立開發',
    duration: '',
    highlight:
      'chart.js 在資料更新時會整張重繪，改為只更新 dataset 並控制重新渲染的時機，避免切換分類時畫面卡頓。',
    tags: ['React', 'Vite', 'chart.js'],
    repo: 'https://github.com/fabio7621/musicstore-react',
    link: 'https://fabio7621.github.io/musicstore-react/',
    image: 'music.jpg',
  },
];

// 首頁精選：偏產品／工程面的 AI 協作專案
export const FEATURED_AI_PROJECTS = [
  {
    name: '捷運懶人導航(AI-assisted development)',
    description:
      'Vue 3(Composition API)+ Vite · Vitest + Vue Test Utils · Geolocation API · 部署於 GitHub Pages',
    role: 'AI協作開發',
    duration: '2026.10',
    highlight:
      '給不熟台北捷運的人用的逐步導航：選好起訖站，畫面一次只告訴你「現在該做的那一件事」——進站搭車、坐幾站、在哪轉乘、往哪個方向。 路線用 Dijkstra 演算法計算,節點設計成「車站 + 正在搭的列車」,把轉乘算成額外成本(轉一次約等於多坐 3.5 站),也能正確處理中和新蘆線、新北投等分支; 卡片底色直接換成該路線顏色,對應站內指標,主要按鈕固定在拇指按得到的底部; 支援定位找最近的站、站名模糊搜尋(臺/台、車站代碼),導航進度存在本機,重新整理也能接續。',
    tags: [
      'Vue 3',
      'Dijkstra 路徑演算法',
      'Geolocation API',
      'Vitest 測試',
      'RWD / 行動優先',
    ],
    repo: 'https://github.com/fabio7621/mrt-lazy-nav-vue',
    link: 'https://fabio7621.github.io/mrt-lazy-nav-vue/',
    image: 'mrt.jpg',
  },
  {
    name: '冰箱貼任務板完成版(AI-assisted development)',
    description:
      'Vue 3 + Vite · Node.js / Express · MongoDB · Socket.IO · Docker Compose 一行啟動',
    role: 'AI協作開發',
    duration: '2026.09 - 2026.10',
    highlight:
      '以冰箱便利貼為靈感的全端任務板：組員發布任務、自由認領，完成後賺取發布者的點數再兌換獎品。 先寫規格文件再交給 AI 開發，規則沒寫到的不讓 AI 自行決定; 搶單與兌換的「只有一人成功」靠 MongoDB 交易在後端保證,不依賴前端狀態; 同組操作經 Socket.IO 依組別房間即時廣播,先寫入資料庫成功才推送,斷線重連後重新同步整個任務板。',
    tags: [
      'Vue 3',
      'Pinia',
      'Node.js / Express',
      'MongoDB 交易',
      'Socket.IO 即時同步',
      'JWT 驗證',
      'Docker Compose',
    ],
    repo: 'https://github.com/fabio7621/group-task-bord',
    link: '',
    image: 'taskbordf.jpg',
  },
];

// 偏畫面表現的 AI 協作作品，獨立放在 /ai-works
export const AI_SHOWCASE_PROJECTS = [
  {
    name: 'TOUGE RUSH 榛名山・伊呂波坂(AI-assisted development)',
    description:
      '原生 JavaScript(ES Modules)· Three.js / WebGL · Web Audio API · Gamepad API · esbuild 單檔打包 · Node 自動化測試',
    role: 'AI協作開發',
    duration: '2026.12',
    highlight:
      '日系山道街機風格的夜間賽車網頁遊戲,發布到 Threads 後累積超過 3 萬次瀏覽。 兩條山道(榛名山 5.2 km、伊呂波坂 6.4 km)× 上下坡 × 晴雨夜,可選 AE86、EVO IV、FD3S 跑計時挑戰或雙車追走; 物理固定每秒 120 步,以行進角與側滑角計算車身,重心轉移與手煞車會影響抓地力,順彎甩尾出彎可拿 BOOST; 追走對手分三種強度,會預判進攻路線提早封線、並排後不再換線,保留換邊反攻的空間; 雨夜路面映出車燈與路燈倒影,加上雨絲與後輪水花; 引擎、胎噪、渦輪洩壓音效都由 Web Audio 即時合成,原創配樂由 Python 腳本合成; 支援自訂鍵盤、Xbox / PS 手把、手機觸控方向盤與自動油門,完賽會拍下賽道照片合成 1080×1350 分享圖; 遊戲規則與畫面分離,物理、碰撞與對手行為都能在 Node 上用模擬駕駛測試。',
    tags: [
      'JavaScript (ES6+)',
      'Three.js 渲染技術',
      '物理運動模擬',
      '對手 AI',
      'Web Audio API',
      'Gamepad API / 觸控操作',
      'Node 自動化測試',
    ],
    repo: 'https://github.com/fabio7621/Haruna',
    link: 'https://fabio7621.github.io/Haruna/',
    image: 'haruna.jpg',
  },
  {
    name: '臺南藝術雙年展 迴圈／打開的環(AI-assisted development)',
    description:
      '原生 JavaScript(ES Modules)· Vite · Three.js / WebGL · GLSL · GSAP · Blender 建模 + glTF-Transform 模型壓縮',
    role: 'AI協作開發',
    duration: '2026.12',
    highlight:
      '往下捲動走一趟湯德章紀念公園圓環的 3D 導覽：開場 → 木環 → 迎風 → 文學館 → 消防廳 → 收尾,每換一站先拉回全島遠景再推近,點側邊索引可直接運鏡過去。 捲動位置與鏡頭一對一對應,往回捲會原路倒退,減少動態偏好的使用者改為直接切換; 環境遮蔽只用深度圖估算、不重畫場景,再與米白紙色、四角雲霧、底片顆粒一起在顯影 shader 合成; 陰影圖每秒只重畫 12 次,中間畫格把舊陰影跟著島旋轉,影子不抖; 轉動時依幀時間逐級降解析度,靜止才切回高解析度; Blender 匯出的模型用自寫腳本抽稀樹葉、加低面數影子替身、收回倒角; 島緣的 TAINAN 小字沿量出的海岸線等速繞行,滑鼠游標是會依移動速度展開的木環。',
    tags: [
      'JavaScript (ES6+)',
      'Three.js 渲染技術',
      'GLSL Shader',
      '捲動驅動動畫',
      'GSAP',
      '效能調校(動態解析度／陰影排程)',
      'Blender 建模',
    ],
    repo: 'https://github.com/fabio7621/tainan_loop_art',
    link: 'https://fabio7621.github.io/tainan_loop_art/',
    image: 'tainan.jpg',
  },
  {
    name: 'Web Portfolio 宣傳單 玻璃瓶竹筏(AI-assisted development)',
    description:
      'Vue 3 + Vite · Three.js / WebGL · GLSL · 3D 場景 + 2D 海報排版',
    role: 'AI協作開發',
    duration: '2026.11',
    highlight:
      '以插畫海報為版型的作品集宣傳單：玻璃瓶裡插著花、底下鋪著石頭,一艘小竹筏浮在瓶內水面上。 竹筏開場從空中落水濺起水花,之後用彈簧浮力跟著波浪坡度傾斜、緩慢漂移; 點水面會產生漣漪推動竹筏,漣漪以環狀緩衝區存成 shader uniform,水面高度在 GLSL 與 JS 用同一個公式計算,物理與畫面才會一致; 水面漣漪畫成固定螢幕粗細的墨線圈,玻璃瓶疊上插畫風墨線與手繪高光; 桌板樹影拆成獨立遮罩,能在風裡晃動,點瓶外會吹起一陣強風; 海報以 1008×1560 設計稿等比縮放,three.js 場景為純 JS 模組,Vue 只負責版面與 UI。',
    tags: [
      'Vue 3',
      'Three.js 渲染技術',
      'GLSL Shader',
      '插畫風格化渲染',
      '互動物理(浮力／漣漪)',
    ],
    repo: 'https://github.com/fabio7621/web-portfolio-flyer',
    link: 'https://fabio7621.github.io/web-portfolio-flyer/',
    image: 'flyer.jpg',
  },
  {
    name: 'おもちゃ屋01 月面ドライブ・ログ(AI-assisted development)',
    description:
      'Vue 3 + Vite · Three.js / WebGL · GLSL · Fancybox · 3D 場景 + 2D 海報排版',
    role: 'AI協作開發',
    duration: '2026.11',
    highlight:
      '以日系漫畫印刷風格呈現的月面海報網頁：地球懸在月平線上,一台老車停在月海中,點擊太空站鎖定框打開本店紹介。 岩石、地面投影與後製全用自寫 shader 畫出網點、版畫排線、錯版與顆粒,描邊用反轉外殼並固定螢幕粗細; 地球以一張貼圖的 RGB 通道分別存高程、陸地遮罩與雲圖; 車子與太空站是去背圖,當成永遠面向相機的 2D 立牌,著地點由相機射線反推; 相機構圖對齊海報安全框比例,依寬螢幕／窄螢幕／手機切換版面; three.js 場景為純 JS 模組,Vue 只負責生命週期與 UI。',
    tags: [
      'Vue 3',
      'Three.js 渲染技術',
      'GLSL Shader',
      '網點／排線風格化渲染',
      'RWD / 響應式構圖',
    ],
    repo: 'https://github.com/fabio7621/omochaya01',
    link: 'https://fabio7621.github.io/omochaya01/',
    image: 'moon.jpg',
  },
  {
    name: '廟口石獅 雨夜 Temple Guardian(AI-assisted development)',
    description:
      '原生 JavaScript(ES Modules)· Three.js / WebGL · GLSL · Web Audio API · 零建置(importmap + CDN)',
    role: 'AI協作開發',
    duration: '2026.11',
    highlight:
      '賽博龐克雨夜風格的台灣廟口石獅捲動導覽：含珠、項鈴、繡球、捲鬃、獅尾、石座等 8 個章節,捲動時石獅轉身、鏡頭對準該章節介紹的部位。 雨完全在 GPU 上計算,濕石板地面有漣漪與燈光倒影,後製疊上 Bloom、色散、掃描線、故障與閃電; 滑過石獅會觸發溶解成粒子的效果; 先載入石獅、背景廟宇隨後才從霧中浮現,縮短開場等待; 窄螢幕會自動拉遠特寫鏡頭; 環境音與石磨、銅鐘音效全由 Web Audio 即時合成、不載入音檔。',
    tags: [
      'JavaScript (ES6+)',
      'Three.js 渲染技術',
      'GLSL Shader',
      '後製光暈 (Bloom)',
      '捲動驅動動畫',
      'Web Audio API',
    ],
    repo: 'https://github.com/fabio7621/temple-lion-rain',
    link: 'https://fabio7621.github.io/temple-lion-rain/',
    image: 'lion.jpg',
  },
  {
    name: '暴風雨之夜 Storm Night(AI-assisted development)',
    description:
      '原生 JavaScript(ES Modules)· Vite · Three.js / WebGL · GLSL · Web Audio API',
    role: 'AI協作開發',
    duration: '2026.10',
    highlight:
      '暴風雨夜晚,北歐拖網漁船在燈塔岬角外乘風破浪的即時 3D 場景。 海面以 JONSWAP 頻譜 + GPU 逆 FFT(3 層 cascade)生成,再疊 Gerstner 長湧浪; 波函數同一份參數同時產生 GLSL 與 CPU 取樣,船的多點浮力與俯仰翻滾才會和畫面上的浪一致; 白沫覆蓋率用 Monahan 公式依風速回授控制,整段留在 GPU 上算、不讀回 CPU,避免規律卡頓; 船尾旗子是 XPBD 布料,風場與陣風跟風雨雷聲音效共用,音效全由 Web Audio 即時合成、不載入音檔。',
    tags: [
      'JavaScript (ES6+)',
      'Three.js 渲染技術',
      'GLSL Shader',
      'FFT 海洋模擬',
      '物理運動模擬',
      'Web Audio API',
    ],
    repo: 'https://github.com/fabio7621/ship',
    link: 'https://fabio7621.github.io/ship/',
    image: 'ship.jpg',
  },
  {
    name: '升空計畫 Ascent(AI-assisted development)',
    description:
      'Vue 3 + Vite · Three.js / WebGL · GLSL · Web Audio API · 捲動驅動動畫',
    role: 'AI協作開發',
    duration: '2026.10',
    highlight:
      '捲動驅動的火箭升空動畫：發射台 → 穿越大氣 → 衝出卡門線。 畫面與所有遙測數字都來自頁面載入時跑的一次兩級火箭飛行模擬(重力轉彎、指數大氣、Max-Q、熱分離); three.js 物件不放進 Vue 響應式系統,只把要顯示的數字抄給 HUD,每幀更新成本很低; 結尾可自由觀察 360° 旋轉,並藏有黑騎士衛星彩蛋。',
    tags: [
      'Vue 3',
      'Three.js 渲染技術',
      'GLSL Shader',
      '物理運動模擬',
      'Web Audio API',
    ],
    repo: 'https://github.com/fabio7621/ascent-launch',
    link: 'https://fabio7621.github.io/ascent-launch/',
    image: 'ascent.jpg',
  },
  {
    name: '冰箱貼任務板-動畫版本(AI-assisted development)',
    description:
      '原生 JavaScript(ES Modules)· Three.js / WebGL · Canvas 2D · 零建置(importmap + CDN)',
    role: 'AI協作開發',
    duration: '2026.09',
    highlight:
      '由冰箱上面會有的便簽紙來當作團隊中交付任務以及領取獎賞概唸所做出的動畫頁面demo',
    tags: [
      'JavaScript (ES6+)',
      'Three.js 渲染技術',
      '後製光暈 (Bloom)',
      'Canvas 2D 貼圖',
      'Web Audio API',
    ],

    repo: 'https://github.com/fabio7621/group-tesk',
    link: 'https://fabio7621.github.io/group-tesk/',
    image: 'taskdemo.jpg',
  },
  {
    name: '小遊艇港灣God did(AI-assisted development)',
    description:
      '原生 JavaScript(ES Modules)· Three.js / WebGL · Canvas 2D · 零建置(importmap + CDN)',
    role: 'AI協作開發',
    duration: '2026.08',
    highlight:
      '開著小遊艇在港灣航行的互動作品集 —— 靠上碼頭光圈自動停靠、上岸瀏覽履歷／作品／部落格／聯絡。 海面波高由單一純函式供給,海浪、船身浮沉與浮標共用同一組浪; 碰撞為不依賴 Three.js 的純幾何解算,碼頭與小島擋得住,船會靠上去而不是穿過去; 小地圖用 Canvas 2D 手繪,不額外開第二顆相機。',
    tags: ['JavaScript', 'Three.js 渲染技術', '物理運動模擬', 'Canvas 2D'],
    repo: 'https://github.com/fabio7621/harbor-portfolio',
    link: 'https://fabio7621.github.io/harbor-portfolio/',
    image: 'boat.jpg',
  },
  {
    name: 'F-16 OVER TAIPEI(AI-assisted development)',
    description:
      'HTML5 + CSS3 + Vanilla JavaScript(ES6+) — 單檔架構,零建置工具、零框架依賴',
    role: 'AI協作開發',
    duration: '',
    highlight:
      '點陣風格飛行模擬，使用飛行模擬物理結合協調轉彎:轉彎率 ω = g·tanφ / V,必須壓坡度(bank)才會轉彎,能量管理:爬升損失空速,升力分量:大坡度轉彎時垂直升力減少,會自然掉高度等等',
    tags: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Three.js 渲染技術'],
    repo: 'https://github.com/fabio7621/voxel-f16-taipei',
    link: 'https://fabio7621.github.io/voxel-f16-taipei/',
    image: 'jet.jpg',
  },
  {
    name: '浮水染工坊 · Suminagashi Lab(AI-assisted development)',
    description: 'Vue 3(組合式 API)· Vite · Pinia · WebGL2 / GLSL',
    role: 'AI協作開發',
    duration: '',
    highlight:
      'A4 水盤上的即時 GPU 流體墨流模擬 —— 滴墨、排水、梳針,蓋下朱印做成拓印帖。 以 WebGL2 在著色器中求解 Navier–Stokes(Stable Fluids)與 Marangoni 界面張力, 重現日本浮水染(墨流し / suminagashi)的同心圓與羽狀紋路',
    tags: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Three.js 渲染技術'],
    repo: 'https://github.com/fabio7621/suminagashi',
    link: 'https://fabio7621.github.io/suminagashi/',
    image: 'water.jpg',
  },
  {
    name: '擲筊God did(AI-assisted development)',
    description:
      'Vue 3(組合式 API)· Vite · Pinia · Three.js / WebGL · TypeScript',
    role: 'AI協作開發',
    duration: '',
    highlight:
      '長按抓起筊杯、向上甩出的 3D 擲筊 —— 聖筊、笑筊、陰筊、立筊即時判定,落定後顯示筊象與解說。 自寫剛體解算器以半隱式尤拉積分推進位置、四元數一階近似積分姿態, 取凸包最低點做地面穿透修正並分離法向與切向(庫倫摩擦)衝量, 對近乎側立的姿態施加傾倒力矩,讓立筊維持應有的罕見程度',
    tags: ['Vue 3', 'TypeScript', 'Three.js 渲染技術', '剛體物理模擬'],
    repo: 'https://fabio7621.github.io/goddid/',
    link: 'https://fabio7621.github.io/goddid/',
    image: 'goddid.jpg',
  },
];
