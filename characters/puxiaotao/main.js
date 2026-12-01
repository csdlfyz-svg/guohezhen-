/* 葡小萄 (JOGEE) 5-Tab Main Homepage Controller:
 * Tabs: character | stickers | comic | video | apps
 */
(() => {
  const TEXT = {
    pageTitle: { zh: '葡小萄 · 大树树屋 | 果核镇', ko: '포도송이 · 큰나무 트리하우스 | 과핵진' },
    backTown: { zh: '果核镇', ko: '과핵진' },
    brandTitle: { zh: '葡小萄 · 大树树屋', ko: '포도송이 · 큰나무 트리하우스' },
    mailBtn: { zh: '留一件小事', ko: '소소한 메모' },
    installPwa: { zh: '📲 安装到主屏', ko: '📲 홈 화면 설치' },
    tabChar: { zh: '🎭 角色', ko: '🎭 캐릭터' },
    tabStickers: { zh: '😊 表情包', ko: '😊 이모티콘' },
    tabComic: { zh: '📖 漫画', ko: '📖 만화' },
    tabVideo: { zh: '🎬 短视频', ko: '🎬 숏폼 영상' },
    tabApps: { zh: '📱 当前的应用', ko: '📱 현재 앱' },

    // Tab 1: 角色
    roleBadge: { zh: '甜甜的认真派 · 달콤하지만 진지해!', ko: '달콤하지만 진지해! · 甜甜的认真派' },
    memoryPoint: { zh: '小小一串紫葡萄，背着小背包', ko: '작은 포도송이, 작은 배낭 하나' },
    heroHeading: { zh: '你好，我是葡小萄（JOGEE）！', ko: '안녕, 나는 포도 캐릭터 조지(JOGEE)야!' },
    heroDesc: {
      zh: '圆滚滚紫色葡萄串身体、头顶绿色小叶子、圆脸腮红弯眉，背着装有葡萄剪刀和小水壶的橄榄绿小背包，每天认真巡逻葡萄园！',
      ko: '동글동글 보라색 포도송이 몸통, 머리 위 작은 초록 잎, 둥근 볼터치 얼굴과 올리브 배낭을 메고 매일 포도밭을 성실히 순찰해!'
    },
    heroQuote: { zh: '“今天也要像葡萄一样甜甜地努力！”', ko: '“오늘도 포도처럼 힘내자!”' },
    cardSpecTitle: { zh: '📋 角色设定档案', ko: '📋 캐릭터 설정 카드' },
    spec1Title: { zh: '01 形态与固定特征', ko: '01 형태와 고정 특징' },
    spec1Body: {
      zh: '紫色葡萄串头套与圆滚滚身体、头顶绿色小叶子、圆脸腮红弯眉、橄榄绿小背包、棕色圆头小皮鞋。',
      ko: '둥근 보라색 포도송이 몸통, 머리 위 초록 잎, 둥근 볼터치, 올리브 배낭, 갈색 둥근 구두.'
    },
    spec2Title: { zh: '02 专属动词与日常', ko: '02 전용 동사와 일상' },
    spec2Body: {
      zh: '背起背包 → 葡萄园巡逻 → 检查葡萄；发现成熟果实 → 开心跳跃 → 分享给朋友。',
      ko: '배낭 메기 → 포도밭 순찰 → 포도 살피기; 잘 익은 열매 발견 → 기뻐 점프 → 친구와 나누기.'
    },
    spec3Title: { zh: '03 理由与随身道具', ko: '03 이유와 소품' },
    spec3Body: {
      zh: '外表甜甜，做事却非常认真。背包里装着葡萄剪刀和小水壶，对每颗葡萄都用心照顾。',
      ko: '겉은 달콤하지만 일할 땐 진지해. 배낭에 포도 가위와 물뿌리개를 챙겨 정성껏 돌봐.'
    },
    spec4Title: { zh: '04 变形条件与扩展', ko: '04 변형 조건과 확장' },
    spec4Body: {
      zh: '吃到葡萄时身体更饱满；开心时头顶叶子轻晃；背包道具随任务变化。周边：挂件、贴纸、应用。',
      ko: '포도를 먹으면 더 탱글해지고, 기쁘면 잎이 흔들려. 굿즈: 키링·스티커·앱.'
    },
    sheetTitle: { zh: '📐 角色三视图与部件细节', ko: '📐 조형 3면도 및 디테일' },
    turnaroundCap: { zh: '正面 · 侧面 · 背面三视图（简洁高辨识度轮廓）', ko: '정면·측면·후면 3면도 (단순하고 명확한 실루엣)' },
    detailsCap: { zh: '部件拆解：葡萄粒饱满圆润 · 背包带 · 棕色圆头鞋', ko: '디테일: 탱글한 포도알·배낭 끈·갈색 구두' },
    poseTitle: { zh: '🏃 日常巡逻姿势（点击切换展示）', ko: '🏃 일상 순찰 포즈 (눌러 보기)' },
    poseWalk: { zh: '背包巡逻', ko: '배낭 순찰' },
    poseThink: { zh: '手托下巴思考', ko: '생각하기' },
    poseDrink: { zh: '葡萄汁干杯', ko: '주스 건배' },

    // Tab 2: 表情包
    stickerHeading: { zh: '😊 JOGEE 表情包工坊', ko: '😊 조지 이모티콘 공방' },
    stickerSub: {
      zh: '点击任意表情包，可修改配文并一键导出 512×512 高清贴纸 PNG 保存发送给朋友！',
      ko: '원하는 이모티콘을 고르고 문구를 수정해 512×512 PNG 스티커로 바로 저장하세요!'
    },
    stickerPreviewLabel: { zh: '贴纸预览（512×512 PNG）', ko: '스티커 미리보기 (512×512 PNG)' },
    downloadSticker: { zh: '⬇ 保存这个表情包 PNG', ko: '⬇ 이모티콘 PNG 저장' },

    // Tab 3: 漫画
    comicHeading: { zh: '📖 JOGEE 四格漫画剧场', ko: '📖 조지 4컷 만화 극장' },
    ep1Btn: { zh: '第 1 话 · 葡萄园巡逻', ko: '1화 · 포도밭 순찰' },
    ep2Btn: { zh: '第 2 话 · 小水壶救援', ko: '2화 · 물뿌리개 구조대' },
    downloadComic: { zh: '🖼️ 保存四格漫画长图 (1080×1350 PNG)', ko: '🖼️ 4컷 만화 이미지 저장 (1080×1350)' },

    // Tab 4: 短视频
    shortGalleryTitle: { zh: '🎬 葡小萄 3D 竖屏短视频', ko: '🎬 포도송이 3D 숏폼 영상' },
    shortGallerySub: {
      zh: '两支葡小萄日常小剧场，点击播放即可观看完整画面与原声。',
      ko: '포도송이(JOGEE)의 귀여운 일상 숏폼 2편을 소리·영상과 함께 바로 감상해 보세요.'
    },
    short01Title: { zh: '《啊…这不是我吗？》', ko: '《어… 나야?》' },
    short01Desc: {
      zh: '今天零食想吃葡萄，摘下一颗才突然反应过来：盘子里的好像是自己！',
      ko: '오늘 간식으로 포도를 먹으려다 문득 깨달은 1초! 접시 위 포도가 나였어?!'
    },
    short02Title: { zh: '《给你我的葡萄》', ko: '《내 포도 줄게》' },
    short02Desc: {
      zh: '在暖暖阳光下收到一颗小葡萄，葡小萄立刻开心醒来抱进怀里～',
      ko: '따뜻한 햇살 아래 건네받은 작은 포도를 소중히 품에 쏙 안아 들어요~'
    },
    videoHeading: { zh: '🎞️ JOGEE 角色介绍动画短片', ko: '🎞️ 조지 캐릭터 소개 애니메이션' },
    videoSub: {
      zh: '内置 16 秒 4 幕角色介绍动画（支持中/韩双语字幕与轻快音效），也可选择本地 MP4/WebM 视频直接预览。',
      ko: '한/중 자막과 효과음이 포함된 16초 4장면 소개 애니메이션을 재생하거나 로컬 영상을 바로 미리볼 수 있어요.'
    },
    videoPlay: { zh: '▶ 播放动画短片', ko: '▶ 애니메이션 재생' },
    videoPause: { zh: '⏸ 暂停播放', ko: '⏸ 일시정지' },
    uploadVideoLabel: {
      zh: '📂 预览本地视频（MP4 / WebM，不会上传服务器）：',
      ko: '📂 로컬 영상 미리보기 (MP4 / WebM, 서버 전송 없음):'
    },
    backToAnim: { zh: '↩ 切回内置动画短片', ko: '↩ 기본 애니메이션으로 돌아가기' },

    // Tab 5: 当前的应用
    badgeAppA: { zh: '记录型 · 每日打卡', ko: '기록형 · 데일리' },
    cardAppATitle: { zh: '葡萄园巡逻打卡', ko: '포도밭 순찰 체크' },
    cardAppADesc: {
      zh: '10 秒完成 4 项习惯打卡，含表情台词互动、0.4s 星星庆祝与 1080×1350 结果卡保存。',
      ko: '10초 만에 4가지 습관 체크! 표정·대사 인터랙션, 0.4초 별 축하, 1080×1350 결과 카드 저장 지원.'
    },
    previewAppA: { zh: '在下方直接体验', ko: '아래에서 바로 쓰기' },
    badgeAppB: { zh: '游戏型 · 接葡萄', ko: '놀이형 · 포도 받기' },
    cardAppBTitle: { zh: '接葡萄大作战', ko: '조지의 포도 받기' },
    cardAppBDesc: {
      zh: '左右键或触屏接住紫葡萄与葡萄汁加成，躲避葡萄虫！含 30 秒提速、音效与自动暂停。',
      ko: '좌우 이동이나 터치로 포도와 주스를 받고 벌레를 피해요! 30초 가속·효과음·자동 일시정지 포함.'
    },
    previewAppB: { zh: '在下方直接试玩', ko: '아래에서 바로 하기' },
    badgePwa: { zh: '集成版 · PWA 应用', ko: '통합형 · PWA 앱' },
    cardPwaTitle: { zh: '手机主屏 PWA 应用', ko: '홈 화면 설치형 PWA' },
    cardPwaDesc: {
      zh: '将「我的房间 + 葡萄园打卡 + 接葡萄游戏」合一的可安装 PWA 应用，支持离线缓存。',
      ko: '내 방 + 포도밭 체크 + 포도 받기 게임을 하나로 묶은 설치형 PWA 앱이에요.'
    },
    previewPwa: { zh: '在下方预览 PWA', ko: '아래에서 미리보기' },
    openFull: { zh: '全屏打开 →', ko: '전체 화면으로 →' },
    statPwaReady: { zh: '✅ 支持添加到主屏幕 (PWA)', ko: '✅ 홈 화면 추가(PWA) 지원' },
    inlineFrameTitle: {
      zh: '📱 当前应用实时预览窗口（可直接操作，数据实时保存到本地）',
      ko: '📱 현재 앱 실시간 미리보기 (바로 조작 가능 · 로컬 저장)'
    },
    neighborsKicker: { zh: 'VISIT NEIGHBORS · 果核镇串门地图', ko: 'VISIT NEIGHBORS · 이웃 방 구경하기' },
    neighborsTitle: { zh: '顺路去其他果核邻居的房间坐坐', ko: '다른 과일 이웃의 방에도 들러 보세요' },
    neighborsMailBtn: { zh: '给葡小萄留一件小事', ko: '포도송이에게 편지 남기기' },
    nb_pineapple: { zh: '菠大炮', ko: '보대포' },
    nb_strawberry: { zh: '草莓菜', ko: '딸기채' },
    nb_pomelo: { zh: '呆呆柚', ko: '멍유자' },
    nb_bergamot: { zh: '佛小柑', ko: '불소감' },
    nb_peach: { zh: '举重桃', ko: '역도복숭' },
    nb_grape: { zh: '葡小萄', ko: '포도송이' },
    nb_apple: { zh: '青苹果', ko: '청사과' },
    nb_sugarapple: { zh: '释小迦', ko: '석가야' },
    footerNote: {
      zh: '© 果核镇 · 葡小萄（大树树屋）· 所有互动数据仅存本地',
      ko: '© 과핵진 · 포도송이 (큰나무 트리하우스) · 모든 데이터는 로컬에만 저장'
    }
  };

  const STICKERS = [
    { id: 'happy', img: './assets/expressions/happy.png', zh: '今天也加油！', ko: '오늘도 힘내자!' },
    { id: 'normal', img: './assets/expressions/normal.png', zh: '收到啦～', ko: '알겠어~' },
    { id: 'surprised', img: './assets/expressions/surprised.png', zh: '咦？！真的吗', ko: '어?! 진짜?' },
    { id: 'angry', img: './assets/expressions/angry.png', zh: '认真盯着你！', ko: '지켜보고 있어!' },
    { id: 'shy', img: './assets/expressions/shy.png', zh: '谢谢夸奖♡', ko: '칭찬 고마워♡' },
    { id: 'walk', img: './assets/poses/walk.png', zh: '巡逻中勿扰', ko: '순찰 중이야' },
    { id: 'think', img: './assets/poses/think.png', zh: '让我认真想想', ko: '진지하게 고민 중' },
    { id: 'drink', img: './assets/poses/drink.png', zh: '葡萄汁干杯！', ko: '포도 주스 건배!' }
  ];

  const COMICS = [
    {
      zhTitle: '第 1 话：甜甜的认真巡逻！',
      koTitle: '1화: 달콤하지만 진지한 순찰!',
      panels: [
        {
          img: './assets/poses/walk.png',
          sfx: { zh: '踏踏踏', ko: '타박타박' },
          zh: '背起橄榄绿小背包，今天也要认真巡逻葡萄园！',
          ko: '올리브 배낭 메고 오늘도 포도밭 순찰 출발!'
        },
        {
          img: './assets/poses/think.png',
          sfx: { zh: '盯——', ko: '뚫어져라' },
          zh: '嗯…这串紫葡萄晒够太阳了吗？拿出剪刀检查一下！',
          ko: '음… 이 포도송이는 햇빛을 잘 받았나? 꼼꼼히 확인하자!'
        },
        {
          img: './assets/expressions/angry.png',
          sfx: { zh: '发现！', ko: '발견!' },
          zh: '抓到一只想偷吃的小虫子！守护葡萄我可是超认真的！',
          ko: '포도를 노리는 벌레 발견! 지키는 일엔 진심이라구!'
        },
        {
          img: './assets/poses/drink.png',
          sfx: { zh: '干杯♪', ko: '건배♪' },
          zh: '全员健康成熟！一起来杯甜甜的紫葡萄汁干杯吧！',
          ko: '모두 무사히 익었어! 시원한 포도 주스로 건배하자~'
        }
      ]
    },
    {
      zhTitle: '第 2 话：小水壶的温柔救援',
      koTitle: '2화: 물뿌리개의 다정한 응원',
      panels: [
        {
          img: './assets/expressions/surprised.png',
          sfx: { zh: '哎呀！', ko: '앗!' },
          zh: '咦？朋友昨天太忙，忘记给小葡萄浇水了吗？',
          ko: '어? 친구가 어제 바빠서 물을 못 줬나 봐!'
        },
        {
          img: './assets/poses/walk.png',
          sfx: { zh: '快跑！', ko: '호다닥!' },
          zh: '别慌！我背包里装着小水壶，马上跑过去帮忙！',
          ko: '걱정 마! 배낭 속 물뿌리개를 꺼내 얼른 달려가자!'
        },
        {
          img: './assets/expressions/shy.png',
          sfx: { zh: '沙沙沙', ko: '보글보글' },
          zh: '不扣分也不说教～喝饱水的小葡萄明天会更甜！',
          ko: '벌점도 잔소리도 없어~ 물 마신 포도는 내일 더 달콤해질 거야!'
        },
        {
          img: './assets/expressions/happy.png',
          sfx: { zh: 'Bling★', ko: '반짝★' },
          zh: '今天也记下来啦！明天再来葡萄园一起玩吧～',
          ko: '오늘도 기록 완료! 내일 또 포도밭에서 만나자~'
        }
      ]
    }
  ];

  const VIDEO_SCENES = [
    {
      start: 0,
      end: 4,
      imgKey: 'hero',
      zhTitle: '① 登场 · 甜甜的认真派',
      koTitle: '① 등장 · 달콤하지만 진지해!',
      zhSub: '大家好！我是 JOGEE，头顶小绿叶的紫葡萄！',
      koSub: '안녕! 난 머리 위 잎이 매력인 포도 조지야!'
    },
    {
      start: 4,
      end: 8,
      imgKey: 'walk',
      zhTitle: '② 日常 · 背包巡逻葡萄园',
      koTitle: '② 일상 · 배낭 메고 포도밭 순찰',
      zhSub: '背着葡萄剪刀和小水壶，每天 10 秒认真打卡！',
      koSub: '가위와 물뿌리개를 챙겨 매일 10초씩 성실히 체크!'
    },
    {
      start: 8,
      end: 12,
      imgKey: 'angry',
      zhTitle: '③ 守护 · 接葡萄躲开小虫',
      koTitle: '③ 수호 · 포도 받고 벌레 피하기',
      zhSub: '发现成熟葡萄就接住，遇到小虫也要认真守护朋友！',
      koSub: '잘 익은 포도는 쏙 받고, 벌레로부터 친구를 지켜요!'
    },
    {
      start: 12,
      end: 16,
      imgKey: 'drink',
      zhTitle: '④ 干杯 · 明天也甜甜地努力',
      koTitle: '④ 건배 · 내일도 달콤하게 화이팅',
      zhSub: '今天也要像葡萄一样甜甜地努力！干杯～',
      koSub: '오늘도 포도처럼 달콤하게 힘내자! 건배~'
    }
  ];

  let lang = JogeeCommon.setLang(JogeeCommon.getLang());
  let selectedSticker = STICKERS[0];
  let hasCustomStickerCaption = false;
  let selectedEp = 0;

  function cssToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  // 1. Tab switching
  const tabBtns = document.querySelectorAll('.five-tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function activateTab(name) {
    tabBtns.forEach((b) => {
      const on = b.getAttribute('data-tab') === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    tabPanels.forEach((p) => p.classList.toggle('active', p.id === `panel-${name}`));
    if (name !== 'video') {
      if (videoPlaying) pauseVideo();
      pauseAllHtmlVideos();
    }
  }

  tabBtns.forEach((b) => {
    b.addEventListener('click', () => activateTab(b.getAttribute('data-tab')));
  });

  // 2. Character poses in Tab 1
  const POSE_QUOTES = {
    walk: { zh: '“背起橄榄绿小背包，出发巡逻葡萄园啦！”', ko: '“올리브 배낭 메고 오늘도 포도밭 순찰 출발!”' },
    think: { zh: '“嗯……先浇水还是先修剪呢？要认真想想！”', ko: '“음… 물부터 줄까, 가지치기부터 할까?”' },
    drink: { zh: '“辛苦啦！一起来一杯甜甜的葡萄汁干杯吧～”', ko: '“수고했어! 시원한 포도 주스로 건배~”' }
  };

  document.getElementById('poseGallery').addEventListener('click', (e) => {
    const btn = e.target.closest('.gallery-item');
    if (!btn) return;
    document.querySelectorAll('#poseGallery .gallery-item').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const pose = btn.getAttribute('data-pose');
    document.getElementById('heroTap').src = `./assets/poses/${pose}.png`;
    document.getElementById('roomBubble').textContent = POSE_QUOTES[pose][lang];
  });

  document.getElementById('heroTap').addEventListener('click', () => {
    document.getElementById('heroTap').src = './assets/jogee-hero.png';
    document.getElementById('roomBubble').textContent = TEXT.heroQuote[lang];
  });

  // 3. Stickers Tab (512x512 Canvas Export)
  function renderStickers() {
    const grid = document.getElementById('stickerGrid');
    grid.innerHTML = '';
    STICKERS.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sticker-card ${st.id === selectedSticker.id ? 'active' : ''}`;
      btn.innerHTML = `
        <img src="${st.img}" alt="${st[lang]}" />
        <span class="sticker-caption">${st[lang]}</span>
      `;
      btn.addEventListener('click', () => {
        selectedSticker = st;
        hasCustomStickerCaption = false;
        document.getElementById('stickerCustomInput').value = st[lang];
        updateStickerPreview();
        renderStickers();
      });
      grid.appendChild(btn);
    });
  }

  function updateStickerPreview() {
    document.getElementById('stickerPreviewImg').src = selectedSticker.img;
    const custom = document.getElementById('stickerCustomInput').value.trim();
    document.getElementById('stickerPreviewBubble').textContent = custom || selectedSticker[lang];
  }

  document.getElementById('stickerCustomInput').addEventListener('input', () => {
    hasCustomStickerCaption = true;
    updateStickerPreview();
  });

  document.getElementById('downloadStickerBtn').addEventListener('click', async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = cssToken('--pxt-bg');
    ctx.beginPath();
    ctx.roundRect(12, 12, 488, 488, 64);
    ctx.fill();
    ctx.strokeStyle = cssToken('--pxt-main');
    ctx.lineWidth = 10;
    ctx.stroke();

    const img = await loadImage(selectedSticker.img);
    if (img) {
      ctx.drawImage(img, 106, 48, 300, 300);
    }

    const caption = document.getElementById('stickerCustomInput').value.trim() || selectedSticker[lang];
    ctx.fillStyle = cssToken('--pxt-main-soft');
    ctx.strokeStyle = cssToken('--pxt-main');
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(46, 368, 420, 92, 32);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = cssToken('--pxt-main-dark');
    ctx.font = 'bold 34px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(caption, 256, 415);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jogee-sticker-${selectedSticker.id}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  });

  // 4. Comic Tab (4-panel comic + 1080x1350 export)
  function renderComic() {
    const ep = COMICS[selectedEp];
    document.getElementById('comicEpSubtitle').textContent = lang === 'ko' ? ep.koTitle : ep.zhTitle;
    document.querySelectorAll('.ep-pill').forEach((p) => {
      p.classList.toggle('active', Number(p.getAttribute('data-ep')) === selectedEp);
    });

    const grid = document.getElementById('comicGrid');
    grid.innerHTML = '';
    ep.panels.forEach((p, idx) => {
      const box = document.createElement('div');
      box.className = 'comic-panel';
      box.innerHTML = `
        <span class="comic-num">${idx + 1}</span>
        <span class="comic-sfx">${p.sfx[lang]}</span>
        <div class="comic-art"><img src="${p.img}" alt="panel ${idx + 1}" /></div>
        <div class="comic-bubble">${p[lang]}</div>
      `;
      grid.appendChild(box);
    });
  }

  document.querySelectorAll('.ep-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedEp = Number(btn.getAttribute('data-ep'));
      renderComic();
    });
  });

  function wrapCanvasText(ctx, text, x, y, maxW, lineH) {
    const chars = Array.from(text);
    let line = '';
    let curY = y;
    for (const ch of chars) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, curY);
        line = ch;
        curY += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
  }

  document.getElementById('downloadComicBtn').addEventListener('click', async () => {
    const ep = COMICS[selectedEp];
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = cssToken('--pxt-bg');
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.fillStyle = cssToken('--pxt-main');
    ctx.fillRect(0, 0, 1080, 140);
    ctx.fillStyle = cssToken('--pxt-ink-on-main');
    ctx.font = 'bold 42px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(lang === 'ko' ? ep.koTitle : ep.zhTitle, 540, 86);

    const imgs = await Promise.all(ep.panels.map((p) => loadImage(p.img)));
    const coords = [
      { x: 48, y: 180 },
      { x: 556, y: 180 },
      { x: 48, y: 740 },
      { x: 556, y: 740 }
    ];

    ep.panels.forEach((p, i) => {
      const { x, y } = coords[i];
      ctx.fillStyle = cssToken('--pxt-card');
      ctx.strokeStyle = cssToken('--pxt-border-comic');
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(x, y, 476, 520, 28);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = cssToken('--pxt-main');
      ctx.beginPath();
      ctx.arc(x + 38, y + 38, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = cssToken('--pxt-ink-on-main');
      ctx.font = 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(i + 1), x + 38, y + 46);

      if (imgs[i]) {
        ctx.drawImage(imgs[i], x + 118, y + 72, 240, 240);
      }

      ctx.fillStyle = cssToken('--pxt-main-soft');
      ctx.beginPath();
      ctx.roundRect(x + 24, y + 344, 428, 150, 20);
      ctx.fill();

      ctx.fillStyle = cssToken('--pxt-text');
      ctx.font = 'bold 25px "Noto Sans SC", "Noto Sans KR", sans-serif';
      wrapCanvasText(ctx, p[lang], x + 238, y + 392, 392, 36);
    });

    ctx.fillStyle = cssToken('--pxt-muted');
    ctx.font = '600 24px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('JOGEE · Sweet but Serious!', 540, 1312);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jogee-comic-ep${selectedEp + 1}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  });

  // 5. Short Video Tab (16s 4-scene animated player + local video preview)
  const vCanvas = document.getElementById('videoCanvas');
  const vCtx = vCanvas.getContext('2d');
  const TOTAL_DUR = 16;
  let videoTime = 0;
  let videoPlaying = false;
  let videoMuted = false;
  let videoRaf = null;
  let lastTick = 0;
  let lastChimeScene = -1;
  let vAudioCtx = null;

  const vImages = {
    hero: new Image(),
    walk: new Image(),
    angry: new Image(),
    drink: new Image()
  };
  vImages.hero.src = './assets/jogee-hero.png';
  vImages.walk.src = './assets/poses/walk.png';
  vImages.angry.src = './assets/expressions/angry.png';
  vImages.drink.src = './assets/poses/drink.png';

  function playSceneChime(sceneIdx) {
    if (videoMuted) return;
    if (!vAudioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      vAudioCtx = new Ctx();
    }
    if (!vAudioCtx) return;
    if (vAudioCtx.state === 'suspended') vAudioCtx.resume().catch(() => {});
    const notes = [523.25, 587.33, 659.25, 783.99];
    const now = vAudioCtx.currentTime;
    const osc = vAudioCtx.createOscillator();
    const g = vAudioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(notes[sceneIdx % notes.length], now);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(g);
    g.connect(vAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  function renderScenesList(activeIdx) {
    const list = document.getElementById('sceneList');
    list.innerHTML = '';
    VIDEO_SCENES.forEach((sc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `scene-btn ${idx === activeIdx ? 'active' : ''}`;
      btn.innerHTML = `
        <span>${lang === 'ko' ? sc.koTitle : sc.zhTitle}</span>
        <span class="scene-time">00:${String(sc.start).padStart(2, '0')}</span>
      `;
      btn.addEventListener('click', () => {
        videoTime = sc.start + 0.05;
        lastChimeScene = -1;
        drawVideoFrame();
        if (!videoPlaying) startVideo();
      });
      list.appendChild(btn);
    });
  }

  function drawVideoFrame() {
    const sceneIdx = Math.min(3, Math.floor(videoTime / 4));
    const sc = VIDEO_SCENES[sceneIdx];
    const localT = videoTime - sc.start;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const grad = vCtx.createLinearGradient(0, 0, 0, 560);
    grad.addColorStop(0, cssToken('--pxt-video-stop-1'));
    grad.addColorStop(0.75, cssToken('--pxt-video-stop-2'));
    grad.addColorStop(1, cssToken('--pxt-video-stop-3'));
    vCtx.fillStyle = grad;
    vCtx.fillRect(0, 0, 360, 560);

    for (let i = 0; i < 6; i++) {
      const fx = 42 + i * 56;
      const fy = 90 + Math.sin(videoTime * 1.8 + i) * (reduced ? 0 : 12);
      vCtx.fillStyle = cssToken('--pxt-video-grape');
      vCtx.beginPath();
      vCtx.arc(fx, fy, 18, 0, Math.PI * 2);
      vCtx.fill();
    }

    vCtx.fillStyle = cssToken('--pxt-main');
    vCtx.beginPath();
    vCtx.roundRect(24, 24, 312, 42, 21);
    vCtx.fill();
    vCtx.fillStyle = cssToken('--pxt-ink-on-main');
    vCtx.font = 'bold 15px "Noto Sans SC", "Noto Sans KR", sans-serif';
    vCtx.textAlign = 'center';
    vCtx.fillText(lang === 'ko' ? sc.koTitle : sc.zhTitle, 180, 50);

    const sprite = vImages[sc.imgKey];
    const bounceY = reduced ? 0 : Math.sin(localT * 5) * 10;
    const sway = reduced ? 0 : Math.sin(localT * 3) * 0.04;
    vCtx.save();
    vCtx.translate(180, 265 + bounceY);
    vCtx.rotate(sway);
    if (sprite && sprite.complete) {
      vCtx.drawImage(sprite, -110, -110, 220, 220);
    }
    vCtx.restore();

    vCtx.fillStyle = cssToken('--pxt-video-sub-bg');
    vCtx.strokeStyle = cssToken('--pxt-main');
    vCtx.lineWidth = 2.5;
    vCtx.beginPath();
    vCtx.roundRect(20, 416, 320, 114, 18);
    vCtx.fill();
    vCtx.stroke();

    vCtx.fillStyle = cssToken('--pxt-text');
    vCtx.font = 'bold 17px "Noto Sans SC", "Noto Sans KR", sans-serif';
    wrapCanvasText(vCtx, lang === 'ko' ? sc.koSub : sc.zhSub, 180, 460, 286, 26);

    document.getElementById('videoProgress').style.width = `${(videoTime / TOTAL_DUR) * 100}%`;
    document.getElementById('videoTimeLabel').textContent =
      `00:${String(Math.floor(videoTime)).padStart(2, '0')} / 00:${TOTAL_DUR}`;

    if (sceneIdx !== lastChimeScene) {
      lastChimeScene = sceneIdx;
      renderScenesList(sceneIdx);
      if (videoPlaying) playSceneChime(sceneIdx);
    }
  }

  function videoLoop(now) {
    videoRaf = null;
    if (!videoPlaying) return;
    const dt = Math.min(0.05, (now - lastTick) / 1000);
    lastTick = now;
    videoTime += dt;
    if (videoTime >= TOTAL_DUR) {
      videoTime = 0;
      lastChimeScene = -1;
    }
    drawVideoFrame();
    if (videoPlaying) {
      videoRaf = requestAnimationFrame(videoLoop);
    }
  }

  const shortVideos = Array.from(document.querySelectorAll('.short-reel-video'));

  function pauseAllHtmlVideos(exceptEl = null) {
    shortVideos.forEach((v) => {
      if (v !== exceptEl && !v.paused) v.pause();
    });
    const localVid = document.getElementById('localVideoPlayer');
    if (localVid && localVid !== exceptEl && !localVid.paused) {
      localVid.pause();
    }
  }

  shortVideos.forEach((vid) => {
    vid.addEventListener('play', () => {
      if (videoPlaying) pauseVideo();
      pauseAllHtmlVideos(vid);
    });
  });

  function startVideo() {
    pauseAllHtmlVideos();
    videoPlaying = true;
    document.getElementById('videoPlayBtn').textContent = TEXT.videoPause[lang];
    lastTick = performance.now();
    if (!videoRaf) videoRaf = requestAnimationFrame(videoLoop);
  }

  function pauseVideo() {
    videoPlaying = false;
    document.getElementById('videoPlayBtn').textContent = TEXT.videoPlay[lang];
    if (videoRaf) {
      cancelAnimationFrame(videoRaf);
      videoRaf = null;
    }
  }

  document.getElementById('videoPlayBtn').addEventListener('click', () => {
    if (videoPlaying) pauseVideo();
    else startVideo();
  });

  document.getElementById('videoMuteBtn').addEventListener('click', () => {
    videoMuted = !videoMuted;
    document.getElementById('videoMuteBtn').textContent = videoMuted ? '🔇' : '🔊';
  });

  // Local video preview input
  const localVideoInput = document.getElementById('localVideoInput');
  const localVideoPlayer = document.getElementById('localVideoPlayer');
  const backToAnimBtn = document.getElementById('backToAnimBtn');
  let localObjUrl = null;

  localVideoInput.addEventListener('change', () => {
    const file = localVideoInput.files && localVideoInput.files[0];
    if (!file) return;
    pauseVideo();
    pauseAllHtmlVideos(localVideoPlayer);
    if (localObjUrl) URL.revokeObjectURL(localObjUrl);
    localObjUrl = URL.createObjectURL(file);
    vCanvas.style.display = 'none';
    localVideoPlayer.style.display = 'block';
    localVideoPlayer.src = localObjUrl;
    backToAnimBtn.classList.remove('is-hidden');
  });

  localVideoPlayer.addEventListener('play', () => {
    if (videoPlaying) pauseVideo();
    pauseAllHtmlVideos(localVideoPlayer);
  });

  backToAnimBtn.addEventListener('click', () => {
    localVideoPlayer.pause();
    localVideoPlayer.style.display = 'none';
    vCanvas.style.display = 'block';
    backToAnimBtn.classList.add('is-hidden');
  });

  // 6. Current Apps Tab stats & inline switcher
  function renderStats() {
    const statA = document.getElementById('statAppA');
    const statB = document.getElementById('statAppB');
    let todayCount = 0;
    let streak = 0;
    try {
      const rawA = JSON.parse(localStorage.getItem('jogee_app_a_v1') || '{}');
      const today = JogeeCommon.getTodayStr();
      const dayRec = rawA.days && rawA.days[today];
      todayCount = dayRec && Array.isArray(dayRec.habits) ? dayRec.habits.length : 0;
      streak = rawA.streak || 0;
    } catch {}
    statA.textContent = lang === 'ko'
      ? `오늘 완료: ${todayCount}/4 · 연속 ${streak}일`
      : `今日已完成：${todayCount}/4 · 连续 ${streak} 天`;

    let bestScore = 0;
    try {
      const rawB = JSON.parse(localStorage.getItem('jogee_app_b_v1') || '{}');
      bestScore = rawB.bestScore || 0;
    } catch {}
    statB.textContent = lang === 'ko'
      ? `최고 점수: ${bestScore}점`
      : `历史最高分：${bestScore} 分`;
  }

  document.querySelectorAll('.inline-app-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const frame = document.getElementById('inlineAppFrame');
      frame.src = btn.getAttribute('data-src');
      frame.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    });
  });

  // 7. Language render
  function renderLang() {
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'zh-CN';
    document.title = TEXT.pageTitle[lang];
    document.getElementById('langToggle').textContent = lang === 'ko' ? '中文' : '한국어';
    document.querySelectorAll('[data-t]').forEach((el) => {
      const k = el.getAttribute('data-t');
      if (TEXT[k] && TEXT[k][lang]) {
        el.textContent = TEXT[k][lang];
      }
    });
    document.getElementById('videoPlayBtn').textContent = videoPlaying ? TEXT.videoPause[lang] : TEXT.videoPlay[lang];
    if (!hasCustomStickerCaption) {
      document.getElementById('stickerCustomInput').value = selectedSticker[lang];
    }
    renderStickers();
    updateStickerPreview();
    renderComic();
    renderStats();
    lastChimeScene = -1;
    drawVideoFrame();
  }

  function applyLanguage(next) {
    lang = next;
    renderLang();
    window.dispatchEvent(new Event('jogee-lang-changed'));
  }

  document.getElementById('langToggle').addEventListener('click', () => {
    applyLanguage(JogeeCommon.setLang(lang === 'zh' ? 'ko' : 'zh'));
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    let saved;
    try { saved = sessionStorage.getItem('guohe_lang_v1'); } catch (_) {}
    if ((saved === 'zh' || saved === 'ko') && saved !== lang) applyLanguage(saved);
  });

  // PWA install prompt
  let deferredPrompt = null;
  const installBtn = document.getElementById('installBtn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove('is-hidden');
  });
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.classList.add('is-hidden');
  });

  renderLang();
})();
