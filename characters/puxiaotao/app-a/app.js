/* 实操 1 · 记录型角色应用：JOGEE 葡萄园巡逻打卡
 * 遵守 PDF P27-P35 所有规范：
 * - 单一 localStorage 键: jogee_app_a_v1
 * - 所有文案集中于 TEXT = { key: { ko, zh } }
 * - 所有角色反应集中于单一函数 react(situation)
 * - 5 个 EXPRESSIONS 状态、0.4s + 8 星星庆祝动效（支持 prefers-reduced-motion）
 * - 纯 Canvas 重绘 1080x1350 结果卡并支持下载 / Web Share
 */
(() => {
  const STORAGE_KEY = 'jogee_app_a_v1';

  const EXPRESSIONS = {
    happy: '../assets/expressions/happy.png',
    proud: '../assets/expressions/proud.png',
    sad: '../assets/expressions/sad.png',
    surprised: '../assets/expressions/surprised.png',
    normal: '../assets/expressions/normal.png'
  };

  const TEXT = {
    appTitle: { zh: '葡萄园打卡', ko: '포도밭 체크' },
    tabRoom: { zh: '🏡 我的房间', ko: '🏡 내 방' },
    tabAppA: { zh: '🍇 打卡', ko: '🍇 체크' },
    tabAppB: { zh: '🎮 游戏', ko: '🎮 게임' },
    tabPwa: { zh: '📱 PWA', ko: '📱 PWA' },
    firstStepBtn: { zh: '🌱 第一步：开始今日巡逻', ko: '🌱 첫 걸음: 오늘 순찰 시작' },
    blankBubble: {
      zh: '点下面大按钮，10 秒和我一起照顾今天的小葡萄吧！',
      ko: '아래 큰 버튼을 눌러 10초 만에 오늘의 포도를 돌봐 주세요!'
    },
    blankHint: {
      zh: '今天还没有记录哦。点一下「第一步」，背起橄榄绿小背包出发吧！',
      ko: '오늘 아직 기록이 없어요. 첫 걸음을 눌러 올리브 배낭을 메고 출발해요!'
    },
    statToday: { zh: '今日进度', ko: '오늘 완료' },
    statStreak: { zh: '连续天数', ko: '연속 기록' },
    statGrapes: { zh: '收获葡萄', ko: '수확 포도' },
    notePlaceholder: { zh: '一句话巡逻笔记（选填，60字内）', ko: '한 줄 순찰 메모 (선택, 60자 이내)' },
    saveNoteBtn: { zh: '记一句', ko: '메모 저장' },
    saveCardBtn: { zh: '🖼️ 保存今日结果卡 (1080×1350)', ko: '🖼️ 결과 카드 저장 (1080×1350)' },
    privacyNote: {
      zh: '记录只保存在这台手机里 · 绝不评价外貌与扣分',
      ko: '기록은 이 폰에만 저장돼요 · 외모 평가·벌점 없음'
    },
    backpackPrefix: { zh: '🎒 背包道具：', ko: '🎒 배낭 소품: ' },
    bp0: { zh: '葡萄剪刀 + 小水壶（准备出发）', ko: '포도 가위 + 물뿌리개 (출발 준비)' },
    bp1: { zh: '小水壶闪闪发光（已完成 1 项）', ko: '물뿌리개 반짝반짝 (1개 완료)' },
    bp2: { zh: '修剪出漂亮枝叶（已完成 2 项）', ko: '잎사귀 손질 완료 (2개 완료)' },
    bp3: { zh: '装满成熟紫葡萄（已完成 3 项）', ko: '잘 익은 포도 가득 (3개 완료)' },
    bp4: { zh: '特制紫葡萄汁干杯！（今日全满）', ko: '달콤한 포도 주스 건배! (오늘 올클리어)' },
    testTitle: { zh: '🧪 反应测试（模拟隔天未打卡，可随时恢复）', ko: '🧪 반응 테스트 (날짜 변화 시뮬레이션)' },
    simMissed: { zh: '模拟漏了一天', ko: '하루 빠짐 테스트' },
    simComeback: { zh: '模拟隔 3 天才来', ko: '3일 만에 옴 테스트' },
    simReset: { zh: '恢复今天', ko: '오늘로 복구' },
    introNext: { zh: '下一页 →', ko: '다음 →' },
    introStart: { zh: '开始使用 JOGEE 打卡！', ko: '조지와 체크 시작하기!' },
    savedAlert: { zh: '今日结果卡已生成并保存！', ko: '오늘의 결과 카드가 저장되었어요!' },
    emptyNoteHint: { zh: '先写一句小笔记再点保存哦～', ko: '짧은 메모를 먼저 입력해 주세요~' },
    cardFooter: { zh: 'JOGEE 葡萄园打卡 · 角色：JOGEE（甜甜的认真派）', ko: '조지 포도밭 체크 · 캐릭터: 조지 (달콤하지만 진지해!)' }
  };

  const HABITS = [
    {
      id: 'water',
      icon: '💧',
      zhTitle: '小水壶喝水',
      zhSub: '补满水分，葡萄和我都水润润',
      koTitle: '물뿌리개로 물 마시기',
      koSub: '수분을 채워 포도와 함께 촉촉하게'
    },
    {
      id: 'walk',
      icon: '🌿',
      zhTitle: '葡萄园散步 / 拉伸',
      zhSub: '活动一下身体，晃一晃头顶小叶子',
      koTitle: '포도밭 산책 · 스트레칭',
      koSub: '가볍게 몸을 움직이고 잎사귀 흔들기'
    },
    {
      id: 'focus',
      icon: '✂️',
      zhTitle: '认真完成一件小事',
      zhSub: '像修剪葡萄一样把今天的事收尾',
      koTitle: '오늘의 한 가지 성실하게 끝내기',
      koSub: '가지치기하듯 작은 일 하나 마무리'
    },
    {
      id: 'rest',
      icon: '🌙',
      zhTitle: '安心收工休息',
      zhSub: '放下焦虑，给自己甜甜的休息时间',
      koTitle: '편안하게 하루 마무리하기',
      koSub: '걱정은 내려놓고 달콤한 휴식 시간'
    }
  ];

  // P31: 每种情况 5 句随机台词（中/韩自然大学生活口吻）
  const REACTION_RULES = {
    recorded: {
      expr: 'happy',
      anim: 'anim-bounce',
      stars: false,
      lines: {
        zh: [
          '今天也认真记下来啦！小叶子开心得晃了晃～',
          '又照顾好一颗紫葡萄，你的行动力超赞！',
          '背包里的小水壶亮起来了，继续保持这个节奏！',
          '一点点做完就超厉害了，我帮你记在小本本上！',
          '甜甜的努力最管用了，等下再一起看看下一项～'
        ],
        ko: [
          '오늘도 차곡차곡 기록했네! 머리 위 잎이 기뻐서 흔들려!',
          '포도 한 알을 또 잘 돌봤어! 실행력이 정말 최고야.',
          '배낭 속 물뿌리개가 반짝반짝해졌어, 이 리듬 그대로 가자!',
          '작은 실천도 모이면 대단한 거야, 수첩에 딱 적어 둘게!',
          '달콤하고 성실한 노력이 제일 멋져!'
        ]
      }
    },
    completed: {
      expr: 'proud',
      anim: 'anim-jump',
      stars: true,
      lines: {
        zh: [
          '我就知道你能行！来，干杯这杯甜甜的紫葡萄汁！',
          '今日 4 项全满！今天也像葡萄一样甜甜地努力满分！',
          '葡萄园发光啦！你比我想象中还要认真可靠！',
          '全员成熟！我忍不住要开心跳起来啦～',
          '辛苦啦，今天的巡逻完美收工，可以安心奖励自己！'
        ],
        ko: [
          '역시 해낼 줄 알았어! 자, 시원한 포도 주스로 건배하자!',
          '오늘 4가지 모두 완료! 오늘도 포도처럼 달콤하게 만점!',
          '포도밭이 반짝반짝 빛나고 있어! 정말 든든하고 멋져!',
          '잘 익은 포도 대풍년! 기뻐서 나도 모르게 점프했잖아~',
          '수고했어, 오늘 순찰은 완벽해! 이제 푹 쉬어도 돼.'
        ]
      }
    },
    missed: {
      expr: 'sad',
      anim: 'none',
      stars: false,
      lines: {
        zh: [
          '昨天有点忙吧？没关系，不会扣分的，今天再一起巡逻！',
          '昨天没来也没事呀，小葡萄照样好好地在枝头等你呢。',
          '累的时候休息一天很正常，今天从最轻松的一项开始吧。',
          '我不会碎碎念也不会生气的！随时回来葡萄园都欢迎你。',
          '哪怕昨天落下了，只要今天点一下，小水壶还是为你准备着。'
        ],
        ko: [
          '어제는 많이 바빴구나? 괜찮아, 벌점은 없으니 오늘 다시 시작하자!',
          '하루 빠졌다고 실망하지 마, 포도는 여전히 여기서 기다리고 있어.',
          '피곤할 땐 하루 쉬는 것도 필요해! 오늘은 가볍게 하나만 해 보자.',
          '잔소리도 벌점도 없어! 언제든 돌아오면 반갑게 맞이해 줄게.',
          '어제 못 했어도 오늘 다시 열어 준 것만으로 충분히 잘했어.'
        ]
      }
    },
    comeback: {
      expr: 'surprised',
      anim: 'anim-wave',
      stars: false,
      lines: {
        zh: [
          '好久不见！！小葡萄和我每天都在葡萄园口等你呢！',
          '哇，你终于回来巡逻啦！快来看看今天的小太阳～',
          '好久没见到你了，先喝口水休息一下，慢慢来就好！',
          '不管隔了几天回来都算数！来，重新背上小背包吧！',
          '头顶叶子一晃我就知道是你回来啦！今天也甜甜地加油～'
        ],
        ko: [
          '오랜만이야!! 나랑 작은 포도들이 매일 기다리고 있었어!',
          '와, 드디어 다시 순찰하러 왔구나! 정말 반가워!',
          '며칠 만에 봤네! 부담 갖지 말고 물 한 모금부터 천천히 하자.',
          '며칠 쉬다 와도 괜찮아! 다시 올리브 배낭 메고 출발하자!',
          '머리 위 잎이 흔들릴 때부터 네가 올 줄 알았어! 오늘도 화이팅~'
        ]
      }
    }
  };

  const INTRO_CARDS = [
    {
      img: '../assets/jogee-hero.png',
      zhTitle: '1/3 · 我是甜甜的认真派 JOGEE',
      zhBody: '别看我圆滚滚的像一串紫葡萄，做起事来可是超认真的！每天背着橄榄绿小背包巡逻葡萄园。',
      koTitle: '1/3 · 달콤하지만 진지한 조지(JOGEE)',
      koBody: '동글동글 포도송이처럼 귀여워 보여도 할 땐 진지해! 매일 올리브 배낭을 메고 포도밭을 순찰해.'
    },
    {
      img: '../assets/poses/walk.png',
      zhTitle: '2/3 · 背包里有剪刀和小水壶',
      zhBody: '我不记录体重和卡路里，也不扣分。每天只要 10 秒点完 4 件照顾自己的小事就够啦！',
      koTitle: '2/3 · 배낭 속 가위와 작은 물뿌리개',
      koBody: '체중이나 칼로리는 적지 않고 벌점도 없어. 매일 10초 동안 나를 돌보는 4가지 습관만 체크하자!'
    },
    {
      img: '../assets/poses/drink.png',
      zhTitle: '3/3 · 随时保存你的葡萄园结果卡',
      zhBody: '全部点完我会跳起来撒星星庆祝，还能一键生成 1080×1350 的美美结果卡保存到手机里！',
      koTitle: '3/3 · 언제든 1080×1350 결과 카드 저장',
      koBody: '모두 완료하면 별이 반짝이며 점프해! 오늘의 기록은 멋진 결과 카드 이미지로 저장할 수 있어.'
    }
  ];

  // State loaded from single localStorage key
  function loadState() {
    const def = {
      introSeen: false,
      startedTodayMap: {},
      days: {},
      lastActiveDate: null,
      streak: 0,
      simulatedLastDate: null
    };
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!parsed || typeof parsed !== 'object') return def;
      return {
        ...def,
        ...parsed,
        days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {},
        startedTodayMap: parsed.startedTodayMap && typeof parsed.startedTodayMap === 'object' ? parsed.startedTodayMap : {}
      };
    } catch {
      return def;
    }
  }

  let state = loadState();
  let lang = JogeeCommon.getLang();
  let currentSituation = 'recorded';
  let currentQuote = '';
  let introIndex = 0;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }

  function getTodayRecord() {
    const today = JogeeCommon.getTodayStr();
    if (!state.days[today]) {
      state.days[today] = { habits: [], note: '' };
    }
    return { today, rec: state.days[today] };
  }

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function triggerStars() {
    const burst = document.getElementById('starBurst');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      burst.classList.remove('active');
      return;
    }
    burst.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const s = document.createElement('span');
      s.className = 'star-particle';
      s.textContent = i % 2 === 0 ? '★' : '✦';
      const angle = (Math.PI * 2 * i) / 8;
      const dist = 62 + (i % 2) * 14;
      s.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
      s.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist)}px`);
      burst.appendChild(s);
    }
    burst.classList.remove('active');
    void burst.offsetWidth;
    burst.classList.add('active');
  }

  /**
   * P31: 所有角色反应只在一个地方（react 函数）处理
   * @param {'recorded'|'completed'|'missed'|'comeback'|'blank'} situation
   */
  function react(situation) {
    currentSituation = situation;
    const imgEl = document.getElementById('jogeeExprImg');
    const bubbleEl = document.getElementById('jogeeBubble');

    imgEl.classList.remove('anim-bounce', 'anim-jump', 'anim-wave');

    if (situation === 'blank') {
      imgEl.src = EXPRESSIONS.surprised;
      currentQuote = TEXT.blankBubble[lang];
      bubbleEl.textContent = currentQuote;
      return;
    }

    const rule = REACTION_RULES[situation] || REACTION_RULES.recorded;
    imgEl.src = EXPRESSIONS[rule.expr] || EXPRESSIONS.normal;
    currentQuote = pickRandom(rule.lines[lang]);
    bubbleEl.textContent = currentQuote;

    if (rule.anim !== 'none') {
      void imgEl.offsetWidth;
      imgEl.classList.add(rule.anim);
    }
    if (rule.stars) {
      triggerStars();
    }
  }

  function computeStreak() {
    const today = JogeeCommon.getTodayStr();
    let streak = 0;
    let cursorOffset = 0;
    const todayHas = (state.days[today]?.habits?.length || 0) > 0;
    if (!todayHas) {
      cursorOffset = -1;
    }
    while (true) {
      const d = JogeeCommon.getTodayStr(cursorOffset);
      const count = state.days[d]?.habits?.length || 0;
      if (count > 0) {
        streak += 1;
        cursorOffset -= 1;
      } else {
        break;
      }
    }
    state.streak = streak;
    return streak;
  }

  function getTotalGrapes() {
    return Object.values(state.days).reduce((sum, d) => {
      return sum + (Array.isArray(d?.habits) ? d.habits.length : 0);
    }, 0);
  }

  function checkReturnGapOnLoad() {
    const today = JogeeCommon.getTodayStr();
    const { rec } = getTodayRecord();
    const refDate = state.simulatedLastDate || state.lastActiveDate;
    if (refDate) {
      const gap = JogeeCommon.diffDays(refDate, today);
      if (gap >= 3) {
        react('comeback');
        return true;
      }
      if (gap === 2) {
        react('missed');
        return true;
      }
    }
    if (rec.habits.length === 4) {
      react('completed');
      return true;
    }
    if (rec.habits.length > 0 || rec.note) {
      react('recorded');
      return true;
    }
    return false;
  }

  function renderUI(triggerInitialReaction = false) {
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'zh-CN';
    document.getElementById('langToggle').textContent = lang === 'ko' ? '中文' : '한국어';

    document.querySelectorAll('[data-t]').forEach((el) => {
      const k = el.getAttribute('data-t');
      if (TEXT[k] && TEXT[k][lang]) {
        el.textContent = TEXT[k][lang];
      }
    });

    document.getElementById('noteInput').placeholder = TEXT.notePlaceholder[lang];

    const { today, rec } = getTodayRecord();
    const hasTodayData = rec.habits.length > 0 || Boolean(rec.note);
    const hasStartedToday = Boolean(state.startedTodayMap[today]);
    const showBlank = !hasTodayData && !hasStartedToday;

    document.getElementById('blankStateCard').style.display = showBlank ? 'block' : 'none';
    document.getElementById('mainCheckCard').style.display = showBlank ? 'none' : 'block';
    document.getElementById('blankHint').textContent = TEXT.blankHint[lang];

    const bpKey = `bp${Math.min(4, rec.habits.length)}`;
    document.getElementById('backpackTag').textContent = `${TEXT.backpackPrefix[lang]}${TEXT[bpKey][lang]}`;

    if (triggerInitialReaction) {
      const handledGap = checkReturnGapOnLoad();
      if (!handledGap) {
        react(showBlank ? 'blank' : 'recorded');
      }
    } else {
      // Refresh bubble text in newly selected language
      if (currentSituation === 'blank') {
        document.getElementById('jogeeBubble').textContent = TEXT.blankBubble[lang];
      } else {
        const rule = REACTION_RULES[currentSituation] || REACTION_RULES.recorded;
        currentQuote = pickRandom(rule.lines[lang]);
        document.getElementById('jogeeBubble').textContent = currentQuote;
      }
    }

    // Stats
    const streak = computeStreak();
    document.getElementById('todayProgress').textContent = `${rec.habits.length}/4`;
    document.getElementById('streakCount').textContent = `${streak}`;
    document.getElementById('totalGrapes').textContent = `${getTotalGrapes()}`;

    // Habits list
    const listEl = document.getElementById('habitList');
    listEl.innerHTML = '';
    HABITS.forEach((h) => {
      const checked = rec.habits.includes(h.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `habit-btn ${checked ? 'checked' : ''}`;
      btn.innerHTML = `
        <span class="habit-left">
          <span class="habit-icon">${h.icon}</span>
          <span class="habit-text">
            <strong>${lang === 'ko' ? h.koTitle : h.zhTitle}</strong>
            <small>${lang === 'ko' ? h.koSub : h.zhSub}</small>
          </span>
        </span>
        <span class="check-circle">${checked ? '✓' : ''}</span>
      `;
      btn.addEventListener('click', () => toggleHabit(h.id));
      listEl.appendChild(btn);
    });

    // Saved note
    const notePill = document.getElementById('savedNotePill');
    if (rec.note) {
      notePill.style.display = 'block';
      notePill.textContent = `📝 ${rec.note}`;
    } else {
      notePill.style.display = 'none';
    }

    // 7-day strip
    const stripEl = document.getElementById('weekStrip');
    stripEl.innerHTML = '';
    for (let i = -6; i <= 0; i++) {
      const dStr = JogeeCommon.getTodayStr(i);
      const cnt = state.days[dStr]?.habits?.length || 0;
      const dayNum = dStr.slice(8);
      const cell = document.createElement('div');
      cell.className = `day-cell ${i === 0 ? 'today' : ''}`;
      const cls = cnt === 4 ? 'full' : cnt > 0 ? 'partial' : '';
      const mark = cnt === 4 ? '🍇' : cnt > 0 ? cnt : '·';
      cell.innerHTML = `
        <span>${dayNum}</span>
        <span class="day-dot ${cls}">${mark}</span>
      `;
      stripEl.appendChild(cell);
    }

    saveState();
  }

  function toggleHabit(id) {
    const { today, rec } = getTodayRecord();
    const idx = rec.habits.indexOf(id);
    if (idx >= 0) {
      rec.habits.splice(idx, 1);
    } else {
      rec.habits.push(id);
      state.lastActiveDate = today;
      state.simulatedLastDate = null;
    }
    state.startedTodayMap[today] = true;
    saveState();

    renderUI(false);
    if (rec.habits.length === 4) {
      react('completed');
    } else if (rec.habits.length > 0) {
      react('recorded');
    } else {
      react('blank');
    }
  }

  // First-visit Intro Modal (P28)
  function openIntro(showTests = false) {
    introIndex = 0;
    document.getElementById('dateTestBox').style.display = showTests ? 'block' : 'none';
    document.getElementById('introModal').classList.add('open');
    renderIntroCard();
  }

  function renderIntroCard() {
    const item = INTRO_CARDS[introIndex];
    document.getElementById('introImg').src = item.img;
    document.getElementById('introTitle').textContent = lang === 'ko' ? item.koTitle : item.zhTitle;
    document.getElementById('introBody').textContent = lang === 'ko' ? item.koBody : item.zhBody;

    const dotsEl = document.getElementById('introDots');
    dotsEl.innerHTML = '';
    INTRO_CARDS.forEach((_, idx) => {
      const d = document.createElement('span');
      d.className = `intro-dot ${idx === introIndex ? 'active' : ''}`;
      dotsEl.appendChild(d);
    });

    const nextBtn = document.getElementById('introNextBtn');
    nextBtn.textContent = introIndex < INTRO_CARDS.length - 1 ? TEXT.introNext[lang] : TEXT.introStart[lang];
  }

  document.getElementById('introNextBtn').addEventListener('click', () => {
    if (introIndex < INTRO_CARDS.length - 1) {
      introIndex += 1;
      renderIntroCard();
    } else {
      state.introSeen = true;
      saveState();
      document.getElementById('introModal').classList.remove('open');
    }
  });

  document.getElementById('helpBtn').addEventListener('click', () => openIntro(true));

  document.getElementById('dateTestBox').addEventListener('click', (e) => {
    const btn = e.target.closest('.test-chip');
    if (!btn) return;
    const mode = btn.getAttribute('data-sim');
    if (mode === 'missed') {
      state.simulatedLastDate = JogeeCommon.getTodayStr(-2);
    } else if (mode === 'comeback') {
      state.simulatedLastDate = JogeeCommon.getTodayStr(-4);
    } else {
      state.simulatedLastDate = null;
    }
    saveState();
    document.getElementById('introModal').classList.remove('open');
    renderUI(true);
  });

  document.getElementById('firstStepBtn').addEventListener('click', () => {
    const { today } = getTodayRecord();
    state.startedTodayMap[today] = true;
    saveState();
    renderUI(false);
    react('recorded');
  });

  document.getElementById('noteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('noteInput');
    const clean = input.value.trim().slice(0, 60);
    if (!clean) {
      document.getElementById('jogeeBubble').textContent = TEXT.emptyNoteHint[lang];
      return;
    }
    const { today, rec } = getTodayRecord();
    rec.note = clean;
    state.lastActiveDate = today;
    state.simulatedLastDate = null;
    state.startedTodayMap[today] = true;
    input.value = '';
    saveState();
    renderUI(false);
    react(rec.habits.length === 4 ? 'completed' : 'recorded');
  });

  document.getElementById('langToggle').addEventListener('click', () => {
    lang = JogeeCommon.setLang(lang === 'zh' ? 'ko' : 'zh');
    renderUI(false);
  });

  // P31: Pure Canvas 1080x1350 Result Card PNG Export (no external libraries)
  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const chars = Array.from(text);
    let line = '';
    let curY = y;
    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, curY);
        line = chars[i];
        curY += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, x, curY);
    return curY + lineHeight;
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function saveResultCardPNG() {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    // Warm cream background
    ctx.fillStyle = '#FAF6EE';
    ctx.fillRect(0, 0, 1080, 1350);

    // Top grape purple header band
    ctx.fillStyle = '#6B469C';
    ctx.fillRect(0, 0, 1080, 220);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 48px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(lang === 'ko' ? '조지 포도밭 순찰 기록' : 'JOGEE 葡萄园巡逻结果卡', 72, 108);

    const { today, rec } = getTodayRecord();
    ctx.font = '600 30px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.fillStyle = '#EFE8F8';
    ctx.fillText(`${today}  ·  ${lang === 'ko' ? '연속' : '连续'} ${state.streak} ${lang === 'ko' ? '일' : '天'}`, 72, 168);

    // Center white card
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E4DCCA';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(64, 260, 952, 960, 42);
    ctx.fill();
    ctx.stroke();

    // Draw JOGEE character image
    const exprSrc = document.getElementById('jogeeExprImg').getAttribute('src');
    const charImg = await loadImage(exprSrc) || await loadImage('../assets/jogee-hero.png');
    if (charImg) {
      ctx.drawImage(charImg, 410, 300, 260, 260);
    }

    // Speech bubble box
    ctx.fillStyle = '#EFE8F8';
    ctx.beginPath();
    ctx.roundRect(120, 585, 840, 130, 26);
    ctx.fill();
    ctx.fillStyle = '#4F3178';
    ctx.font = 'bold 30px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    wrapText(ctx, `“${currentQuote}”`, 540, 642, 760, 42);

    // Habits checklist
    ctx.textAlign = 'left';
    let rowY = 765;
    HABITS.forEach((h) => {
      const done = rec.habits.includes(h.id);
      ctx.fillStyle = done ? '#EEF3E0' : '#FAF6EE';
      ctx.beginPath();
      ctx.roundRect(120, rowY, 840, 74, 18);
      ctx.fill();

      ctx.fillStyle = done ? '#5B6E2E' : '#5E556B';
      ctx.font = 'bold 30px "Noto Sans SC", "Noto Sans KR", sans-serif';
      const title = lang === 'ko' ? h.koTitle : h.zhTitle;
      ctx.fillText(`${done ? '✅' : '⬜'}  ${h.icon} ${title}`, 152, rowY + 48);
      rowY += 90;
    });

    // Optional patrol note
    if (rec.note) {
      ctx.fillStyle = '#5E556B';
      ctx.font = '600 26px "Noto Sans SC", "Noto Sans KR", sans-serif';
      ctx.fillText(`📝 ${rec.note}`, 124, 1165);
    }

    // Bottom small app name & character name (P31)
    ctx.fillStyle = '#5E556B';
    ctx.font = '600 24px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(TEXT.cardFooter[lang], 540, 1295);

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const fileName = `jogee-vineyard-${today}.png`;
      const file = new File([blob], fileName, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: TEXT.appTitle[lang] });
          return;
        } catch {
          // Fall back to direct download if share dismissed
        }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      document.getElementById('jogeeBubble').textContent = TEXT.savedAlert[lang];
    }, 'image/png');
  }

  document.getElementById('saveCardBtn').addEventListener('click', saveResultCardPNG);

  // Re-check date if user returns to tab after midnight
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      renderUI(true);
    }
  });

  renderUI(true);
  if (!state.introSeen) {
    openIntro(false);
  }
})();
