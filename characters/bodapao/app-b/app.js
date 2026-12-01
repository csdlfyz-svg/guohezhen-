(() => {
  'use strict';

  const STORAGE_KEY = 'bodapao_luck_oracle_v1';
  const TOWN_LANG_KEY = 'guohe_lang_v1';

  const EXPRESSIONS = {
    happy: '../assets/sprite/happy.png',
    proud: '../assets/sprite/proud.png',
    thinking: '../assets/sprite/thinking.png',
    love: '../assets/sprite/love.png',
    wink: '../assets/sprite/wink.png',
    celebrate: '../assets/sprite/celebrate.png',
    poseClover: '../assets/sprite/pose-clover.png',
    poseShare: '../assets/sprite/pose-share.png'
  };

  const TEXT = {
    backRoom: { zh: '返回菠大炮房间', ko: '보대포 방으로' },
    appTitle: { zh: '阳光幸运一签', ko: '햇살 행운 한 장' },
    appSub: { zh: '菠大炮 · 阳光幸运星', ko: '파대포 · 햇살 행운요정' },
    langToggle: { zh: '한국어', ko: '中文' },
    tabFortune: { zh: '今日幸运签', ko: '오늘의 운세' },
    tabWheel: { zh: '菠萝小转盘', ko: '파인애플 룰렛' },
    drawPrompt: { zh: '点一下，抽今日阳光幸运签', ko: '눌러서 오늘의 행운 뽑기' },
    drawRule: { zh: '每天一签，同一天结果固定哦', ko: '하루 한 번, 같은 날 결과는 고정!' },
    saveCardBtn: { zh: '保存 1080×1350 幸运卡片', ko: '1080×1350 행운 카드 저장' },
    disclaimer: {
      zh: '小提示：这是趣味小游戏，不是真的占卜哦~',
      ko: '안내: 진지한 점이 아니라 가볍게 즐기는 놀이예요~'
    },
    spinBtn: { zh: '帮我选一个！🍍', ko: '골라줘 파대포! 🍍' },
    spinningBtn: { zh: '转动中...', ko: '돌아가는 중...' },
    editMenuBtn: { zh: '改菜单', ko: '메뉴 수정' },
    editHint: { zh: '填写 8 个选项（留空会自动保留默认名）：', ko: '8개 항목을 입력해 주세요 (비우면 기본값 유지):' },
    resetMenuBtn: { zh: '恢复默认', ko: '기본값' },
    saveMenuBtn: { zh: '保存选项', ko: '저장하기' },
    privacyNote: {
      zh: '记录与自定义菜单只保存在这台手机里',
      ko: '기록과 메뉴 설정은 이 폰에만 저장돼요'
    },
    badgeWait: { zh: '今日待开启', ko: '오늘 대기 중' },
    badgeDone: { zh: '今日已锁定', ko: '오늘 확인 완료' },
    types: {
      good: { zh: '🌟 超好签 · 好运来啦', ko: '🌟 좋음 · 행운이 왔어!' },
      normal: { zh: '🍍 甜甜签 · 平稳顺心', ko: '🍍 보통 · 달콤한 하루' },
      caution: { zh: '💡 小提醒 · 思考有办法', ko: '💡 조심 · 생각하면 다 돼!' }
    },
    luckyPrefix: { zh: '今日幸运小物：', ko: '오늘의 행운 소품: ' },
    wheelPicked: { zh: '菠大炮帮你选中了：{item}！', ko: '파대포의 선택: {item}!' },
    welcomeLine: {
      zh: '多吃菠萝，好运常在！先抽一签，还是转个转盘？',
      ko: '오늘도 행운 가득! 운세를 뽑아볼까, 룰렛을 돌릴까?'
    },
    cardSaved: { zh: '幸运卡片已保存到相册/下载~', ko: '행운 카드가 저장되었어요~' }
  };

  // P36：30 条今日运势（好 15、普通 10、注意 5，注意以鼓励结尾，每条 <= 25 字）
  const FORTUNES = [
    // 好 (15)
    { type: 'good', zh: '今天运气像冰镇菠萝汁一样甜，冲就对了！', ko: '오늘 운세는 파인애플 주스처럼 달콤해, 직진!' },
    { type: 'good', zh: '出门会遇到开心小事，记得抬头笑一笑~', ko: '밖에 나가면 기분 좋은 일이 생길 거야, 활짝 웃자!' },
    { type: 'good', zh: '拖延的小任务今天一鼓作气就能搞定！', ko: '미뤄둔 작은 일도 오늘 한 번에 끝낼 수 있어!' },
    { type: 'good', zh: '好东西要一起分享，和朋友聊天会有惊喜。', ko: '좋은 건 나누면 두 배! 친구와의 수다에 행운이 있어.' },
    { type: 'good', zh: '四叶草正在向你招手，直觉今天特别准！', ko: '네잎클로버가 손짓하네, 오늘은 네 직감이 딱 맞아!' },
    { type: 'good', zh: '戴上阳光墨镜，今天你就是最亮眼的主角！', ko: '노란 선글라스 쓰고 출발, 오늘의 주인공은 바로 너!' },
    { type: 'good', zh: '卡了很久的问题，今天突然就会豁然开朗。', ko: '고민하던 문제가 오늘 갑자기 술술 풀릴 거야.' },
    { type: 'good', zh: '买零食或点奶茶时会有意想不到的满足感~', ko: '간식이나 음료 한 잔이 오늘 큰 행복을 줄 거야~' },
    { type: 'good', zh: '今天的努力都会变成双倍好运存进钱包里！', ko: '오늘의 노력이 두 배의 행운으로 돌아올 거야!' },
    { type: 'good', zh: '适合尝试一件新鲜小事，成功率高达99%！', ko: '새로운 작은 도전에 딱 좋은 날, 성공 확률 99%!' },
    { type: 'good', zh: '有人正悄悄记挂着你，发条消息问候一下吧。', ko: '누군가 널 반갑게 떠올리고 있어, 먼저 안부 전해봐!' },
    { type: 'good', zh: '午后的阳光特别偏爱你，适合散步和听歌。', ko: '오후 햇살이 네 편이야, 산책하며 음악 듣기 딱 좋아.' },
    { type: 'good', zh: '好消息正在派送中，保持好心情就能签收！', ko: '기쁜 소식이 배송 중! 웃고 있으면 바로 도착해.' },
    { type: 'good', zh: '今天效率拉满，做完正事能早早躺平休息啦。', ko: '오늘 집중력 최고! 일찍 끝내고 푹 쉴 수 있어.' },
    { type: 'good', zh: '菠大炮把全部好运气分给你，今天万事胜意！', ko: '파대포의 행운을 전부 나눠줄게, 오늘 모든 게 술술!' },

    // 普通 (10)
    { type: 'normal', zh: '平平淡淡也很甜，按自己的节奏慢慢走吧。', ko: '평범해도 충분히 달콤한 날, 내 속도대로 천천히 가자.' },
    { type: 'normal', zh: '喝一杯温水伸个懒腰，状态很快就会变好。', ko: '물 한 잔 마시고 기지개 켜면 컨디션이 쑥 올라갈 거야.' },
    { type: 'normal', zh: '今天适合整理桌面，心情也会跟着清爽起来。', ko: '책상 정리하기 좋은 날, 마음까지 상쾌해질 거야.' },
    { type: 'normal', zh: '不急着做大决定，吃顿好吃的再说也不迟~', ko: '큰 결정은 천천히, 맛있는 밥부터 먹고 생각해도 돼!' },
    { type: 'normal', zh: '小步前进也是进步，今天夸夸认真的自己吧。', ko: '작은 걸음도 전진이야, 오늘 열심히 한 나 자신을 칭찬해.' },
    { type: 'normal', zh: '戴上耳机隔绝喧嚣，专注做好手头这一件事。', ko: '이어폰 끼고 눈앞의 한 가지에만 집중해 보면 어때?' },
    { type: 'normal', zh: '天气变化记得多穿件衣服，暖暖和和最棒了。', ko: '기온 변화에 겉옷 챙기기! 따뜻하면 기분도 좋아져.' },
    { type: 'normal', zh: '平凡的一天也很珍贵，晚上记得早点休息哦。', ko: '평범한 하루도 소중해, 밤에는 일찍 푹 자도록 해.' },
    { type: 'normal', zh: '把大任务拆成三小块，一次只做一块就超轻松！', ko: '큰 일은 세 조각으로 나눠 봐, 하나씩 하면 훨씬 쉬워!' },
    { type: 'normal', zh: '和身边人说声谢谢，小小善意会暖一整天。', ko: '주변에 고맙다고 말 한마디 건네면 하루가 따뜻해져.' },

    // 注意 (5 - 必须以鼓励结尾)
    { type: 'caution', zh: '有点容易分心，先想一想，总会有办法的！', ko: '조금 산만해질 수 있지만, 생각해 보면 다 방법이 있어!' },
    { type: 'caution', zh: '别跟小插曲较劲，深呼吸三秒你一定能稳住！', ko: '작은 실수에 마음 쓰지 마, 심호흡하면 금방 괜찮아져!' },
    { type: 'caution', zh: '今天容易犯困，小憩十分钟后又是一条好汉！', ko: '오늘은 좀 졸릴 수 있어, 10분 쉬면 다시 에너지 충전!' },
    { type: 'caution', zh: '出门前检查下钥匙和手机，细心一点就顺顺利利！', ko: '외출 전 지갑·폰만 한 번 더 체크하면 문제없을 거야!' },
    { type: 'caution', zh: '就算遇到小麻烦也别怕，菠大炮会保护你的！', ko: '작은 걱정이 생겨도 겁내지 마, 파대포가 지켜줄게!' }
  ];

  const LUCKY_ITEMS = [
    { zh: '冰镇菠萝汁 🍍', ko: '시원한 파인애플 주스 🍍' },
    { zh: '黄色圆墨镜 🕶️', ko: '노란 둥근 선글라스 🕶️' },
    { zh: '四叶幸运草 🍀', ko: '네잎클로버 🍀' },
    { zh: '厚底小棕靴 🥾', ko: '갈색 작은 부츠 🥾' },
    { zh: '元气小星星 🌟', ko: '반짝 별 배지 🌟' }
  ];

  const DEFAULT_MENU = {
    zh: ['菠萝炒饭', '韩式拌饭', '麻辣烫', '芝士猪排', '海鲜乌冬', '脆皮炸鸡', '轻食沙拉', '金枪鱼饭团'],
    ko: ['파인애플 볶음밥', '비빔밥', '마라탕', '치즈 돈까스', '해물 우동', '바삭 치킨', '그린 샐러드', '참치 주먹밥']
  };

  const WHEEL_COLORS = ['#F4B400', '#FFF3C4', '#86B86C', '#FFE07D', '#F4B400', '#FFF3C4', '#86B86C', '#FFE07D'];

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // 稳定日期哈希，确保同一天结果固定（P17/P36）
  function hashDate(dateKey) {
    let h = 2166136261;
    for (let i = 0; i < dateKey.length; i += 1) {
      h ^= dateKey.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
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
        return { lang: resolveInitialLang('zh'), openedDates: {}, customMenu: null };
      }
      const p = JSON.parse(raw);
      return {
        lang: resolveInitialLang(p.lang),
        openedDates: p.openedDates && typeof p.openedDates === 'object' ? p.openedDates : {},
        customMenu: Array.isArray(p.customMenu) && p.customMenu.length === 8 ? p.customMenu : null
      };
    } catch {
      return { lang: resolveInitialLang('zh'), openedDates: {}, customMenu: null };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 存储满时静默降级
    }
  }

  let state = loadState();
  let currentTab = 'fortune';
  let wheelAngle = 0;
  let isSpinning = false;
  let lastPickedItem = null;

  function t(key, vars = {}) {
    const entry = TEXT[key];
    if (!entry) return '';
    let str = entry[state.lang] || entry.zh;
    Object.keys(vars).forEach((k) => {
      str = str.replace(`{${k}}`, String(vars[k]));
    });
    return str;
  }

  function getMenuItems() {
    return state.customMenu || DEFAULT_MENU[state.lang];
  }

  function setMascot(exprKey, bubbleStr, anim = '') {
    const img = document.getElementById('mascot-img');
    const burst = document.getElementById('star-burst');
    img.src = EXPRESSIONS[exprKey] || EXPRESSIONS.happy;
    document.getElementById('bubble-text').textContent = bubbleStr;

    img.classList.remove('anim-bounce', 'anim-jump');
    burst.classList.remove('active');
    void img.offsetWidth;
    if (anim === 'bounce') img.classList.add('anim-bounce');
    if (anim === 'jump') {
      img.classList.add('anim-jump');
      burst.classList.add('active');
    }
  }

  function getTodayFortune() {
    const todayKey = getTodayKey();
    const h = hashDate(todayKey);
    const fortune = FORTUNES[h % FORTUNES.length];
    const item = LUCKY_ITEMS[(h >> 3) % LUCKY_ITEMS.length];
    return { todayKey, fortune, item };
  }

  function renderFortuneView() {
    const { todayKey, fortune, item } = getTodayFortune();
    const isOpened = Boolean(state.openedDates[todayKey]);

    document.getElementById('fortune-date').textContent = todayKey;
    document.getElementById('fortune-tier-badge').textContent = isOpened ? t('badgeDone') : t('badgeWait');

    const unopened = document.getElementById('fortune-unopened');
    const opened = document.getElementById('fortune-opened');

    if (!isOpened) {
      unopened.classList.remove('hidden');
      opened.classList.add('hidden');
      if (currentTab === 'fortune') {
        setMascot('happy', t('welcomeLine'));
      }
      return;
    }

    unopened.classList.add('hidden');
    opened.classList.remove('hidden');

    const pill = document.getElementById('result-type-label');
    pill.className = `result-pill ${fortune.type}`;
    pill.textContent = TEXT.types[fortune.type][state.lang];
    document.getElementById('result-text').textContent = fortune[state.lang];
    document.getElementById('lucky-item').textContent = `${t('luckyPrefix')}${item[state.lang]}`;

    if (currentTab === 'fortune') {
      if (fortune.type === 'good') {
        setMascot('celebrate', fortune[state.lang], 'jump');
      } else if (fortune.type === 'normal') {
        setMascot('wink', fortune[state.lang], 'bounce');
      } else {
        setMascot('thinking', fortune[state.lang], 'bounce');
      }
    }
  }

  function drawFortune() {
    const btn = document.getElementById('btn-draw');
    btn.classList.add('anim-shake');
    const todayKey = getTodayKey();
    state.openedDates[todayKey] = true;
    saveState();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      btn.classList.remove('anim-shake');
      renderFortuneView();
    }, reduced ? 0 : 420);
  }

  // --- 转盘绘制与 3 秒减速动画（P24） ---
  function drawWheel() {
    const canvas = document.getElementById('wheel-canvas');
    const ctx = canvas.getContext('2d');
    const items = getMenuItems();
    const W = canvas.width;
    const cx = W / 2;
    const cy = W / 2;
    const radius = cx - 14;
    const slice = (Math.PI * 2) / items.length;

    ctx.clearRect(0, 0, W, W);

    // 外圈底盘
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 10, 0, Math.PI * 2);
    ctx.fillStyle = '#5C3D2E';
    ctx.fill();

    items.forEach((label, i) => {
      const start = wheelAngle + i * slice;
      const end = start + slice;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length];
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#FFFFFF';
      ctx.stroke();

      // 文字
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#3B281E';
      ctx.font = 'bold 24px "Noto Sans SC", "Noto Sans KR", sans-serif';
      const trimmed = label.length > 7 ? `${label.slice(0, 6)}…` : label;
      ctx.fillText(trimmed, radius - 22, 9);
      ctx.restore();
    });

    // 中心按钮圆
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#F4B400';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '32px sans-serif';
    ctx.fillText('🍍', cx, cy + 2);
  }

  function getSelectedWheelIndex() {
    const items = getMenuItems();
    const slice = (Math.PI * 2) / items.length;
    // 指针在顶部 (-Math.PI / 2)
    const pointerAngle = (-Math.PI / 2 - wheelAngle) % (Math.PI * 2);
    const normalized = (pointerAngle + Math.PI * 2) % (Math.PI * 2);
    return Math.floor(normalized / slice) % items.length;
  }

  function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;
    const btn = document.getElementById('btn-spin');
    btn.disabled = true;
    btn.textContent = t('spinningBtn');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 120 : 3000;
    const extraTurns = reduced ? Math.PI * 2 : (5 + Math.random() * 3) * Math.PI * 2;
    const startAngle = wheelAngle;
    const targetAngle = startAngle + extraTurns + Math.random() * Math.PI * 2;
    const startTime = performance.now();

    function step(now) {
      const elapsed = Math.min((now - startTime) / duration, 1);
      // easeOutCubic 3 秒平滑减速
      const eased = 1 - Math.pow(1 - elapsed, 3);
      wheelAngle = startAngle + (targetAngle - startAngle) * eased;
      drawWheel();

      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        isSpinning = false;
        btn.disabled = false;
        btn.textContent = t('spinBtn');

        const idx = getSelectedWheelIndex();
        lastPickedItem = getMenuItems()[idx];
        const msg = t('wheelPicked', { item: lastPickedItem });
        const box = document.getElementById('wheel-result-box');
        box.classList.remove('hidden');
        document.getElementById('wheel-result-label').textContent = msg;
        setMascot('love', `${msg} 🍍`, 'jump');
      }
    }

    requestAnimationFrame(step);
  }

  function renderMenuInputs() {
    const wrap = document.getElementById('menu-inputs');
    wrap.innerHTML = '';
    const items = getMenuItems();
    items.forEach((val, idx) => {
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.maxLength = 12;
      inp.value = val;
      inp.dataset.idx = String(idx);
      wrap.appendChild(inp);
    });
  }

  // --- Canvas 导出 1080×1350 运势卡 ---
  function wrapText(ctx, text, x, y, maxW, lineH) {
    const chars = Array.from(text);
    let line = '';
    let cy = y;
    for (let i = 0; i < chars.length; i += 1) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxW && i > 0) {
        ctx.fillText(line, x, cy);
        line = chars[i];
        cy += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, cy);
  }

  function drawVectorMascot(ctx, cx, cy) {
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
    ctx.strokeStyle = '#3B281E';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy + 6, 16, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  function renderFortuneCardCanvas(imgOrNull, todayKey, fortune, item) {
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
    ctx.fillText(todayKey, W / 2, 240);

    if (imgOrNull) {
      ctx.drawImage(imgOrNull, (W - 400) / 2, 280, 400, 400);
    } else {
      drawVectorMascot(ctx, W / 2, 480);
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(110, 720, W - 220, 440, 36);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#EFE2BF';
    ctx.stroke();

    ctx.fillStyle = '#4F7F37';
    ctx.font = 'bold 38px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.fillText(TEXT.types[fortune.type][state.lang], W / 2, 805);

    ctx.fillStyle = '#3B281E';
    ctx.font = 'bold 42px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'left';
    wrapText(ctx, fortune[state.lang], 165, 895, W - 330, 64);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#6E5649';
    ctx.font = '600 32px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.fillText(`${t('luckyPrefix')}${item[state.lang]}`, W / 2, 1105);

    ctx.font = '600 26px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.fillText(`${t('appTitle')} · ${t('appSub')} · ${state.lang === 'ko' ? '과핵진' : '果核镇'}`, W / 2, 1235);
    return canvas;
  }

  function downloadBlob(blob, fileName) {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    setMascot('proud', t('cardSaved'), 'bounce');
  }

  function exportFortuneCard() {
    const { todayKey, fortune, item } = getTodayFortune();
    const fileName = `bodapao-fortune-${todayKey}.png`;

    const img = new Image();
    img.onload = () => {
      let canvas = renderFortuneCardCanvas(img, todayKey, fortune, item);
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
                // 取消则回退下载
              }
            }
          }
          downloadBlob(blob, fileName);
        }, 'image/png');
      } catch {
        canvas = renderFortuneCardCanvas(null, todayKey, fortune, item);
        canvas.toBlob((blob) => downloadBlob(blob, fileName), 'image/png');
      }
    };
    img.onerror = () => {
      const canvas = renderFortuneCardCanvas(null, todayKey, fortune, item);
      canvas.toBlob((blob) => downloadBlob(blob, fileName), 'image/png');
    };
    img.src = EXPRESSIONS.poseClover;
  }

  function renderTexts() {
    document.documentElement.lang = state.lang === 'ko' ? 'ko' : 'zh-CN';
    const backEl = document.getElementById('t-backRoom');
    if (backEl) backEl.textContent = t('backRoom');
    document.getElementById('t-appTitle').textContent = t('appTitle');
    document.getElementById('t-appSub').textContent = t('appSub');
    document.getElementById('btn-lang').textContent = t('langToggle');
    document.getElementById('t-tabFortune').textContent = t('tabFortune');
    document.getElementById('t-tabWheel').textContent = t('tabWheel');
    document.getElementById('t-drawPrompt').textContent = t('drawPrompt');
    document.getElementById('t-drawRule').textContent = t('drawRule');
    document.getElementById('btn-save-card').textContent = t('saveCardBtn');
    document.getElementById('t-disclaimer').textContent = t('disclaimer');
    document.getElementById('btn-spin').textContent = isSpinning ? t('spinningBtn') : t('spinBtn');
    document.getElementById('btn-edit-menu').textContent = t('editMenuBtn');
    document.getElementById('t-editHint').textContent = t('editHint');
    document.getElementById('btn-reset-menu').textContent = t('resetMenuBtn');
    document.getElementById('btn-save-menu').textContent = t('saveMenuBtn');
    document.getElementById('t-privacyNote').textContent = t('privacyNote');
  }

  function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.tab-btn').forEach((b) => {
      const active = b.dataset.tab === tab;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.getElementById('view-fortune').classList.toggle('hidden', tab !== 'fortune');
    document.getElementById('view-wheel').classList.toggle('hidden', tab !== 'wheel');

    if (tab === 'fortune') {
      renderFortuneView();
    } else {
      drawWheel();
      if (lastPickedItem) {
        setMascot('love', t('wheelPicked', { item: lastPickedItem }));
      } else {
        setMascot('happy', t('welcomeLine'));
      }
    }
  }

  // 事件绑定
  function applyLang(nextLang) {
    state.lang = nextLang === 'ko' ? 'ko' : 'zh';
    try { sessionStorage.setItem(TOWN_LANG_KEY, state.lang); } catch (_) {}
    saveState();
    renderTexts();
    renderFortuneView();
    drawWheel();
    if (!document.getElementById('menu-editor').classList.contains('hidden')) {
      renderMenuInputs();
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

  document.querySelectorAll('.tab-btn').forEach((b) => {
    b.addEventListener('click', () => switchTab(b.dataset.tab));
  });

  document.getElementById('btn-draw').addEventListener('click', drawFortune);
  document.getElementById('btn-save-card').addEventListener('click', exportFortuneCard);
  document.getElementById('btn-spin').addEventListener('click', spinWheel);

  document.getElementById('btn-edit-menu').addEventListener('click', () => {
    const editor = document.getElementById('menu-editor');
    const opening = editor.classList.contains('hidden');
    editor.classList.toggle('hidden');
    if (opening) renderMenuInputs();
  });

  document.getElementById('btn-reset-menu').addEventListener('click', () => {
    state.customMenu = null;
    saveState();
    renderMenuInputs();
    drawWheel();
  });

  document.getElementById('btn-save-menu').addEventListener('click', () => {
    const inputs = Array.from(document.querySelectorAll('#menu-inputs input'));
    const fallback = DEFAULT_MENU[state.lang];
    state.customMenu = inputs.map((inp, i) => inp.value.trim() || fallback[i]);
    saveState();
    document.getElementById('menu-editor').classList.add('hidden');
    drawWheel();
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js?v=4').then((reg) => reg.update()).catch(() => {});
  }

  try {
    if (window.self !== window.top) {
      document.getElementById('standalone-nav')?.classList.add('hidden');
    }
  } catch (_) {}
  try { sessionStorage.setItem(TOWN_LANG_KEY, state.lang); } catch (_) {}

  renderTexts();
  renderFortuneView();
  drawWheel();
})();
