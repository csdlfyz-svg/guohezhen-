/*
 * 实操 1：柚子晚安电台 · 睡前清扫日记（app-a）
 * 升级 & 纠错：
 *  - 修复连点提交导致的重复计包 Bug（isSweeping 互斥锁）
 *  - 修复空输入默认文案在切换中/韩语时不随语言更新的问题（usedFallback 标记）
 *  - 新增快捷短句一键填入、烦恼文字被扫帚真实扫飞动效、纸质票根晚安签、风味柚子干零食柜收集
 *  - 保留唯一 localStorage 键、唯一集中式 react() 反应函数、3 页首次引导、1080×1350 存图分享
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'daidaiyou_goodnight_v1';

  const EXPRESSIONS = {
    idle: '../assets/expressions/idle.png',
    happy: '../assets/expressions/happy.png',
    proud: '../assets/expressions/proud.png',
    sad: '../assets/expressions/sad.png',
    surprised: '../assets/expressions/surprised.png',
    sleep: '../assets/expressions/sleep.png'
  };

  const MOODS = [
    { id: 'happy', emoji: '🌿', labelKey: 'mood_happy' },
    { id: 'calm', emoji: '🍵', labelKey: 'mood_calm' },
    { id: 'daydream', emoji: '🫧', labelKey: 'mood_daydream' },
    { id: 'tired', emoji: '😮‍💨', labelKey: 'mood_tired' },
    { id: 'down', emoji: '🌧️', labelKey: 'mood_down' },
    { id: 'sleepy', emoji: '🌙', labelKey: 'mood_sleepy' }
  ];

  // 6 款风味柚子干收集图鉴
  const SNACK_FLAVORS = [
    { req: 1, key: 'flavor1', color: '#9BC53D', accent: '#69961A', icon: '🍋' },
    { req: 2, key: 'flavor2', color: '#F6CA44', accent: '#C68B0A', icon: '🍯' },
    { req: 4, key: 'flavor3', color: '#F4A56A', accent: '#B85D1F', icon: '🌼' },
    { req: 6, key: 'flavor4', color: '#87B57E', accent: '#3F6B37', icon: '🍵' },
    { req: 8, key: 'flavor5', color: '#78C7B6', accent: '#287A6A', icon: '🌿' },
    { req: 10, key: 'flavor6', color: '#9FA6E8', accent: '#48509E', icon: '✨' }
  ];

  // 课件 P27：4 种核心情况 × 各 5 句随机呆呆柚专属口吻（中/韩双语）
  const REACTION_RULES = {
    recorded: {
      expression: 'happy',
      anim: 'anim-bounce',
      lines: {
        zh: [
          '沙沙扫干净啦！今天也记下来了，看我头顶的绿叶都立起来咯，晚安~',
          '烦恼全扫进星光袋里啦！先吃片柚子干再闭眼吧，晚安哟。',
          '闻到清新的柚子香了吗？今天辛苦你了，安心睡个好觉吧~',
          '我慢半拍地帮你盖好晚安章啦！明天也要慢慢来，不着急哦。',
          '把今天的疲惫交给我打扫就对啦，盖好被子，晚安！'
        ],
        ko: [
          '사각사각 깨끗이 쓸어냈어! 오늘도 기록 완료, 초록 잎이 쫑긋 섰어. 굿나잇~',
          '고민은 별빛 봉투에 쏙 넣었어! 유자칩 하나 먹고 푹 자요, 잘 자.',
          '상큼한 유자 향 느껴져? 오늘도 고생 많았어, 편안한 밤 보내~',
          '반 박자 느리게 굿나잇 도장 꾹 찍었어! 내일도 서두르지 말고 천천히 가자.',
          '오늘 피로는 내가 다 청소해 뒀어! 이불 꼭 덮고 잘 자요.'
        ]
      }
    },
    completed: {
      expression: 'proud',
      anim: 'anim-jump',
      stars: true,
      lines: {
        zh: [
          '哇！！这个月已经陪我清扫好多天啦，我就知道你超棒的！撒柚子星光！',
          '好厉害呀！头顶绿叶已经精神得快飞起来啦，送你特大包元气柚子干！',
          '太棒了！安静角落因为你的每天到来变得亮晶晶的，今晚做个甜梦！',
          '叮咚！元气成就达成！摸摸下巴……你真是最温柔的晚安搭档！',
          '哇塞，坚持照顾自己这么多天，呆呆柚为你跳起来鼓掌啦！'
        ],
        ko: [
          '우와!! 벌써 이렇게 많이 함께 청소했어! 역시 넌 최고야, 반짝반짝!',
          '대단해! 머리 위 초록 잎이 하늘까지 쫑긋 섰어, 특대 유자칩 선물!',
          '네가 매일 들러줘서 조용한 구석이 반짝반짝 빛나고 있어. 달콤한 꿈 꿔!',
          '딩동! 활력 목표 달성! 턱 만지작…… 넌 정말 다정한 굿나잇 파트너야!',
          '스스로를 이렇게 잘 챙겨주다니, 멍유자가 폴짝 뛰며 박수 칠게!'
        ]
      }
    },
    missedOne: {
      expression: 'sad',
      anim: '',
      lines: {
        zh: [
          '昨天有点忙吧？没关系的哦，先接住这包柚子干，今晚我们慢慢来~',
          '漏掉一天完全不会扣分！赶工累坏了吧？我一直留着安静角落等你呢。',
          '昨天没来也没关系呀，呆呆柚本来就慢半拍，今天再一起扫走疲惫吧！',
          '辛苦啦，先吃片柚子干喘口气吧，不需要勉强自己每天都完美哦。',
          '昨天一定忙得团团转吧？这里没有人催促你，今晚好好睡一觉就好~'
        ],
        ko: [
          '어제는 좀 바빴지? 전혀 괜찮아! 이 유자칩 먼저 먹고 오늘 천천히 하자~',
          '하루 빠져도 벌점은 절대 없어! 마감하느라 지쳤지? 조용한 구석 비워 뒀어.',
          '어제 못 와도 괜찮아, 나도 원래 반 박자 느린걸. 오늘 같이 피로 쓸어내자!',
          '고생 많았어, 유자칩 먹고 숨 좀 돌려. 매일 완벽하지 않아도 돼.',
          '어제 정신없었구나? 여긴 재촉하는 사람 없으니까 오늘 밤 푹 쉬기만 해~'
        ]
      }
    },
    longTime: {
      expression: 'surprised',
      anim: 'anim-wave',
      lines: {
        zh: [
          '呀，好久不见！！我一直在安静角落温着柚子茶、留着柚子干等你呢~',
          '哇！你回来啦！我还刚发完呆呢，快坐下吃包柚子干歇一歇吧！',
          '好久不见呀！这段时间辛苦了吧？把攒下来的小疲惫都交给我扫走吧~',
          '咦，是你回来了！太开心了，你看我头顶绿叶都跟着晃起来了呢！',
          '欢迎回到安静角落！不管隔了几天，只要推开门，我都会对你说晚安。'
        ],
        ko: [
          '앗, 오랜만이야!! 조용한 구석에서 유자칩 아껴 두고 계속 기다렸어~',
          '우와, 돌아왔구나! 마침 멍때리고 있었는데 어서 앉아서 유자칩 먹어!',
          '정말 오랜만이야! 그동안 바빴지? 쌓인 피로 오늘 내가 싹 쓸어줄게~',
          '어, 네가 왔네! 너무 반가워서 머리 위 잎이 흔들흔들 춤추는 중이야!',
          '조용한 구석에 다시 온 걸 환영해! 며칠 만이든 언제든 다정하게 굿나잇 해줄게.'
        ]
      }
    },
    empty: {
      expression: 'surprised',
      anim: 'anim-wave',
      lines: {
        zh: ['欢迎来到安静角落！今晚还没扫走疲惫呢，花 10 秒选个心情吧~'],
        ko: ['조용한 구석에 어서 와! 오늘 피로를 아직 안 쓸어냈네, 10초만 기록해 볼래?']
      }
    },
    ready: {
      expression: 'idle',
      anim: '',
      lines: {
        zh: ['摸摸下巴……今晚想让我帮你打扫掉什么小疲惫，或者记下什么小开心呢？'],
        ko: ['턱 만지작…… 오늘 밤엔 어떤 피로를 쓸어내고, 어떤 소소한 기쁨을 남길까?']
      }
    },
    sweeping: {
      expression: 'sleep',
      anim: 'anim-wave',
      lines: {
        zh: ['沙沙沙……拿着小扫帚把今天的疲惫全扫走啦，准备对你说晚安咯~'],
        ko: ['사각사각…… 작은 빗자루로 오늘 피로를 싹 쓸어내고 있어, 곧 굿나잇 할게~']
      }
    }
  };

  let state = loadState();
  let selectedMood = null;
  let activeTab = 'today';
  let currentDateKey = getTodayKey();
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();
  let selectedCalKey = null;
  let introStep = 0;
  let lastReactionKey = 'ready';
  let lastReactionIndex = 0;
  let isSweeping = false;

  function t(key) {
    return window.DAIDAIYOU_I18N ? window.DAIDAIYOU_I18N.t(key) : key;
  }

  function lang() {
    return window.DAIDAIYOU_I18N ? window.DAIDAIYOU_I18N.getLang() : 'zh';
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseDateKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function diffDays(olderKey, newerKey) {
    return Math.round((parseDateKey(newerKey) - parseDateKey(olderKey)) / 86400000);
  }

  function loadState() {
    const fallback = { seenIntro: false, entries: {}, snacks: 0 };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const entries = parsed.entries && typeof parsed.entries === 'object' ? parsed.entries : {};
      return {
        seenIntro: Boolean(parsed.seenIntro),
        entries,
        snacks: typeof parsed.snacks === 'number' ? parsed.snacks : Object.keys(entries).length
      };
    } catch (_) {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      showToast(lang() === 'ko' ? '저장 공간이 부족해요' : '本机存储空间已满，无法保存更多数据');
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function spawnStars() {
    const container = document.getElementById('appStarBurst');
    if (!container || prefersReducedMotion()) return;
    container.innerHTML = '';
    const symbols = ['✨', '🍋', '🌿', '⭐', '💛', '✨', '🌿', '⭐'];
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8;
      const dist = 64 + (i % 2) * 18;
      const sp = document.createElement('span');
      sp.className = 'star-particle';
      sp.textContent = symbols[i];
      sp.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
      sp.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist)}px`);
      container.appendChild(sp);
    }
    setTimeout(() => { container.innerHTML = ''; }, 780);
  }

  /* 唯一集中式角色反馈函数 react(situation)（课件 P27） */
  function react(situation, fixedIdx) {
    const rule = REACTION_RULES[situation] || REACTION_RULES.ready;
    const pool = rule.lines[lang()] || rule.lines.zh;
    const idx = typeof fixedIdx === 'number' ? fixedIdx % pool.length : Math.floor(Math.random() * pool.length);
    lastReactionKey = situation;
    lastReactionIndex = idx;

    const imgEl = document.getElementById('appCharImg');
    const speechEl = document.getElementById('appSpeech');

    if (imgEl) {
      imgEl.src = EXPRESSIONS[rule.expression] || EXPRESSIONS.idle;
      imgEl.classList.remove('anim-bounce', 'anim-jump', 'anim-wave');
      if (rule.anim && !prefersReducedMotion()) {
        void imgEl.offsetWidth;
        imgEl.classList.add(rule.anim);
      }
    }
    if (speechEl) {
      speechEl.textContent = pool[idx];
    }
    if (rule.stars) {
      spawnStars();
    }
    return {
      zh: rule.lines.zh[idx % rule.lines.zh.length],
      ko: rule.lines.ko[idx % rule.lines.ko.length]
    };
  }

  function computeStreak() {
    const keys = Object.keys(state.entries).sort().reverse();
    if (!keys.length) return 0;
    const gap = diffDays(keys[0], getTodayKey());
    if (gap > 1) return 0;
    let streak = 1;
    for (let i = 1; i < keys.length; i++) {
      if (diffDays(keys[i], keys[i - 1]) === 1) streak++;
      else break;
    }
    return streak;
  }

  function countMonthEntries(year, monthIdx) {
    const prefix = `${year}-${String(monthIdx + 1).padStart(2, '0')}-`;
    return Object.keys(state.entries).filter((k) => k.startsWith(prefix)).length;
  }

  function resolveEntryNote(entry) {
    if (!entry) return t('defaultNoteFallback');
    if (entry.usedFallback || (!entry.rawNote && !entry.note)) {
      return t('defaultNoteFallback');
    }
    return entry.rawNote || entry.note;
  }

  function renderStats() {
    document.getElementById('statSnacks').textContent = state.snacks;
    document.getElementById('statStreak').textContent = computeStreak();
  }

  function renderMoodButtons() {
    const grid = document.getElementById('moodGrid');
    grid.innerHTML = '';
    MOODS.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-btn' + (selectedMood === m.id ? ' selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', selectedMood === m.id ? 'true' : 'false');
      btn.innerHTML = `<span class="mood-emoji">${m.emoji}</span><span class="mood-label">${t(m.labelKey)}</span>`;
      btn.addEventListener('click', () => {
        selectedMood = m.id;
        document.getElementById('moodWarn').hidden = true;
        renderMoodButtons();
      });
      grid.appendChild(btn);
    });
  }

  function formatDateDisplay(key) {
    const [y, m, d] = key.split('-');
    return lang() === 'ko' ? `${y}년 ${Number(m)}월 ${Number(d)}일` : `${y} 年 ${Number(m)} 月 ${Number(d)} 日`;
  }

  function getMoodMeta(moodId) {
    return MOODS.find((m) => m.id === moodId) || MOODS[0];
  }

  function renderTodayView() {
    currentDateKey = getTodayKey();
    document.getElementById('todayDateLabel').textContent = formatDateDisplay(currentDateKey);
    const todayEntry = state.entries[currentDateKey];
    const doneChip = document.getElementById('todayDoneChip');
    const submitText = document.getElementById('sweepSubmitText');
    const ticketBox = document.getElementById('ticketResult');
    const noteInput = document.getElementById('noteInput');

    if (todayEntry) {
      doneChip.hidden = false;
      submitText.textContent = t('updateBtn');
      if (!selectedMood) selectedMood = todayEntry.mood;
      if (!renderTodayView._hydrated && todayEntry.rawNote) {
        noteInput.value = todayEntry.rawNote;
      }
      renderTodayView._hydrated = true;

      const mMeta = getMoodMeta(todayEntry.mood);
      document.getElementById('ticketMoodBadge').textContent = `${mMeta.emoji} ${t(mMeta.labelKey)}`;
      document.getElementById('ticketNoteText').textContent = `“${resolveEntryNote(todayEntry)}”`;
      const q = todayEntry.quote ? (todayEntry.quote[lang()] || todayEntry.quote.zh) : '';
      document.getElementById('ticketQuoteText').textContent = q;
      ticketBox.hidden = false;
    } else {
      doneChip.hidden = true;
      submitText.textContent = t('sweepBtn');
      ticketBox.hidden = true;
    }

    updateCharCount();
    renderMoodButtons();
  }

  function updateCharCount() {
    const input = document.getElementById('noteInput');
    const counter = document.getElementById('noteCount');
    if (input && counter) counter.textContent = `${input.value.length} / 80`;
  }

  function evaluateArrivalReaction() {
    const keys = Object.keys(state.entries).sort().reverse();
    if (keys.length === 0) {
      react('empty', 0);
      return;
    }
    const today = getTodayKey();
    if (state.entries[today]) {
      const mCount = countMonthEntries(new Date().getFullYear(), new Date().getMonth());
      react(mCount >= 10 ? 'completed' : 'recorded');
      return;
    }
    const gap = diffDays(keys[0], today);
    if (gap >= 3) react('longTime');
    else if (gap === 2) react('missedOne');
    else react('ready');
  }

  function refreshLayoutMode() {
    const hasData = Object.keys(state.entries).length > 0;
    const emptyView = document.getElementById('emptyView');
    const mainWs = document.getElementById('mainWorkspace');

    if (!hasData && !refreshLayoutMode._opened) {
      emptyView.hidden = false;
      mainWs.hidden = true;
    } else {
      emptyView.hidden = true;
      mainWs.hidden = false;
    }
  }

  function switchTab(tab) {
    activeTab = tab;
    const map = { today: 'tabTodayBtn', calendar: 'tabCalBtn', pantry: 'tabPantryBtn' };
    Object.keys(map).forEach((k) => {
      const btn = document.getElementById(map[k]);
      const isAct = k === tab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    document.getElementById('todayPanel').hidden = tab !== 'today';
    document.getElementById('calendarPanel').hidden = tab !== 'calendar';
    document.getElementById('pantryPanel').hidden = tab !== 'pantry';
    if (tab === 'calendar') renderCalendar();
    if (tab === 'pantry') renderPantry();
  }

  function handleSweepSubmit() {
    if (isSweeping) return;
    if (!selectedMood) {
      document.getElementById('moodWarn').hidden = false;
      return;
    }

    isSweeping = true;
    const submitBtn = document.getElementById('sweepSubmitBtn');
    submitBtn.disabled = true;

    const input = document.getElementById('noteInput');
    const raw = (input.value || '').trim().slice(0, 80);
    const usedFallback = !raw;
    const displayNote = raw || t('defaultNoteFallback');
    const today = getTodayKey();
    const isNewDay = !state.entries[today];

    const overlay = document.getElementById('sweepOverlay');
    const ghost = document.getElementById('sweepWorryGhost');
    const delay = prefersReducedMotion() ? 60 : 860;

    if (!prefersReducedMotion()) {
      if (ghost) {
        ghost.textContent = displayNote;
        ghost.style.animation = 'none';
        void ghost.offsetWidth;
        ghost.style.animation = '';
      }
      overlay.hidden = false;
      react('sweeping', 0);
    }

    setTimeout(() => {
      overlay.hidden = true;
      isSweeping = false;
      submitBtn.disabled = false;

      if (isNewDay) {
        state.snacks += 1;
      }

      const monthCountAfter =
        countMonthEntries(new Date().getFullYear(), new Date().getMonth()) + (isNewDay ? 1 : 0);
      const streakAfter = computeStreak() + (isNewDay ? 1 : 0);
      const isMilestone = monthCountAfter >= 10 || (isNewDay && streakAfter > 0 && streakAfter % 3 === 0);

      const quoteObj = react(isMilestone ? 'completed' : 'recorded');
      state.entries[today] = {
        mood: selectedMood,
        rawNote: raw,
        usedFallback,
        note: displayNote,
        quote: quoteObj,
        updatedAt: Date.now()
      };
      saveState();
      renderStats();
      renderTodayView();
    }, delay);
  }

  function renderCalendar() {
    const titleEl = document.getElementById('calMonthTitle');
    const countEl = document.getElementById('calMonthCount');
    const weekdaysEl = document.getElementById('calWeekdays');
    const gridEl = document.getElementById('calGrid');
    const clapBanner = document.getElementById('monthClapBanner');
    const progFill = document.getElementById('calProgressFill');

    const monthCount = countMonthEntries(calYear, calMonth);
    titleEl.textContent =
      lang() === 'ko' ? `${calYear}년 ${calMonth + 1}월` : `${calYear} 年 ${calMonth + 1} 月`;
    countEl.textContent = `${t('monthProgressLabel')}：${monthCount} / 10`;
    if (progFill) progFill.style.width = `${Math.min(100, Math.round((monthCount / 10) * 100))}%`;

    clapBanner.hidden = monthCount < 10;

    const wLabels = lang() === 'ko' ? ['일', '월', '화', '수', '목', '금', '토'] : ['日', '一', '二', '三', '四', '五', '六'];
    weekdaysEl.innerHTML = wLabels.map((w) => `<div>${w}</div>`).join('');

    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
    const todayKey = getTodayKey();

    gridEl.innerHTML = '';
    for (let i = 0; i < firstDay; i++) {
      const blank = document.createElement('div');
      blank.className = 'cal-cell blank';
      gridEl.appendChild(blank);
    }

    for (let d = 1; d <= totalDays; d++) {
      const key = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const entry = state.entries[key];
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'cal-cell';
      if (key === todayKey) cell.classList.add('is-today');
      if (entry) cell.classList.add('stamped');
      if (key === selectedCalKey) cell.classList.add('selected');

      const stamp = entry ? `<span class="cal-stamp">${getMoodMeta(entry.mood).emoji}</span>` : '';
      cell.innerHTML = `<span>${d}</span>${stamp}`;
      cell.addEventListener('click', () => {
        selectedCalKey = key;
        renderCalendar();
        renderCalDetail(key);
      });
      gridEl.appendChild(cell);
    }

    if (selectedCalKey) renderCalDetail(selectedCalKey);
  }

  function renderCalDetail(key) {
    const box = document.getElementById('calDetailBox');
    const entry = state.entries[key];
    document.getElementById('calDetailDate').textContent = formatDateDisplay(key);
    const moodEl = document.getElementById('calDetailMood');
    const noteEl = document.getElementById('calDetailNote');
    const quoteEl = document.getElementById('calDetailQuote');
    const saveBtn = document.getElementById('savePastCardBtn');

    if (!entry) {
      moodEl.textContent = '🌙';
      noteEl.textContent = t('calendarNoEntry');
      quoteEl.textContent = '';
      saveBtn.hidden = true;
    } else {
      const meta = getMoodMeta(entry.mood);
      moodEl.textContent = `${meta.emoji} ${t(meta.labelKey)}`;
      noteEl.textContent = `“${resolveEntryNote(entry)}”`;
      quoteEl.textContent = entry.quote ? (entry.quote[lang()] || entry.quote.zh) : '';
      saveBtn.hidden = false;
    }
    box.hidden = false;
  }

  function makePouchSVG(color, accent, unlocked) {
    const fill = unlocked ? color : '#DDD5BE';
    const stroke = unlocked ? accent : '#B0A58A';
    return `<svg class="pantry-pouch-svg" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="13" y="10" width="38" height="44" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
      <line x1="13" y1="18" x2="51" y2="18" stroke="${stroke}" stroke-width="2" stroke-dasharray="3 2"/>
      <line x1="13" y1="47" x2="51" y2="47" stroke="${stroke}" stroke-width="2" stroke-dasharray="3 2"/>
      <circle cx="32" cy="32" r="10" fill="#FFFDF5" opacity="0.9"/>
      <circle cx="32" cy="32" r="6" fill="${unlocked ? '#F6CA44' : '#CFC5AB'}"/>
    </svg>`;
  }

  function renderPantry() {
    const grid = document.getElementById('pantryGrid');
    if (!grid) return;
    grid.innerHTML = SNACK_FLAVORS.map((f) => {
      const unlocked = state.snacks >= f.req;
      const remain = Math.max(0, f.req - state.snacks);
      const badge = unlocked
        ? `${f.icon} ${t('pantryUnlocked')}`
        : `🔒 ${remain} ${t('statDaysUnit')} · ${t('pantryLocked')}`;
      return `<div class="pantry-card ${unlocked ? 'unlocked' : 'locked'}">
        ${makePouchSVG(f.color, f.accent, unlocked)}
        <div class="pantry-name">${t(f.key)}</div>
        <span class="pantry-status">${badge}</span>
      </div>`;
    }).join('');
  }

  async function exportEntryCard(dateKey) {
    const entry = state.entries[dateKey];
    if (!entry || !window.DAIDAIYOU_CARD) return;
    const meta = getMoodMeta(entry.mood);
    const imgSrc =
      entry.mood === 'tired' || entry.mood === 'down'
        ? EXPRESSIONS.sad
        : entry.mood === 'sleepy'
        ? EXPRESSIONS.sleep
        : EXPRESSIONS.happy;

    const canvas = await window.DAIDAIYOU_CARD.renderGoodnightCard({
      badge: `🌙 ${t('goodnightTicketTitle')}`,
      dateStr: formatDateDisplay(dateKey),
      imageSrc: imgSrc,
      moodEmoji: meta.emoji,
      moodLabel: t(meta.labelKey),
      note: resolveEntryNote(entry),
      quote: entry.quote ? (entry.quote[lang()] || entry.quote.zh) : '',
      footerStats: `🍬 ${t('snackJarLabel')} ${state.snacks} ${t('snackJarUnit')} · 🌙 ${t('streakLabel')} ${computeStreak()} ${t('statDaysUnit')}`,
      footerBrand: t('cardFooterAppA')
    });

    const ok = await window.DAIDAIYOU_CARD.saveOrShareCanvas(
      canvas,
      `daidaiyou-goodnight-${dateKey}.png`,
      t('cardFooterAppA')
    );
    if (ok) showToast(t('cardSavedToast'));
  }

  const INTRO_SLIDES = [
    { img: EXPRESSIONS.idle, titleKey: 'introCard1Title', textKey: 'introCard1Text' },
    { img: EXPRESSIONS.sleep, titleKey: 'introCard2Title', textKey: 'introCard2Text' },
    { img: EXPRESSIONS.sad, titleKey: 'introCard3Title', textKey: 'introCard3Text' }
  ];

  function renderIntroSlide() {
    const slide = INTRO_SLIDES[introStep];
    document.getElementById('introImg').src = slide.img;
    document.getElementById('introTitle').textContent = t(slide.titleKey);
    document.getElementById('introText').textContent = t(slide.textKey);
    document.getElementById('introNextBtn').textContent =
      introStep === INTRO_SLIDES.length - 1 ? t('introStart') : t('introNext');
    document.querySelectorAll('#introDots .dot').forEach((d, i) => {
      d.classList.toggle('active', i === introStep);
    });
  }

  function openIntro() {
    introStep = 0;
    renderIntroSlide();
    document.getElementById('introOverlay').classList.add('open');
  }

  function closeIntro() {
    state.seenIntro = true;
    saveState();
    document.getElementById('introOverlay').classList.remove('open');
  }

  function checkDateRollover() {
    const nowKey = getTodayKey();
    if (nowKey !== currentDateKey) {
      currentDateKey = nowKey;
      selectedMood = null;
      renderTodayView._hydrated = false;
      document.getElementById('noteInput').value = '';
      renderTodayView();
      renderCalendar();
      evaluateArrivalReaction();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.title = t('appAPageTitle');

    document.getElementById('emptyStartBtn').addEventListener('click', () => {
      refreshLayoutMode._opened = true;
      refreshLayoutMode();
      react('ready', 0);
    });

    document.getElementById('tabTodayBtn').addEventListener('click', () => switchTab('today'));
    document.getElementById('tabCalBtn').addEventListener('click', () => switchTab('calendar'));
    document.getElementById('tabPantryBtn').addEventListener('click', () => switchTab('pantry'));

    document.getElementById('noteInput').addEventListener('input', updateCharCount);
    document.querySelectorAll('.quick-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.getAttribute('data-quick-key');
        const input = document.getElementById('noteInput');
        input.value = t(key).slice(0, 80);
        updateCharCount();
        input.focus();
      });
    });

    document.getElementById('sweepSubmitBtn').addEventListener('click', handleSweepSubmit);
    document.getElementById('saveTodayCardBtn').addEventListener('click', () => exportEntryCard(currentDateKey));
    document.getElementById('savePastCardBtn').addEventListener('click', () => {
      if (selectedCalKey) exportEntryCard(selectedCalKey);
    });

    document.getElementById('calPrevBtn').addEventListener('click', () => {
      calMonth -= 1;
      if (calMonth < 0) { calMonth = 11; calYear -= 1; }
      selectedCalKey = null;
      document.getElementById('calDetailBox').hidden = true;
      renderCalendar();
    });
    document.getElementById('calNextBtn').addEventListener('click', () => {
      calMonth += 1;
      if (calMonth > 11) { calMonth = 0; calYear += 1; }
      selectedCalKey = null;
      document.getElementById('calDetailBox').hidden = true;
      renderCalendar();
    });
    document.getElementById('calTodayBtn').addEventListener('click', () => {
      const now = new Date();
      calYear = now.getFullYear();
      calMonth = now.getMonth();
      selectedCalKey = null;
      document.getElementById('calDetailBox').hidden = true;
      renderCalendar();
    });

    const introOverlay = document.getElementById('introOverlay');
    document.getElementById('replayIntroBtn').addEventListener('click', openIntro);
    document.getElementById('introSkipBtn').addEventListener('click', closeIntro);
    if (introOverlay) {
      introOverlay.addEventListener('click', (e) => { if (e.target === introOverlay) closeIntro(); });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && introOverlay && introOverlay.classList.contains('open')) closeIntro();
    });
    document.getElementById('introNextBtn').addEventListener('click', () => {
      if (introStep < INTRO_SLIDES.length - 1) {
        introStep += 1;
        renderIntroSlide();
      } else {
        closeIntro();
      }
    });

    renderStats();
    refreshLayoutMode();
    renderTodayView();
    evaluateArrivalReaction();

    if (!state.seenIntro) openIntro();

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) checkDateRollover();
    });
    window.addEventListener('focus', checkDateRollover);
    window.addEventListener('pageshow', checkDateRollover);

    window.addEventListener('daidaiyou:langchange', () => {
      document.title = t('appAPageTitle');
      renderStats();
      renderTodayView();
      if (activeTab === 'calendar') renderCalendar();
      if (activeTab === 'pantry') renderPantry();
      react(lastReactionKey, lastReactionIndex);
      if (document.getElementById('introOverlay').classList.contains('open')) {
        renderIntroSlide();
      }
    });
  });
})();
