(() => {
  'use strict';

  // 佛小柑全屏 2D 光标跟随伙伴（仅修改本房间目录内文件，零外部库，100% 复用 css/common.css 令牌）
  const HIDE_KEY = 'foshou_walker_hidden';
  const LANG_KEY = 'foshou_room_lang';
  const TOWN_LANG_KEY = 'guohe_lang_v1';

  const STOP_DIST = 60;          // 停在离光标 60px 处
  const START_WALK_DIST = 65;    // 轻微滞回避免 60px 边界微颤
  const LOOK_DELAY_SEC = 3.0;    // 到达停下 3 秒后左右张望
  const LOOK_HOLD_SEC = 0.62;    // 左右各张望一次（共翻转 2 次）
  const SLEEP_DELAY_SEC = 20.0;  // 光标/触摸 20 秒不动进入午睡
  const SURPRISED_SEC = 1.8;     // 点一下展示 surprised 的时长
  const WALK_FPS = 7.5;          // walk.png 横排 4 帧播放帧率
  const DRAG_THRESHOLD = 6;      // 区分轻点与拖动的像素阈值

  // 解析 ../assets/sprite/ 路径（兼容从房间根目录 index.html 加载）
  const scriptEl = document.currentScript;
  const spriteBase = scriptEl && scriptEl.src
    ? new URL('../assets/sprite/', scriptEl.src).href
    : './assets/sprite/';

  const SPRITES = {
    idle: `${spriteBase}idle.png`,
    walk: `${spriteBase}walk.png`,
    sleep: `${spriteBase}sleep.png`,
    surprised: `${spriteBase}surprised.png`,
  };

  // 预加载 4 张标准精灵图，避免切态闪烁
  Object.values(SPRITES).forEach((url) => {
    const preload = new Image();
    preload.src = url;
  });

  const QUOTES = {
    zh: [
      '呀！被你点到啦，慢慢来，先润润喉呀～',
      '咦？佛小柑正跟着你逛风车茶坡呢！',
      '累了就歇歇脚，喝杯 60°C 不苦的好茶就都好啦～',
      '轻轻戳到我的金佛手瓣啦，香香的吧～',
      '今天也在好好照顾自己，佛小柑陪着你哦！',
    ],
    ko: [
      '앗! 깜짝이야~ 천천히, 따뜻한 차 한 모금부터 해유~',
      '어? 불소감이 커서를 따라 풍차 언덕 산책 중이야!',
      '피곤할 땐 잠시 쉬어가~ 60°C 안 쓴 차 한 잔이면 괜찮아유!',
      '내 황금 불수감 모자를 톡 건드렸네, 향긋하지~',
      '오늘도 잘 버텨 줘서 고마워, 늘 곁에 있을게!',
    ],
  };

  function getLang() {
    try {
      const town = sessionStorage.getItem(TOWN_LANG_KEY);
      if (town === 'ko' || town === 'zh') return town;
    } catch {
      // ignore
    }
    try {
      return localStorage.getItem(LANG_KEY) === 'ko' ? 'ko' : 'zh';
    } catch {
      return 'zh';
    }
  }

  const motionMedia = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };
  let reduceMotion = Boolean(motionMedia.matches);

  function getSpriteSize() {
    return window.innerWidth <= 520 ? 64 : 72;
  }

  // 注入自包含轻量样式（全部颜色严格使用 ../../css/common.css 令牌，零硬编码色值）
  const style = document.createElement('style');
  style.textContent = `
    .fw-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 40;
      overflow: hidden;
    }
    .fw-actor {
      position: fixed;
      left: 0;
      top: 0;
      width: var(--fw-size, 84px);
      height: var(--fw-size, 84px);
      pointer-events: auto;
      cursor: grab;
      touch-action: none;
      user-select: none;
      -webkit-user-drag: none;
      will-change: transform;
      display: flex;
      align-items: center;
      justify-content: center;
      outline: none;
    }
    .fw-actor:focus-visible .fw-sprite {
      box-shadow: var(--fg-focus-ring);
      border-radius: 22px;
    }
    .fw-actor.is-dragging {
      cursor: grabbing;
    }
    .fw-shadow {
      position: absolute;
      bottom: 3px;
      left: 50%;
      width: 54%;
      height: 11px;
      transform: translateX(-50%);
      border-radius: var(--radius-pill);
      background: var(--fg-progress-track);
      filter: blur(2px);
      pointer-events: none;
      transition: transform 0.18s ease, opacity 0.18s ease;
    }
    .fw-actor.is-dragging .fw-shadow {
      transform: translateX(-50%) scale(0.65);
      opacity: 0.45;
    }
    .fw-sprite {
      position: relative;
      width: 100%;
      height: 100%;
      background-repeat: no-repeat;
      background-position: 0 0;
      background-size: 100% 100%;
      filter: var(--fg-shadow-tile-img);
      transform-origin: center 82%;
      transition: filter 0.16s ease;
    }
    .fw-actor.is-dragging .fw-sprite {
      filter: var(--fg-shadow-figure);
    }
    .fw-actor.is-pop .fw-sprite {
      animation: fwSurprisedPop 0.36s var(--ease-spring);
    }
    @keyframes fwSurprisedPop {
      0% { transform: scale(var(--fw-flip, 1), 1); }
      40% { transform: scale(calc(var(--fw-flip, 1) * 1.1), 0.9) translateY(3px); }
      75% { transform: scale(calc(var(--fw-flip, 1) * 0.96), 1.08) translateY(-7px); }
      100% { transform: scale(var(--fw-flip, 1), 1); }
    }
    .fw-zzz {
      position: absolute;
      top: -16px;
      right: 4px;
      display: inline-flex;
      align-items: flex-end;
      gap: 2px;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.24s ease;
      font-family: var(--font-display);
      font-weight: 800;
      color: var(--fg-main-deep);
      text-shadow: var(--fg-shadow-inset-white);
    }
    .fw-actor.is-sleeping .fw-zzz {
      opacity: 1;
    }
    .fw-zzz span {
      display: inline-block;
      line-height: 1;
      animation: fwZzzFloat 2.2s ease-in-out infinite;
    }
    .fw-zzz span:nth-child(1) { font-size: 11px; animation-delay: 0s; }
    .fw-zzz span:nth-child(2) { font-size: 14px; animation-delay: 0.45s; }
    .fw-zzz span:nth-child(3) { font-size: 17px; animation-delay: 0.9s; }
    @keyframes fwZzzFloat {
      0%, 100% { transform: translateY(3px) scale(0.92); opacity: 0.45; }
      50% { transform: translateY(-7px) scale(1.08); opacity: 1; }
    }
    .fw-bubble {
      position: fixed;
      left: 0;
      top: 0;
      z-index: 41;
      max-width: 240px;
      padding: 8px 13px;
      border-radius: 16px;
      background: var(--fg-card-soft);
      border: 1px solid var(--fg-border-strong);
      color: var(--fg-ink);
      font-family: var(--font-body);
      font-size: 12.5px;
      font-weight: 700;
      line-height: 1.48;
      text-align: center;
      box-shadow: var(--fg-shadow-card-refined), var(--fg-shadow-inset-white);
      pointer-events: none;
      opacity: 0;
      transform: translateY(6px);
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .fw-bubble.is-visible {
      opacity: 1;
      transform: translateY(0);
    }
    .fw-toggle {
      position: fixed;
      right: 10px;
      bottom: 10px;
      z-index: 42;
      min-height: 24px;
      padding: 0 9px;
      border-radius: var(--radius-pill);
      border: 1px solid var(--fg-border-hairline);
      background: var(--fg-grad-bar-glass);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: var(--fg-ink-muted);
      font-family: inherit;
      font-size: 11px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.02em;
      cursor: pointer;
      opacity: 0.58;
      box-shadow: var(--fg-shadow-sm);
      transition: opacity 0.18s ease, transform 0.16s var(--ease-spring), color 0.16s ease, border-color 0.16s ease;
    }
    .fw-toggle:hover {
      opacity: 1;
      color: var(--fg-ink);
      border-color: var(--fg-border-strong);
      transform: translateY(-1px);
    }
    .fw-toggle:focus-visible {
      opacity: 1;
      outline: none;
      box-shadow: var(--fg-focus-ring);
    }
    @media (prefers-reduced-motion: reduce) {
      .fw-actor.is-pop .fw-sprite,
      .fw-zzz span {
        animation: none !important;
      }
      .fw-zzz span {
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);

  // DOM 构建
  const layer = document.createElement('div');
  layer.className = 'fw-layer';

  const actor = document.createElement('div');
  actor.className = 'fw-actor';
  actor.setAttribute('role', 'button');
  actor.setAttribute('tabindex', '0');

  const shadowEl = document.createElement('span');
  shadowEl.className = 'fw-shadow';
  shadowEl.setAttribute('aria-hidden', 'true');

  const spriteEl = document.createElement('div');
  spriteEl.className = 'fw-sprite';

  const zzzEl = document.createElement('span');
  zzzEl.className = 'fw-zzz';
  zzzEl.setAttribute('aria-hidden', 'true');
  zzzEl.innerHTML = '<span>z</span><span>z</span><span>Z</span>';

  actor.appendChild(shadowEl);
  actor.appendChild(spriteEl);
  actor.appendChild(zzzEl);

  const bubble = document.createElement('div');
  bubble.className = 'fw-bubble';
  bubble.setAttribute('role', 'status');
  bubble.setAttribute('aria-live', 'polite');

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'fw-toggle';

  layer.appendChild(actor);
  layer.appendChild(bubble);
  document.body.appendChild(layer);
  document.body.appendChild(toggleBtn);

  // 状态机核心数据
  // state: 'idle' | 'walk' | 'look_around' | 'sleep' | 'surprised' | 'drag'
  let hidden = false;
  try {
    hidden = localStorage.getItem(HIDE_KEY) === '1';
  } catch {
    hidden = false;
  }

  let spriteSize = getSpriteSize();
  const st = {
    state: 'idle',
    x: Math.min(180, Math.max(70, window.innerWidth * 0.18)),
    y: Math.max(120, window.innerHeight - 104),
    cursorX: Math.min(180, Math.max(70, window.innerWidth * 0.18)),
    cursorY: Math.max(120, window.innerHeight - 104),
    hasPointerTarget: false,
    facing: 1,              // 1 = 朝右(默认)，-1 = 朝左(仅向左走或张望时翻转)
    lookBaseFacing: 1,
    lookStep: 0,            // 0 -> 第1次翻转, 1 -> 第2次翻转回正
    lookTimer: 0,
    lookedAround: false,
    idleTimer: 0,
    surprisedTimer: 0,
    lastActivityMs: performance.now(),
    walkFrame: 0,
    walkFrameAccum: 0,
    currentSpriteKey: '',
    dragging: false,
    pointerId: null,
    dragStartX: 0,
    dragStartY: 0,
    grabOffsetX: 0,
    grabOffsetY: 0,
    movedDuringDrag: false,
  };

  let rafId = null;
  let lastFrameMs = performance.now();
  let bubbleTimer = null;
  let quoteIndex = -1;

  function clampPos(px, py) {
    const padX = Math.max(36, spriteSize * 0.52);
    const padTop = Math.max(56, spriteSize * 0.62);
    const padBot = Math.max(46, spriteSize * 0.58);
    return {
      x: Math.max(padX, Math.min(window.innerWidth - padX, px)),
      y: Math.max(padTop, Math.min(window.innerHeight - padBot, py)),
    };
  }

  function applyReducedMotionAnchor() {
    const pos = clampPos(window.innerWidth - 68, window.innerHeight - 108);
    st.x = pos.x;
    st.y = pos.y;
    st.facing = 1;
  }

  function setSpriteVisual(key, frameIdx = 0) {
    if (st.currentSpriteKey !== key) {
      st.currentSpriteKey = key;
      spriteEl.style.backgroundImage = `url("${SPRITES[key]}")`;
      if (key === 'walk') {
        spriteEl.style.backgroundSize = `${spriteSize * 4}px ${spriteSize}px`;
      } else {
        spriteEl.style.backgroundSize = `${spriteSize}px ${spriteSize}px`;
        spriteEl.style.backgroundPosition = '0px 0px';
      }
    }
    if (key === 'walk') {
      const f = ((frameIdx % 4) + 4) % 4;
      spriteEl.style.backgroundPosition = `-${f * spriteSize}px 0px`;
    }
  }

  function positionBubble() {
    const bw = Math.min(240, bubble.offsetWidth || 180);
    const bh = bubble.offsetHeight || 42;
    const bx = Math.max(12, Math.min(window.innerWidth - bw - 12, st.x - bw * 0.5));
    let by = st.y - spriteSize * 0.56 - bh - 10;
    if (by < 14) {
      by = Math.min(window.innerHeight - bh - 14, st.y + spriteSize * 0.56 + 10);
    }
    bubble.style.left = `${Math.round(bx)}px`;
    bubble.style.top = `${Math.round(by)}px`;
  }

  function showBubble(text) {
    bubble.textContent = text;
    bubble.classList.add('is-visible');
    positionBubble();
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => {
      bubble.classList.remove('is-visible');
    }, 2600);
  }

  function hideBubble() {
    clearTimeout(bubbleTimer);
    bubble.classList.remove('is-visible');
  }

  function renderActor() {
    actor.style.setProperty('--fw-size', `${spriteSize}px`);
    const left = st.x - spriteSize * 0.5;
    const top = st.y - spriteSize * 0.5;
    actor.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`;

    const tilt = st.state === 'drag' ? -5 : 0;
    const flip = reduceMotion ? 1 : st.facing;
    spriteEl.style.setProperty('--fw-flip', String(flip));
    spriteEl.style.transform = `scaleX(${flip}) rotate(${tilt}deg)`;

    actor.classList.toggle('is-dragging', st.state === 'drag');
    actor.classList.toggle('is-sleeping', st.state === 'sleep');

    if (st.state === 'walk' && !reduceMotion) {
      setSpriteVisual('walk', st.walkFrame);
    } else if (st.state === 'sleep') {
      setSpriteVisual('sleep', 0);
    } else if (st.state === 'surprised' || st.state === 'drag') {
      setSpriteVisual('surprised', 0);
    } else {
      setSpriteVisual('idle', 0);
    }

    if (bubble.classList.contains('is-visible')) {
      positionBubble();
    }
  }

  function updateAriaAndToggle() {
    const ko = getLang() === 'ko';
    toggleBtn.textContent = hidden
      ? (ko ? '🍋 보이기' : '🍋 显示')
      : (ko ? '숨기기' : '隐藏');
    toggleBtn.setAttribute('aria-pressed', String(hidden));
    actor.setAttribute('aria-label', ko ? '불소감 따라다니기 캐릭터 (클릭하거나 드래그)' : '跟随光标的佛小柑（点击打招呼或拖动移动）');
    layer.style.display = hidden ? 'none' : 'block';
  }

  function enterIdle(resetLook = true) {
    st.state = 'idle';
    st.idleTimer = 0;
    if (resetLook) st.lookedAround = false;
  }

  function triggerSurprised() {
    st.state = 'surprised';
    st.surprisedTimer = SURPRISED_SEC;
    st.lastActivityMs = performance.now();
    st.idleTimer = 0;
    st.lookedAround = false;

    const list = QUOTES[getLang()] || QUOTES.zh;
    quoteIndex = (quoteIndex + 1) % list.length;
    showBubble(list[quoteIndex]);

    if (!reduceMotion) {
      actor.classList.remove('is-pop');
      void actor.offsetWidth;
      actor.classList.add('is-pop');
    }
    renderActor();
  }

  function recordPointerActivity(px, py) {
    st.cursorX = px;
    st.cursorY = py;
    st.hasPointerTarget = true;
    st.lastActivityMs = performance.now();

    if (st.state === 'sleep') {
      enterIdle(true);
      renderActor();
    } else if (st.state === 'look_around') {
      // 光标移动打断张望，准备跟随
      st.facing = st.lookBaseFacing;
      enterIdle(true);
    }
  }

  // 桌面端鼠标跟随
  window.addEventListener('pointermove', (e) => {
    if (hidden || st.dragging) return;
    if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
      recordPointerActivity(e.clientX, e.clientY);
    }
  }, { passive: true });

  // 手机端：记录最后一次触摸的位置，佛小柑平滑走到该点附近 60px 处
  window.addEventListener('pointerdown', (e) => {
    if (hidden || st.dragging) return;
    if (e.target === toggleBtn || actor.contains(e.target)) return;
    if (e.pointerType === 'touch') {
      recordPointerActivity(e.clientX, e.clientY);
    } else {
      st.lastActivityMs = performance.now();
      if (st.state === 'sleep') {
        enterIdle(true);
        renderActor();
      }
    }
  }, { passive: true });

  // 角色交互：轻点触发 surprised + 台词；拖动抓起移动，放开后继续跟随
  actor.addEventListener('pointerdown', (e) => {
    if (hidden) return;
    e.stopPropagation();
    st.lastActivityMs = performance.now();

    if (reduceMotion) {
      triggerSurprised();
      return;
    }

    st.dragging = true;
    st.pointerId = e.pointerId;
    st.movedDuringDrag = false;
    st.dragStartX = e.clientX;
    st.dragStartY = e.clientY;
    st.grabOffsetX = e.clientX - st.x;
    st.grabOffsetY = e.clientY - st.y;
    if (actor.setPointerCapture) {
      try {
        actor.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  });

  actor.addEventListener('pointermove', (e) => {
    if (!st.dragging || e.pointerId !== st.pointerId) return;
    const moveDist = Math.hypot(e.clientX - st.dragStartX, e.clientY - st.dragStartY);
    if (!st.movedDuringDrag && moveDist >= DRAG_THRESHOLD) {
      st.movedDuringDrag = true;
      st.state = 'drag';
      hideBubble();
    }
    if (st.movedDuringDrag) {
      const clamped = clampPos(e.clientX - st.grabOffsetX, e.clientY - st.grabOffsetY);
      st.x = clamped.x;
      st.y = clamped.y;
      st.lastActivityMs = performance.now();
      renderActor();
    }
  });

  function finishPointerInteraction(e) {
    if (!st.dragging || (e && st.pointerId !== null && e.pointerId !== st.pointerId)) return;
    const wasDrag = st.movedDuringDrag;
    st.dragging = false;
    st.pointerId = null;

    if (!wasDrag) {
      triggerSurprised();
      return;
    }

    // 拖动放开后保持当前光标目标并平滑继续跟随
    st.lastActivityMs = performance.now();
    if (e && typeof e.clientX === 'number' && typeof e.clientY === 'number') {
      st.cursorX = e.clientX;
      st.cursorY = e.clientY;
      st.hasPointerTarget = true;
    }
    enterIdle(true);
    renderActor();
  }

  actor.addEventListener('pointerup', finishPointerInteraction);
  actor.addEventListener('pointercancel', finishPointerInteraction);

  // 键盘回车 / 空格也能礼貌打招呼
  actor.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerSurprised();
    }
  });

  // 右下角 [隐藏] 按钮（选择保存到 localStorage）
  toggleBtn.addEventListener('click', () => {
    hidden = !hidden;
    try {
      localStorage.setItem(HIDE_KEY, hidden ? '1' : '0');
    } catch {
      // ignore
    }
    updateAriaAndToggle();
    if (hidden) {
      hideBubble();
      stopLoop();
    } else {
      st.lastActivityMs = performance.now();
      enterIdle(true);
      if (reduceMotion) applyReducedMotionAnchor();
      renderActor();
      startLoop();
    }
  });

  window.addEventListener('foshou-lang-change', updateAriaAndToggle);

  window.addEventListener('resize', () => {
    const nextSize = getSpriteSize();
    if (nextSize !== spriteSize) {
      spriteSize = nextSize;
      st.currentSpriteKey = ''; // 强制刷新精灵图尺寸缩放
    }
    if (reduceMotion) {
      applyReducedMotionAnchor();
    } else {
      const pos = clampPos(st.x, st.y);
      st.x = pos.x;
      st.y = pos.y;
    }
    renderActor();
  });

  function onMotionChange(e) {
    reduceMotion = Boolean(e.matches);
    if (reduceMotion) {
      applyReducedMotionAnchor();
      if (st.state === 'walk' || st.state === 'look_around' || st.state === 'drag') {
        enterIdle(true);
      }
    }
    renderActor();
  }
  if (motionMedia.addEventListener) {
    motionMedia.addEventListener('change', onMotionChange);
  }

  // 主状态机帧循环（仅用 requestAnimationFrame，离开页面 / 隐藏即彻底停止）
  function step(now) {
    rafId = null;
    if (hidden || document.hidden) return;

    const dt = Math.min(0.05, Math.max(0, (now - lastFrameMs) / 1000));
    lastFrameMs = now;
    const inactiveSec = (now - st.lastActivityMs) / 1000;

    if (reduceMotion) {
      // 减少动态效果：不走动、不翻转，仅在原地按时间/点击切换静态表情
      if (st.state === 'surprised') {
        st.surprisedTimer -= dt;
        if (st.surprisedTimer <= 0) enterIdle(true);
      } else if (st.state !== 'sleep' && inactiveSec >= SLEEP_DELAY_SEC) {
        st.state = 'sleep';
      }
      renderActor();
      rafId = requestAnimationFrame(step);
      return;
    }

    if (st.state === 'drag') {
      renderActor();
      rafId = requestAnimationFrame(step);
      return;
    }

    if (st.state === 'surprised') {
      st.surprisedTimer -= dt;
      if (st.surprisedTimer <= 0) {
        enterIdle(true);
      }
      renderActor();
      rafId = requestAnimationFrame(step);
      return;
    }

    // 检查是否达到 20 秒不动 -> 进入午睡
    if (st.state !== 'sleep' && inactiveSec >= SLEEP_DELAY_SEC) {
      st.state = 'sleep';
      st.facing = 1;
      renderActor();
      rafId = requestAnimationFrame(step);
      return;
    }

    // 计算当前与目标光标的 2D 距离
    const dx = st.cursorX - st.x;
    const dy = st.cursorY - st.y;
    const dist = Math.hypot(dx, dy);

    if (st.state === 'sleep') {
      // 保持午睡等待指针唤醒
      renderActor();
      rafId = requestAnimationFrame(step);
      return;
    }

    // 需要追随目标（距离超过 60px 且有有效目标）
    const shouldWalk = st.hasPointerTarget && (
      st.state === 'walk' ? dist > STOP_DIST + 1.5 : dist > START_WALK_DIST
    );

    if (shouldWalk) {
      st.state = 'walk';
      st.idleTimer = 0;
      st.lookedAround = false;

      // 目标停驻点：位于离光标 60px 的方向线上
      const ux = dx / dist;
      const uy = dy / dist;
      const desired = clampPos(st.cursorX - ux * STOP_DIST, st.cursorY - uy * STOP_DIST);
      const remX = desired.x - st.x;
      const remY = desired.y - st.y;
      const remDist = Math.hypot(remX, remY);

      if (remDist <= 1.5) {
        st.x = desired.x;
        st.y = desired.y;
        enterIdle(true);
      } else {
        // 平滑追近速度（远快近缓，手感自然跟手）
        const speed = Math.max(72, Math.min(310, remDist * 4.4));
        const moveLen = Math.min(remDist, speed * dt);
        const vx = (remX / remDist) * moveLen;
        const vy = (remY / remDist) * moveLen;

        st.x += vx;
        st.y += vy;

        // 只在向左走时左右翻转；向右走时保持默认朝右
        if (vx < -0.35) st.facing = -1;
        else if (vx > 0.35) st.facing = 1;

        st.walkFrameAccum += dt * WALK_FPS;
        if (st.walkFrameAccum >= 1) {
          st.walkFrame = (st.walkFrame + Math.floor(st.walkFrameAccum)) % 4;
          st.walkFrameAccum %= 1;
        }
      }
    } else if (st.state === 'walk') {
      // 刚到达 60px 圈内 -> 切入 idle
      enterIdle(true);
    } else if (st.state === 'idle') {
      st.idleTimer += dt;
      if (!st.lookedAround && st.idleTimer >= LOOK_DELAY_SEC) {
        // 到达停满 3 秒 -> 左右张望（共翻转 2 次）
        st.state = 'look_around';
        st.lookBaseFacing = st.facing;
        st.lookStep = 0;
        st.lookTimer = 0;
        st.facing = -st.lookBaseFacing; // 第 1 次翻转
      }
    } else if (st.state === 'look_around') {
      st.lookTimer += dt;
      if (st.lookStep === 0 && st.lookTimer >= LOOK_HOLD_SEC) {
        st.lookStep = 1;
        st.lookTimer = 0;
        st.facing = st.lookBaseFacing; // 第 2 次翻转回正
      } else if (st.lookStep === 1 && st.lookTimer >= LOOK_HOLD_SEC) {
        st.lookedAround = true;
        enterIdle(false);
      }
    }

    renderActor();
    rafId = requestAnimationFrame(step);
  }

  function startLoop() {
    if (hidden || document.hidden || rafId !== null) return;
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(step);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // 离开页面或切到后台时立即停止 rAF
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else {
      lastFrameMs = performance.now();
      startLoop();
    }
  });
  window.addEventListener('pagehide', stopLoop);
  window.addEventListener('pageshow', startLoop);

  // 初始化
  updateAriaAndToggle();
  if (reduceMotion) {
    applyReducedMotionAnchor();
  } else {
    const startPos = clampPos(st.x, st.y);
    st.x = startPos.x;
    st.y = startPos.y;
    st.cursorX = startPos.x;
    st.cursorY = startPos.y;
  }
  renderActor();
  startLoop();

  // 只读状态观察接口，方便排查状态机流转
  window.__foxiaoganWalker = {
    getState: () => ({
      state: st.state,
      x: Math.round(st.x),
      y: Math.round(st.y),
      cursorX: Math.round(st.cursorX),
      cursorY: Math.round(st.cursorY),
      facing: st.facing,
      walkFrame: st.walkFrame,
      lookedAround: st.lookedAround,
      hidden,
      reduceMotion,
      rafActive: rafId !== null,
      sprites: SPRITES,
    }),
  };
})();
