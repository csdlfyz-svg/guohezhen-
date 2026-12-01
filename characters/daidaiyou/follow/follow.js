/*
 * 网页版跟着光标走的「呆呆柚」小宠（单文件接入）
 * 状态机：
 *   WALK（跟随：平滑移向距光标 60px 处，向左走时水平翻转，轻盈摇摆）
 *   -> IDLE（到达停下）
 *   -> LOOK（停下 3 秒后左右张望翻转 2 次）
 *   -> SLEEP（光标 20 秒不动，进入午睡发呆 + Zzz）
 *   CLICK -> SURPRISED（点击惊讶 + 呆呆柚中/韩双语台词气泡）
 *   DRAG  -> 拖动抓起任意移动，放开后继续慢悠悠跟随
 *   移动端：紧凑贴边停靠不遮挡主按钮，走到最后一次触摸位置
 *   条件：requestAnimationFrame、离开页面停止、支持 prefers-reduced-motion、角落隐藏开关持久化
 */
(function () {
  'use strict';

  const STORAGE_HIDDEN_KEY = 'daidaiyou_pet_hidden_v1';
  const DESKTOP_SIZE = 78;
  const MOBILE_SIZE = 58;
  const STOP_DIST = 60;
  const SLEEP_MS = 20000;
  const LOOK_DELAY_MS = 3000;

  function getPetSize() {
    return window.innerWidth <= 640 ? MOBILE_SIZE : DESKTOP_SIZE;
  }

  // 根据脚本路径自动解析资源目录
  const currentScript = document.currentScript;
  const baseRoot = currentScript
    ? currentScript.src.replace(/follow\/follow\.js(\?.*)?$/, '')
    : './';

  const IMG = {
    idle: baseRoot + 'assets/expressions/idle.png',
    walk: baseRoot + 'assets/expressions/happy.png',
    sleep: baseRoot + 'assets/expressions/sleep.png',
    surprised: baseRoot + 'assets/expressions/surprised.png'
  };

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  let hidden = false;
  try {
    hidden = localStorage.getItem(STORAGE_HIDDEN_KEY) === '1';
  } catch (_) {}

  // 注入独立轻样式，不污染主页面
  const style = document.createElement('style');
  style.textContent = `
    .ddy-pet-root {
      position: fixed;
      left: 0;
      top: 0;
      width: ${DESKTOP_SIZE}px;
      height: ${DESKTOP_SIZE}px;
      z-index: 90;
      pointer-events: auto;
      user-select: none;
      touch-action: none;
      cursor: grab;
      will-change: transform;
    }
    .ddy-pet-root.dragging { cursor: grabbing; }
    .ddy-pet-root.is-hidden { display: none !important; }
    .ddy-pet-root::after {
      content: '';
      position: absolute;
      left: 50%;
      bottom: 2px;
      width: 46px;
      height: 9px;
      transform: translateX(-50%);
      border-radius: 50%;
      background: var(--border-cream-soft);
      filter: blur(2px);
      pointer-events: none;
      z-index: -1;
    }
    .ddy-pet-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 5px 8px var(--border-cream-soft));
      transition: transform 0.14s ease;
      pointer-events: none;
    }
    .ddy-pet-bubble {
      position: absolute;
      bottom: ${DESKTOP_SIZE + 6}px;
      left: 50%;
      transform: translateX(-50%) translateY(6px);
      background: var(--surface);
      color: var(--text);
      border: 2px solid var(--main);
      border-radius: 14px;
      padding: 7px 11px;
      font-size: 12px;
      font-weight: 700;
      line-height: 1.4;
      width: max-content;
      max-width: 210px;
      box-shadow: var(--shadow-md);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.22s ease, transform 0.22s ease;
    }
    .ddy-pet-bubble.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .ddy-pet-zzz {
      position: absolute;
      top: -10px;
      right: -2px;
      font-size: 14px;
      font-weight: 800;
      color: var(--sub-deep);
      opacity: 0;
      pointer-events: none;
      animation: ddyZzzFloat 2s ease-in-out infinite;
    }
    .ddy-pet-root.sleeping .ddy-pet-zzz { opacity: 1; }
    @keyframes ddyZzzFloat {
      0% { transform: translate(0, 4px) scale(0.85); opacity: 0.2; }
      50% { transform: translate(4px, -6px) scale(1.05); opacity: 1; }
      100% { transform: translate(8px, -14px) scale(0.95); opacity: 0; }
    }
    .ddy-pet-toggle {
      position: fixed;
      right: 14px;
      bottom: 14px;
      z-index: 95;
      min-height: 38px;
      padding: 6px 13px;
      border-radius: 999px;
      border: 1.5px solid var(--border);
      background: var(--surface-warm);
      color: var(--text);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: var(--shadow-sm);
      backdrop-filter: blur(8px);
    }
    .ddy-pet-toggle:hover {
      background: var(--main-soft);
      border-color: var(--main-deep);
    }
    @media (max-width: 640px) {
      .ddy-pet-root {
        width: ${MOBILE_SIZE}px;
        height: ${MOBILE_SIZE}px;
      }
      .ddy-pet-root::after {
        width: 34px;
        height: 7px;
      }
      .ddy-pet-bubble {
        bottom: ${MOBILE_SIZE + 6}px;
        max-width: 170px;
        font-size: 11.5px;
      }
      .ddy-pet-toggle {
        right: 10px;
        bottom: 10px;
        min-height: 34px;
        padding: 5px 11px;
        font-size: 11.5px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .ddy-pet-zzz { animation: none; }
    }
  `;
  document.head.appendChild(style);

  // 创建 DOM
  const root = document.createElement('div');
  root.className = 'ddy-pet-root' + (hidden ? ' is-hidden' : '');
  root.setAttribute('aria-label', '呆呆柚互动小宠');

  const img = document.createElement('img');
  img.className = 'ddy-pet-img';
  img.src = IMG.idle;
  img.alt = '呆呆柚';

  const bubble = document.createElement('div');
  bubble.className = 'ddy-pet-bubble';

  const zzz = document.createElement('span');
  zzz.className = 'ddy-pet-zzz';
  zzz.textContent = 'Zzz';

  root.appendChild(bubble);
  root.appendChild(zzz);
  root.appendChild(img);
  document.body.appendChild(root);

  // 角落 [隐藏/显示] 按钮
  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'ddy-pet-toggle';
  document.body.appendChild(toggleBtn);

  function t(key, fallback) {
    if (window.DAIDAIYOU_I18N) return window.DAIDAIYOU_I18N.t(key);
    return fallback;
  }

  function updateToggleLabel() {
    toggleBtn.textContent = hidden
      ? '🍋 ' + t('petShow', '叫出呆呆柚')
      : t('petHide', '隐藏');
  }
  updateToggleLabel();

  toggleBtn.addEventListener('click', () => {
    hidden = !hidden;
    root.classList.toggle('is-hidden', hidden);
    try {
      localStorage.setItem(STORAGE_HIDDEN_KEY, hidden ? '1' : '0');
    } catch (_) {}
    updateToggleLabel();
    if (!hidden) {
      lastInputTime = performance.now();
      ensureLoop();
    }
  });

  // 状态机变量（移动端默认贴右下角按钮上方停靠，避免遮挡首屏按钮）
  const initSize = getPetSize();
  const isInitMobile = window.innerWidth <= 640;
  let posX = Math.max(12, window.innerWidth - initSize - (isInitMobile ? 12 : 52));
  let posY = Math.max(90, window.innerHeight - initSize - (isInitMobile ? 54 : 72));
  let targetX = posX;
  let targetY = posY;
  let facingLeft = false;
  let state = 'idle'; // walk | idle | sleep | surprised
  let arrivedAt = performance.now();
  let lastInputTime = performance.now();
  let lookStep = 0;
  let lookTimer = 0;
  let surprisedUntil = 0;
  let bubbleTimer = null;
  let walkPhase = 0;
  let rafId = null;

  // 拖动变量
  let dragging = false;
  let dragMoved = false;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let dragStartX = 0;
  let dragStartY = 0;

  function showBubble(msg, duration) {
    bubble.textContent = msg;
    bubble.classList.add('show');
    if (bubbleTimer) clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => {
      bubble.classList.remove('show');
    }, duration || 2800);
  }

  function setPetState(next) {
    if (state === next) return;
    state = next;
    root.classList.toggle('sleeping', next === 'sleep');
    if (next === 'walk') img.src = IMG.walk;
    else if (next === 'sleep') img.src = IMG.sleep;
    else if (next === 'surprised') img.src = IMG.surprised;
    else img.src = IMG.idle;
  }

  function applyTransform(bobY, tiltDeg) {
    const size = getPetSize();
    const bottomReserve = window.innerWidth <= 640 ? 48 : 56;
    const cx = Math.max(8, Math.min(window.innerWidth - size - 8, posX));
    const cy = Math.max(64, Math.min(window.innerHeight - size - bottomReserve, posY));
    posX = cx;
    posY = cy;
    root.style.transform = `translate3d(${Math.round(cx)}px, ${Math.round(cy)}px, 0)`;
    const sx = facingLeft ? -1 : 1;
    const by = bobY || 0;
    const deg = tiltDeg || 0;
    img.style.transform = `scaleX(${sx}) translateY(${by.toFixed(1)}px) rotate(${deg.toFixed(1)}deg)`;
  }

  function wakeUp() {
    lastInputTime = performance.now();
    if (state === 'sleep') {
      setPetState('idle');
      arrivedAt = lastInputTime;
      lookStep = 0;
    }
  }

  // 鼠标跟随 & 手机触摸跟随
  window.addEventListener('mousemove', (e) => {
    if (dragging) return;
    const size = getPetSize();
    targetX = e.clientX - size / 2;
    targetY = e.clientY - size / 2;
    wakeUp();
  }, { passive: true });

  window.addEventListener('touchstart', (e) => {
    if (dragging || !e.touches || !e.touches[0]) return;
    if (e.target === root || root.contains(e.target) || e.target === toggleBtn) return;
    const size = getPetSize();
    targetX = e.touches[0].clientX - size / 2;
    targetY = e.touches[0].clientY - size / 2;
    wakeUp();
  }, { passive: true });

  // 点击惊讶说话 + 拖动抓起
  function onPointerDown(e) {
    dragging = true;
    dragMoved = false;
    root.classList.add('dragging');
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragOffsetX = e.clientX - posX;
    dragOffsetY = e.clientY - posY;
    if (root.setPointerCapture) {
      try { root.setPointerCapture(e.pointerId); } catch (_) {}
    }
    wakeUp();
  }

  function onPointerMove(e) {
    if (!dragging) return;
    const moved = Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY);
    if (moved > 6) dragMoved = true;
    if (dragMoved && !reducedMotionQuery.matches) {
      posX = e.clientX - dragOffsetX;
      posY = e.clientY - dragOffsetY;
      targetX = posX;
      targetY = posY;
      setPetState('surprised');
      applyTransform(-6, 6);
    }
  }

  function onPointerUp() {
    if (!dragging) return;
    dragging = false;
    root.classList.remove('dragging');
    const now = performance.now();
    if (!dragMoved) {
      // 点击触发 surprised + 呆呆柚口吻台词（中/韩）
      setPetState('surprised');
      surprisedUntil = now + 1800;
      const lines = t('petClickLines', ['呀！慢半拍的呆呆柚来咯~']);
      const pick = Array.isArray(lines)
        ? lines[Math.floor(Math.random() * lines.length)]
        : String(lines);
      showBubble(pick, 2600);
      applyTransform(-6, 0);
    } else {
      setPetState('idle');
      arrivedAt = now;
      lookStep = 0;
    }
  }

  root.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  let prevTs = performance.now();

  function tick(now) {
    rafId = null;
    if (document.hidden || hidden) return;

    const dt = Math.max(0, Math.min(0.05, (now - prevTs) / 1000));
    prevTs = now;

    // 开启“减少动态效果”时不走动，只在角落原地换表情
    if (reducedMotionQuery.matches) {
      const size = getPetSize();
      posX = window.innerWidth - size - 14;
      posY = window.innerHeight - size - 54;
      if (now < surprisedUntil) {
        setPetState('surprised');
      } else if (now - lastInputTime > SLEEP_MS) {
        setPetState('sleep');
      } else {
        setPetState('idle');
      }
      applyTransform(0, 0);
      rafId = requestAnimationFrame(tick);
      return;
    }

    if (!dragging) {
      if (now < surprisedUntil) {
        setPetState('surprised');
        applyTransform(-4, 0);
      } else if (now - lastInputTime > SLEEP_MS) {
        if (state !== 'sleep') {
          setPetState('sleep');
          showBubble(t('petSleepLine', 'Zzz… 安静角落真舒服…'), 2400);
        }
        applyTransform(Math.sin(now / 700) * 1.5, 0);
      } else {
        const dx = targetX - posX;
        const dy = targetY - posY;
        const dist = Math.hypot(dx, dy);

        if (dist > STOP_DIST) {
          // 慢半拍的柔和跟随速度
          const speed = Math.min(220, Math.max(70, dist * 1.6));
          posX += (dx / dist) * speed * dt;
          posY += (dy / dist) * speed * dt;
          facingLeft = dx < -2;
          setPetState('walk');
          lookStep = 0;
          walkPhase += dt * 9.5;
          applyTransform(-Math.abs(Math.sin(walkPhase)) * 5, Math.sin(walkPhase) * 4);
        } else {
          if (state === 'walk' || state === 'surprised') {
            setPetState('idle');
            arrivedAt = now;
            lookStep = 0;
          }
          // 到达停下 3 秒后左右张望（翻转 2 次）
          const idleElapsed = now - arrivedAt;
          if (idleElapsed > LOOK_DELAY_MS && lookStep < 4) {
            if (now - lookTimer > 420) {
              facingLeft = !facingLeft;
              lookTimer = now;
              lookStep += 1;
            }
          }
          applyTransform(Math.sin(now / 650) * 1.2, 0);
        }
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  function ensureLoop() {
    if (!rafId && !document.hidden && !hidden) {
      prevTs = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else {
      ensureLoop();
    }
  });

  window.addEventListener('resize', () => applyTransform(0, 0));
  window.addEventListener('daidaiyou:langchange', () => updateToggleLabel());

  applyTransform(0, 0);
  ensureLoop();
})();
