(() => {
  'use strict';

  // 只使用一个 localStorage 键（P41 规范）
  const STORAGE_KEY = 'bodapao_luck_diary_v1';
  const TOWN_LANG_KEY = 'guohe_lang_v1';

  // 表情资源映射表（P32 规范）
  const EXPRESSIONS = {
    happy: '../assets/sprite/happy.png',
    proud: '../assets/sprite/proud.png',
    sad: '../assets/sprite/sad.png',
    surprised: '../assets/sprite/surprised.png',
    calm: '../assets/sprite/calm.png',
    thinking: '../assets/sprite/thinking.png',
    celebrate: '../assets/sprite/celebrate.png',
    poseShare: '../assets/sprite/pose-share.png',
    poseThink: '../assets/sprite/pose-think.png',
    poseClover: '../assets/sprite/pose-clover.png'
  };

  // 所有页面文字集中到 TEXT = { key: { ko, zh } }（P32 规范）
  const TEXT = {
    backRoom: { zh: '返回菠大炮房间', ko: '보대포 방으로' },
    appTitle: { zh: '好运分享日记', ko: '행운 나눔 일기' },
    appSub: { zh: '菠大炮 · 阳光幸运星', ko: '파대포 · 햇살 행운요정' },
    langToggle: { zh: '한국어', ko: '中文' },
    tabToday: { zh: '今日记录', ko: '오늘 기록' },
    tabCalendar: { zh: '好运月历', ko: '행운 달력' },
    tabGifts: { zh: '礼物罐', ko: '선물함' },
    emptyHint: {
      zh: '还没有记录呢~ 只要 10 秒，和菠大炮分享今天一件小开心吧！',
      ko: '아직 기록이 없어요~ 10초만 투자해 파대포에게 오늘의 작은 기쁨을 나눠주세요!'
    },
    firstStepBtn: { zh: '第一步 · 记下第一份好运', ko: '첫 걸음 · 첫 행운 기록하기' },
    pickMood: { zh: '选一个菠大炮心情印章', ko: '파대포 기분 도장 고르기' },
    writeLabel: { zh: '今天想分享的小事或心情', ko: '오늘 나누고 싶은 한 줄' },
    placeholder: {
      zh: '小事也可以！比如：喝到好喝的菠萝汁、作业写完啦…',
      ko: '사소한 것도 좋아요! 예: 맛있는 음료 마심, 과제 끝남…'
    },
    saveBtn: { zh: '保存今天的好运 🍍', ko: '오늘의 행운 저장 🍍' },
    updateBtn: { zh: '更新今天的记录 ✨', ko: '오늘 기록 수정 ✨' },
    shareBtn: { zh: '保存 1080×1350 好运卡片', ko: '1080×1350 행운 카드 저장' },
    recordedBadge: { zh: '今日已分享', ko: '오늘 기록 완료' },
    pendingBadge: { zh: '待分享', ko: '기록 대기' },
    streakLabel: { zh: '连续 {n} 天', ko: '연속 {n}일' },
    monthCountLabel: { zh: '本月 {n} 天', ko: '이번 달 {n}일' },
    monthGoalWait: { zh: '本月再记 {n} 天，菠大炮就为你鼓掌庆祝！', ko: '이번 달 {n}일만 더 채우면 파대포가 박수 쳐줘요!' },
    monthGoalDone: { zh: '太棒了！本月已满 {n} 天，好运常在！', ko: '최고예요! 이번 달 {n}일 달성, 행운이 가득!' },
    giftTitle: { zh: '菠大炮的分享礼物罐', ko: '파대포의 나눔 선물함' },
    giftSub: { zh: '每次写下当日好运，菠大炮都会从随身道具里挑一份甜蜜送给你~', ko: '오늘의 행운을 기록할 때마다 파대포가 소품 선물을 하나씩 넣어줘요~' },
    privacyNote: { zh: '记录只保存在这台手机里 · 不会扣分也不会责怪你', ko: '기록은 이 폰에만 저장돼요 · 벌점도 잔소리도 없어요' },
    emptyInputWarn: { zh: '先写一句今天的小事吧~ 哪怕两个字也可以！', ko: '오늘의 한 줄을 먼저 적어주세요~ 짧은 한마디도 좋아요!' },
    storageFullWarn: { zh: '手机存储空间快满啦，建议先导出卡片保存哦！', ko: '저장 공간이 부족해요. 먼저 카드로 저장해 두는 걸 추천해요!' },
    savedCardToast: { zh: '好运卡片已生成！', ko: '행운 카드가 저장되었어요!' },
    skip: { zh: '跳过', ko: '건너뛰기' },
    next: { zh: '下一页', ko: '다음' },
    startNow: { zh: '开始记录好运', ko: '행운 기록 시작' },
    weekdays: {
      zh: ['日', '一', '二', '三', '四', '五', '六'],
      ko: ['일', '월', '화', '수', '목', '금', '토']
    }
  };

  const MOODS = [
    { id: 'happy', img: EXPRESSIONS.happy, zh: '开心', ko: '기쁨' },
    { id: 'proud', img: EXPRESSIONS.proud, zh: '超赞', ko: '뿌듯' },
    { id: 'calm', img: EXPRESSIONS.calm, zh: '惬意', ko: '평온' },
    { id: 'thinking', img: EXPRESSIONS.thinking, zh: '思考', ko: '생각' },
    { id: 'sad', img: EXPRESSIONS.sad, zh: '求抱', ko: '위로' }
  ];

  const QUICK_PROMPTS = [
    { zh: '喝到了喜欢的饮品 🍹', ko: '맛있는 음료를 마셨어요 🍹' },
    { zh: '顺利完成了一件小事 ✅', ko: '작은 일 하나를 잘 끝냈어요 ✅' },
    { zh: '看到温暖的阳光或晚霞 ☀️', ko: '따뜻한 햇살을 봤어요 ☀️' }
  ];

  const GIFTS = [
    { id: 'juice', icon: '🍍', zh: '冰镇菠萝汁', ko: '시원한 파인애플 주스' },
    { id: 'clover', icon: '🍀', zh: '四叶幸运草', ko: '네잎 클로버' },
    { id: 'glasses', icon: '🕶️', zh: '阳光圆墨镜', ko: '노란 둥근 선글라스' },
    { id: 'crown', icon: '👑', zh: '幸运小皇冠', ko: '행운의 작은 왕관' },
    { id: 'star', icon: '🌟', zh: '元气小星星', ko: '반짝 행운 별' },
    { id: 'heart', icon: '💛', zh: '炽热分享心', ko: '따뜻한 나눔 하트' }
  ];

  const INTRO_CARDS = [
    {
      img: EXPRESSIONS.poseShare,
      title: { zh: '嗨！我是菠大炮 🍍', ko: '안녕! 나는 파대포야 🍍' },
      desc: {
        zh: '戴着黄色圆墨镜的“阳光幸运星”，最喜欢把好运和甜甜的菠萝汁分享给你！',
        ko: '노란 선글라스를 쓴 햇살 행운요정! 행운과 달콤한 파인애플 주스를 나누는 걸 좋아해.'
      }
    },
    {
      img: EXPRESSIONS.poseThink,
      title: { zh: '只记小事，绝不扣分', ko: '작은 기록만, 벌점은 없어' },
      desc: {
        zh: '每天花 10 秒写一句话，哪怕昨天忘了也完全没关系。“先想一想，总会有办法！”',
        ko: '하루 10초 한 줄이면 충분해. 어제를 빼먹어도 괜찮아. “생각해 보면 다 방법이 있어!”'
      }
    },
    {
      img: EXPRESSIONS.poseClover,
      title: { zh: '越分享，好运越多！', ko: '나눌수록 커지는 행운!' },
      desc: {
        zh: '每次记录我都会回赠你一个小礼物，本月写满 10 天还会跳起来为你庆祝哦~',
        ko: '기록할 때마다 작은 선물을 줄게. 한 달에 10일 채우면 신나게 점프하며 축하해 줄게!'
      }
    }
  ];

  // P27 反应规则表：所有反应只在一处 react(situation) 处理
  const REACTION_RULES = {
    first_visit: {
      expr: 'surprised',
      anim: 'wave',
      lines: {
        zh: [
          '好东西要一起分享！点下面的按钮开始吧~',
          '阳光幸运星菠大炮报到！今天有什么开心的事吗？',
          '10 秒就能记完，快把今天装进好运罐里吧！',
          '我给你备好了冰镇菠萝汁，写一句就送你！',
          '多吃菠萝，好运常在！今天也加油哦~'
        ],
        ko: [
          '좋은 건 함께 나눠야지! 아래 버튼을 눌러 시작해 봐~',
          '햇살 행운요정 파대포 등장! 오늘 기분 좋은 일 있었어?',
          '10초면 충분해! 오늘의 기분을 행운함에 담아보자!',
          '시원한 파인애플 주스 준비했어. 한 줄 쓰면 바로 줄게!',
          '행운이 찾아올 거야! 오늘도 파이팅~'
        ]
      }
    },
    idle: {
      expr: 'happy',
      anim: '',
      lines: {
        zh: [
          '多吃菠萝，好运常在！今天想分享什么？',
          '先想一想，今天有没有哪怕一件让你微笑的小事？',
          '太阳晒得暖洋洋的，来选个表情印章吧~',
          '好东西要一起分享！我一直在听你说哦。',
          '今天也要照顾好自己，喝口水再写一句吧！'
        ],
        ko: [
          '오늘도 행운 가득! 무슨 이야기를 나눠볼까?',
          '오늘 너를 미소 짓게 한 작은 일이 있었니?',
          '햇살이 따뜻해~ 오늘의 기분 도장을 골라봐!',
          '좋은 건 같이 나눌수록 커져! 내가 다 들어줄게.',
          '물 한 잔 마시고 편하게 한 줄 남겨봐~'
        ]
      }
    },
    recorded: {
      expr: 'happy',
      anim: 'bounce',
      lines: {
        zh: [
          '今天也顺利记下来啦！好东西就要一起分享~',
          '叮咚！你的今日份好运已经安全存进罐子里啦！',
          '写得好棒！菠大炮把这杯菠萝汁分给你一半 🍍',
          '记住这一刻的甜度，明天也会顺顺利利的！',
          '收到你的心情啦，阳光幸运星为你充能完毕！'
        ],
        ko: [
          '오늘도 잘 기록했네! 좋은 건 역시 함께 나눠야 해~',
          '딩동! 오늘의 행운이 행운함에 안전하게 저장됐어!',
          '정말 잘했어! 파인애플 주스 반 잔 나눠줄게 🍍',
          '이 달콤한 기분 그대로 내일도 술술 풀릴 거야!',
          '네 마음 잘 받았어! 햇살 에너지 충전 완료!'
        ]
      }
    },
    completed: {
      expr: 'proud',
      anim: 'jump',
      lines: {
        zh: [
          '好运来啦！我就知道你超棒的！✨',
          '太厉害了吧！举起四叶草为你庆祝好运！🍀',
          '多吃菠萝，好运常在！这份礼物归你啦！',
          '连续闪耀中！戴上墨镜也是挡不住的优秀~',
          '耶！你和菠大炮一起把平凡的一天变甜了！'
        ],
        ko: [
          '행운이 왔어! 넌 역시 해낼 줄 알았어! ✨',
          '대단해! 네잎클로버 들고 신나게 축하해 줄게! 🍀',
          '행운 상시 대기 중! 이 선물은 네 거야!',
          '선글라스로도 가릴 수 없는 눈부신 성실함~',
          '야호! 파대포와 함께 평범한 하루를 달콤하게 바꿨네!'
        ]
      }
    },
    missed_yesterday: {
      expr: 'sad',
      anim: '',
      lines: {
        zh: [
          '昨天有点忙吧？没关系，先想一想，总会有办法的！',
          '昨天漏掉也没事哦~ 菠大炮绝不扣分，今天回来就好！',
          '忙起来的时候歇一歇很正常，来喝一口菠萝汁缓缓吧。',
          '昨天辛苦啦，不用补写，把今天的开心分享给我就好！',
          '太阳每天都会重新升起，今天也是新的好运开始~'
        ],
        ko: [
          '어제는 좀 바빴나 보네? 괜찮아, 생각해 보면 다 방법이 있어!',
          '어제 빼먹어도 괜찮아~ 벌점 같은 건 없으니까 오늘 오면 됐지!',
          '바쁠 땐 쉬어가는 것도 중요해. 주스 한 모금 마시고 천천히 하자.',
          '어제 수고 많았어. 밀린 숙제처럼 생각 말고 오늘 얘기만 들려줘!',
          '태양은 매일 새로 뜨잖아, 오늘부터 또 새로운 행운 시작이야~'
        ]
      }
    },
    long_time_no_see: {
      expr: 'surprised',
      anim: 'wave',
      lines: {
        zh: [
          '哇——好久不见！菠大炮一直在等你回来呢！',
          '终于见到你啦！快戴好太阳镜，接住这波久违的好运！',
          '好久没聊天了，这几天一定经历了不少事吧？',
          '欢迎回来！先把过去放一边，今天也一起喝菠萝汁吧~',
          '惊喜出现！只要你打开这里，好运就随时在线！'
        ],
        ko: [
          '와— 정말 오랜만이야! 파대포가 계속 기다리고 있었어!',
          '드디어 다시 만났네! 오랜만의 행운을 한가득 받아 가!',
          '그동안 바빴지? 오랜만에 오니까 너무 반갑다!',
          '어서 와! 지난 일은 잠시 내려놓고 오늘 주스 한 잔 어때~',
          '깜짝 재회! 네가 언제든 열면 행운은 바로 여기 있어!'
        ]
      }
    }
  };

  // --- 状态与工具函数 ---
  function getTodayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function diffDays(fromKey, toKey) {
    const [y1, m1, d1] = fromKey.split('-').map(Number);
    const [y2, m2, d2] = toKey.split('-').map(Number);
    const a = new Date(y1, m1 - 1, d1);
    const b = new Date(y2, m2 - 1, d2);
    return Math.round((b - a) / 86400000);
  }

  function defaultState() {
    return {
      lang: 'zh',
      introSeen: false,
      entries: {},
      gifts: {}
    };
  }

  function resolveInitialLang(storedLang) {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'ko' || q === 'zh') return q;
    } catch (_) {}
    try {
      const s = sessionStorage.getItem(TOWN_LANG_KEY);
      if (s === 'ko' || s === 'zh') return s;
    } catch (_) {}
    return storedLang === 'ko' ? 'ko' : 'zh';
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const base = defaultState();
        base.lang = resolveInitialLang(base.lang);
        return base;
      }
      const parsed = JSON.parse(raw);
      return {
        lang: resolveInitialLang(parsed.lang),
        introSeen: Boolean(parsed.introSeen),
        entries: parsed.entries && typeof parsed.entries === 'object' ? parsed.entries : {},
        gifts: parsed.gifts && typeof parsed.gifts === 'object' ? parsed.gifts : {}
      };
    } catch {
      const base = defaultState();
      base.lang = resolveInitialLang(base.lang);
      return base;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch {
      react('idle', t('storageFullWarn'));
      return false;
    }
  }

  let state = loadState();
  let selectedMood = 'happy';
  let currentTab = 'today';
  let viewDate = new Date();
  let selectedCalKey = null;
  let introIndex = 0;

  function t(key, vars = {}) {
    const entry = TEXT[key];
    if (!entry) return '';
    let str = entry[state.lang] || entry.zh;
    Object.keys(vars).forEach((k) => {
      str = str.replace(`{${k}}`, String(vars[k]));
    });
    return str;
  }

  // 统一角色反应出口（P27）
  function react(situation, customText = '') {
    const rule = REACTION_RULES[situation] || REACTION_RULES.idle;
    const img = document.getElementById('mascot-img');
    const bubble = document.getElementById('bubble-text');
    const burst = document.getElementById('star-burst');

    img.src = EXPRESSIONS[rule.expr] || EXPRESSIONS.happy;

    if (customText) {
      bubble.textContent = customText;
    } else {
      const pool = rule.lines[state.lang] || rule.lines.zh;
      bubble.textContent = pool[Math.floor(Math.random() * pool.length)];
    }

    img.classList.remove('anim-bounce', 'anim-jump', 'anim-wave');
    burst.classList.remove('active');
    void img.offsetWidth; // 强制重排以重播动画

    if (rule.anim === 'bounce') img.classList.add('anim-bounce');
    if (rule.anim === 'wave') img.classList.add('anim-wave');
    if (rule.anim === 'jump') {
      img.classList.add('anim-jump');
      burst.classList.add('active');
    }
  }

  function computeStats() {
    const keys = Object.keys(state.entries).sort();
    const todayKey = getTodayKey();
    let streak = 0;
    if (keys.length > 0) {
      let cursor = state.entries[todayKey] ? todayKey : null;
      if (!cursor) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yKey = getTodayKey(yesterday);
        if (state.entries[yKey]) cursor = yKey;
      }
      while (cursor && state.entries[cursor]) {
        streak += 1;
        const [y, m, d] = cursor.split('-').map(Number);
        const prev = new Date(y, m - 1, d - 1);
        cursor = getTodayKey(prev);
      }
    }
    const prefix = todayKey.slice(0, 7);
    const monthCount = keys.filter((k) => k.startsWith(prefix)).length;
    return { total: keys.length, streak, monthCount, latestKey: keys[keys.length - 1] || null };
  }

  function evaluateInitialSituation() {
    const stats = computeStats();
    if (stats.total === 0) {
      react('first_visit');
      return;
    }
    const todayKey = getTodayKey();
    if (state.entries[todayKey]) {
      react(stats.monthCount >= 10 ? 'completed' : 'idle');
      return;
    }
    const gap = diffDays(stats.latestKey, todayKey);
    if (gap >= 3) {
      react('long_time_no_see');
    } else if (gap === 2) {
      react('missed_yesterday');
    } else {
      react('idle');
    }
  }

  // --- 渲染模块 ---
  function renderTexts() {
    document.documentElement.lang = state.lang === 'ko' ? 'ko' : 'zh-CN';
    const backEl = document.getElementById('t-backRoom');
    if (backEl) backEl.textContent = t('backRoom');
    document.getElementById('t-appTitle').textContent = t('appTitle');
    document.getElementById('t-appSub').textContent = t('appSub');
    document.getElementById('btn-lang').textContent = t('langToggle');
    document.getElementById('t-tabToday').textContent = t('tabToday');
    document.getElementById('t-tabCalendar').textContent = t('tabCalendar');
    document.getElementById('t-tabGifts').textContent = t('tabGifts');
    document.getElementById('t-emptyHint').textContent = t('emptyHint');
    document.getElementById('btn-first-step').textContent = t('firstStepBtn');
    document.getElementById('t-pickMood').textContent = t('pickMood');
    document.getElementById('t-writeLabel').textContent = t('writeLabel');
    document.getElementById('diary-input').placeholder = t('placeholder');
    document.getElementById('btn-share-card').textContent = t('shareBtn');
    document.getElementById('t-giftTitle').textContent = t('giftTitle');
    document.getElementById('t-giftSub').textContent = t('giftSub');
    document.getElementById('t-privacyNote').textContent = t('privacyNote');
    document.getElementById('btn-intro-skip').textContent = t('skip');
  }

  function renderMoodGrid() {
    const grid = document.getElementById('mood-grid');
    grid.innerHTML = '';
    MOODS.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mood-btn ${selectedMood === m.id ? 'selected' : ''}`;
      btn.setAttribute('aria-pressed', selectedMood === m.id ? 'true' : 'false');
      btn.innerHTML = `<img src="${m.img}" alt="${m[state.lang]}" /><span>${m[state.lang]}</span>`;
      btn.addEventListener('click', () => {
        selectedMood = m.id;
        renderMoodGrid();
      });
      grid.appendChild(btn);
    });
  }

  function renderPromptChips() {
    const wrap = document.getElementById('prompt-chips');
    wrap.innerHTML = '';
    QUICK_PROMPTS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn';
      btn.textContent = p[state.lang];
      btn.addEventListener('click', () => {
        const input = document.getElementById('diary-input');
        input.value = p[state.lang];
        updateCharCount();
        input.focus();
      });
      wrap.appendChild(btn);
    });
  }

  function updateCharCount() {
    const len = document.getElementById('diary-input').value.length;
    document.getElementById('char-count').textContent = `${len}/140`;
  }

  function renderTodayView() {
    const stats = computeStats();
    document.getElementById('pill-streak').textContent = t('streakLabel', { n: stats.streak });
    document.getElementById('pill-month').textContent = t('monthCountLabel', { n: stats.monthCount });

    const todayKey = getTodayKey();
    const existing = state.entries[todayKey];
    const emptyState = document.getElementById('empty-state');
    const recordPanel = document.getElementById('record-panel');

    if (stats.total === 0 && !recordPanel.dataset.forceOpen) {
      emptyState.classList.remove('hidden');
      recordPanel.classList.add('hidden');
    } else {
      emptyState.classList.add('hidden');
      recordPanel.classList.remove('hidden');
    }

    document.getElementById('today-date-label').textContent = todayKey;
    const badge = document.getElementById('today-status-badge');
    const saveBtn = document.getElementById('btn-save');
    const shareBtn = document.getElementById('btn-share-card');
    const input = document.getElementById('diary-input');

    if (existing) {
      badge.textContent = t('recordedBadge');
      saveBtn.textContent = t('updateBtn');
      shareBtn.classList.remove('hidden');
      if (!input.dataset.dirty) {
        input.value = existing.text;
        selectedMood = existing.mood;
      }
    } else {
      badge.textContent = t('pendingBadge');
      saveBtn.textContent = t('saveBtn');
      shareBtn.classList.add('hidden');
    }
    updateCharCount();
    renderMoodGrid();
    renderPromptChips();
  }

  function renderCalendar() {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
    document.getElementById('cal-month-title').textContent =
      state.lang === 'ko' ? `${year}년 ${month + 1}월` : `${year} 年 ${month + 1} 月`;

    const monthCount = Object.keys(state.entries).filter((k) => k.startsWith(prefix)).length;
    const banner = document.getElementById('cal-goal-banner');
    if (monthCount >= 10) {
      banner.textContent = t('monthGoalDone', { n: monthCount });
    } else {
      banner.textContent = t('monthGoalWait', { n: 10 - monthCount });
    }

    const wd = document.getElementById('cal-weekdays');
    wd.innerHTML = '';
    TEXT.weekdays[state.lang].forEach((d) => {
      const s = document.createElement('span');
      s.textContent = d;
      wd.appendChild(s);
    });

    const grid = document.getElementById('cal-grid');
    grid.innerHTML = '';
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayKey = getTodayKey();

    for (let i = 0; i < firstDay; i += 1) {
      const blank = document.createElement('div');
      blank.className = 'cal-cell empty';
      grid.appendChild(blank);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const key = `${prefix}-${String(day).padStart(2, '0')}`;
      const entry = state.entries[key];
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cal-cell';
      if (key === todayKey) cell.classList.add('is-today');
      if (entry) cell.classList.add('has-entry');

      if (entry) {
        const moodObj = MOODS.find((m) => m.id === entry.mood) || MOODS[0];
        cell.innerHTML = `<span>${day}</span><img src="${moodObj.img}" alt="${moodObj[state.lang]}" />`;
      } else {
        cell.innerHTML = `<span>${day}</span>`;
      }

      cell.addEventListener('click', () => {
        selectedCalKey = key;
        renderCalDetail();
      });
      grid.appendChild(cell);
    }
    renderCalDetail();
  }

  function renderCalDetail() {
    const box = document.getElementById('cal-detail');
    if (!selectedCalKey || !state.entries[selectedCalKey]) {
      box.classList.add('hidden');
      return;
    }
    const entry = state.entries[selectedCalKey];
    const moodObj = MOODS.find((m) => m.id === entry.mood) || MOODS[0];
    box.classList.remove('hidden');
    box.textContent = '';
    const strong = document.createElement('strong');
    strong.textContent = `${selectedCalKey} · ${moodObj[state.lang]}: `;
    const span = document.createElement('span');
    span.textContent = entry.text;
    box.appendChild(strong);
    box.appendChild(span);
  }

  function renderGifts() {
    const grid = document.getElementById('gift-grid');
    grid.innerHTML = '';
    GIFTS.forEach((g) => {
      const count = state.gifts[g.id] || 0;
      const item = document.createElement('div');
      item.className = `gift-item ${count > 0 ? 'unlocked' : ''}`;
      item.innerHTML = `
        <span class="gift-icon">${count > 0 ? g.icon : '🔒'}</span>
        <span class="gift-name">${g[state.lang]}</span>
        <span class="gift-count">${count > 0 ? `× ${count}` : (state.lang === 'ko' ? '미획득' : '待解锁')}</span>
      `;
      grid.appendChild(item);
    });
  }

  // --- 保存当日记录 ---
  function handleSave() {
    const input = document.getElementById('diary-input');
    const text = input.value.trim();
    if (!text) {
      input.classList.remove('shake');
      void input.offsetWidth;
      input.classList.add('shake');
      react('idle', t('emptyInputWarn'));
      return;
    }

    const todayKey = getTodayKey();
    const isNewToday = !state.entries[todayKey];
    let giftId = isNewToday ? null : state.entries[todayKey].giftId;

    if (isNewToday) {
      const pick = GIFTS[Math.floor(Math.random() * GIFTS.length)];
      giftId = pick.id;
      state.gifts[giftId] = (state.gifts[giftId] || 0) + 1;
    }

    state.entries[todayKey] = {
      mood: selectedMood,
      text,
      giftId,
      ts: Date.now()
    };
    delete input.dataset.dirty;
    if (!saveState()) return;

    const stats = computeStats();
    if (stats.monthCount >= 10 || isNewToday) {
      react(stats.monthCount >= 10 || stats.streak >= 3 ? 'completed' : 'recorded');
    } else {
      react('recorded');
    }
    renderAll();
  }

  // --- Canvas 生成 1080×1350 结果卡并保存/分享（P31） ---
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = Array.from(text);
    let line = '';
    let curY = y;
    for (let i = 0; i < chars.length; i += 1) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxWidth && i > 0) {
        ctx.fillText(line, x, curY);
        line = chars[i];
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
  }

  function drawVectorMascot(ctx, cx, cy) {
    // 离线 file:// 兜底绘制萌版菠大炮（防止跨域画布污染）
    ctx.fillStyle = '#4F7F37';
    for (let a = -0.5; a <= 0.5; a += 0.25) {
      ctx.save();
      ctx.translate(cx, cy - 120);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, -36, 18, 48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#F4B400';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 20, 110, 130, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF5E1';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 15, 72, 62, 0, 0, Math.PI * 2);
    ctx.fill();
    // 黄色圆框墨镜
    ctx.fillStyle = '#4A3224';
    ctx.strokeStyle = '#FFD038';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx - 28, cy - 18, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 28, cy - 18, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 4, cy - 18);
    ctx.lineTo(cx + 4, cy - 18);
    ctx.stroke();
    // 微笑
    ctx.strokeStyle = '#3B281E';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy + 6, 16, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  function renderShareCardCanvas(imgOrNull, todayKey, entry) {
    const canvas = document.getElementById('share-canvas');
    const ctx = canvas.getContext('2d');
    const W = 1080;
    const H = 1350;

    ctx.fillStyle = '#FFFBF0';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#FFF3C4';
    ctx.beginPath();
    ctx.roundRect(64, 64, W - 128, H - 128, 48);
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#F4B400';
    ctx.stroke();

    ctx.fillStyle = '#3B281E';
    ctx.textAlign = 'center';
    ctx.font = 'bold 54px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.fillText(t('appTitle'), W / 2, 180);

    ctx.fillStyle = '#4F7F37';
    ctx.font = 'bold 34px "Noto Sans SC", "Noto Sans KR", sans-serif';
    const stats = computeStats();
    ctx.fillText(`${todayKey}  ·  ${t('streakLabel', { n: stats.streak })}`, W / 2, 245);

    if (imgOrNull) {
      const size = 400;
      ctx.drawImage(imgOrNull, (W - size) / 2, 290, size, size);
    } else {
      drawVectorMascot(ctx, W / 2, 490);
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(120, 730, W - 240, 420, 36);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#EFE2BF';
    ctx.stroke();

    const moodObj = MOODS.find((m) => m.id === entry.mood) || MOODS[0];
    ctx.fillStyle = '#4F7F37';
    ctx.font = 'bold 36px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.fillText(`# ${moodObj[state.lang]}`, W / 2, 810);

    ctx.fillStyle = '#3B281E';
    ctx.font = '600 40px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'left';
    wrapCanvasText(ctx, entry.text, 175, 895, W - 350, 62);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#6E5649';
    ctx.font = '600 28px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.fillText(`${t('appTitle')} · ${t('appSub')} · ${state.lang === 'ko' ? '과핵진' : '果核镇'}`, W / 2, 1235);

    return canvas;
  }

  function downloadCanvasBlob(blob, fileName) {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    react('completed', t('savedCardToast'));
  }

  function exportShareCard() {
    const todayKey = getTodayKey();
    const entry = state.entries[todayKey];
    if (!entry) return;
    const fileName = `bodapao-diary-${todayKey}.png`;

    const img = new Image();
    img.onload = () => {
      let canvas = renderShareCardCanvas(img, todayKey, entry);
      try {
        canvas.toBlob(async (blob) => {
          if (!blob) return;
          if (navigator.share && navigator.canShare) {
            const file = new File([blob], fileName, { type: 'image/png' });
            if (navigator.canShare({ files: [file] })) {
              try {
                await navigator.share({ files: [file], title: t('appTitle') });
                return;
              } catch {
                // 取消分享则回退下载
              }
            }
          }
          downloadCanvasBlob(blob, fileName);
        }, 'image/png');
      } catch {
        // file:// 协议下画布被本地图片污染时，重绘纯矢量菠大炮确保一定能导出
        canvas = renderShareCardCanvas(null, todayKey, entry);
        canvas.toBlob((blob) => downloadCanvasBlob(blob, fileName), 'image/png');
      }
    };
    img.onerror = () => {
      const canvas = renderShareCardCanvas(null, todayKey, entry);
      canvas.toBlob((blob) => downloadCanvasBlob(blob, fileName), 'image/png');
    };
    img.src = EXPRESSIONS.poseClover;
  }

  // --- 首次自我介绍卡（P28） ---
  function showIntroModal(force = false) {
    if (!force && state.introSeen) return;
    introIndex = 0;
    document.getElementById('intro-modal').classList.remove('hidden');
    renderIntroCard();
  }

  function renderIntroCard() {
    const card = INTRO_CARDS[introIndex];
    document.getElementById('intro-img').src = card.img;
    document.getElementById('intro-title').textContent = card.title[state.lang];
    document.getElementById('intro-desc').textContent = card.desc[state.lang];
    document.getElementById('btn-intro-next').textContent =
      introIndex === INTRO_CARDS.length - 1 ? t('startNow') : t('next');

    const dots = document.getElementById('intro-dots');
    dots.innerHTML = '';
    INTRO_CARDS.forEach((_, idx) => {
      const s = document.createElement('span');
      if (idx === introIndex) s.classList.add('active');
      dots.appendChild(s);
    });
  }

  function closeIntro() {
    state.introSeen = true;
    saveState();
    document.getElementById('intro-modal').classList.add('hidden');
  }

  function switchTab(tabName) {
    currentTab = tabName;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.getElementById('view-today').classList.toggle('hidden', tabName !== 'today');
    document.getElementById('view-calendar').classList.toggle('hidden', tabName !== 'calendar');
    document.getElementById('view-gifts').classList.toggle('hidden', tabName !== 'gifts');

    if (tabName === 'calendar') {
      renderCalendar();
      const prefix = `${viewDate.getFullYear()}-${String(viewDate.getMonth() + 1).padStart(2, '0')}`;
      const monthCount = Object.keys(state.entries).filter((k) => k.startsWith(prefix)).length;
      if (monthCount >= 10) react('completed');
    }
    if (tabName === 'gifts') renderGifts();
  }

  function renderAll() {
    renderTexts();
    renderTodayView();
    if (currentTab === 'calendar') renderCalendar();
    if (currentTab === 'gifts') renderGifts();
  }

  // --- 事件绑定 ---
  function applyLang(nextLang) {
    state.lang = nextLang === 'ko' ? 'ko' : 'zh';
    try { sessionStorage.setItem(TOWN_LANG_KEY, state.lang); } catch (_) {}
    saveState();
    renderAll();
    evaluateInitialSituation();
    if (!document.getElementById('intro-modal').classList.contains('hidden')) {
      renderIntroCard();
    }
  }

  document.getElementById('btn-lang').addEventListener('click', () => {
    applyLang(state.lang === 'zh' ? 'ko' : 'zh');
  });

  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'bodapao-lang' && (e.data.lang === 'zh' || e.data.lang === 'ko')) {
      if (e.data.lang !== state.lang) applyLang(e.data.lang);
    }
  });

  document.getElementById('btn-intro').addEventListener('click', () => showIntroModal(true));
  document.getElementById('btn-intro-skip').addEventListener('click', closeIntro);
  document.getElementById('btn-intro-next').addEventListener('click', () => {
    if (introIndex < INTRO_CARDS.length - 1) {
      introIndex += 1;
      renderIntroCard();
    } else {
      closeIntro();
    }
  });

  document.getElementById('btn-first-step').addEventListener('click', () => {
    const panel = document.getElementById('record-panel');
    panel.dataset.forceOpen = '1';
    renderTodayView();
    document.getElementById('diary-input').focus();
  });

  document.getElementById('diary-input').addEventListener('input', (e) => {
    e.target.dataset.dirty = '1';
    updateCharCount();
  });

  document.getElementById('btn-save').addEventListener('click', handleSave);
  document.getElementById('btn-share-card').addEventListener('click', exportShareCard);

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('cal-prev').addEventListener('click', () => {
    viewDate.setMonth(viewDate.getMonth() - 1);
    selectedCalKey = null;
    renderCalendar();
  });

  document.getElementById('cal-next').addEventListener('click', () => {
    viewDate.setMonth(viewDate.getMonth() + 1);
    selectedCalKey = null;
    renderCalendar();
  });

  // 注册 Service Worker（在 http/https 下生效，file:// 下安全忽略）
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js?v=4').then((reg) => reg.update()).catch(() => {});
  }

  // 嵌入父页预览时隐藏独立返回条
  try {
    if (window.self !== window.top) {
      document.getElementById('standalone-nav')?.classList.add('hidden');
    }
  } catch (_) {}
  try { sessionStorage.setItem(TOWN_LANG_KEY, state.lang); } catch (_) {}

  // 初始化
  renderAll();
  evaluateInitialSituation();
  showIntroModal(false);
})();
