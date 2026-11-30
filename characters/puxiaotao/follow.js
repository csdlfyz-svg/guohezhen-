/* P54 · 网页版（我的房间页面内）：跟着光标走的 JOGEE（单文件独立挂载） */
(() => {
  const STORAGE_KEY = 'jogee_follow_hidden_v1';
  const ASSET_BASE = './assets';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const LINES = {
    zh: [
      '哎呀！被你点到小葡萄啦～今天也要认真努力！',
      '我正在巡逻葡萄园呢，背包里有剪刀和小水壶！',
      '累了就喝口葡萄汁干杯吧～',
      '虽然外表甜甜的，但巡逻我可是超认真的！',
      '发现一颗成熟的小分心？快回来跟我一起加油！'
    ],
    ko: [
      '앗! 포도송이를 콕 눌렀네~ 오늘도 포도처럼 힘내자!',
      '지금 포도밭 순찰 중이야! 가방엔 가위랑 물뿌리개가 있어.',
      '잠깐 쉬면서 달콤한 포도 주스 한 잔 어때?',
      '겉은 달콤해도 순찰할 땐 누구보다 진지하다구!',
      '열심히 하는 네 모습이 제일 반짝거려!'
    ]
  };

  let hidden = false;
  try {
    hidden = localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    hidden = false;
  }

  // State machine: 'idle' | 'walk' | 'sleep' | 'surprised' | 'drag'
  let state = 'idle';
  let x = Math.min(window.innerWidth - 110, Math.max(40, window.innerWidth * 0.78));
  let y = Math.min(window.innerHeight - 110, Math.max(120, window.innerHeight * 0.72));
  let targetX = x;
  let targetY = y;
  let facingLeft = false;
  let lastMoveTime = performance.now();
  let arrivedTime = performance.now();
  let lookDone = false;
  let surprisedUntil = 0;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let didDragMove = false;
  let rafId = null;
  let lastTime = performance.now();
  let bobPhase = 0;

  // Build lightweight DOM container
  const style = document.createElement('style');
  style.textContent = `
    .jogee-follower-root {
      position: fixed;
      left: 0;
      top: 0;
      z-index: 900;
      pointer-events: none;
      user-select: none;
      touch-action: none;
    }
    .jogee-follower-sprite {
      position: fixed;
      width: 84px;
      height: 84px;
      margin-left: -42px;
      margin-top: -42px;
      pointer-events: auto;
      cursor: grab;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.2s ease;
    }
    .jogee-follower-sprite:active {
      cursor: grabbing;
    }
    .jogee-follower-sprite img {
      width: 78px;
      height: 78px;
      object-fit: contain;
      filter: var(--pxt-shadow-follow);
      pointer-events: none;
    }
    .jogee-follower-bubble {
      position: fixed;
      max-width: 210px;
      padding: 8px 12px;
      border-radius: 14px;
      background: var(--pxt-card);
      border: 1.5px solid var(--pxt-border-purple);
      color: var(--pxt-main-dark);
      font-size: 12px;
      font-weight: 700;
      line-height: 1.4;
      box-shadow: var(--pxt-shadow-bubble);
      pointer-events: none;
      opacity: 0;
      transform: translate(-50%, -100%);
      transition: opacity 0.2s ease;
    }
    .jogee-follower-bubble.visible {
      opacity: 1;
    }
    .jogee-follower-zzz {
      position: absolute;
      top: -8px;
      right: 2px;
      font-size: 13px;
      font-weight: 800;
      color: var(--pxt-main);
      opacity: 0;
      pointer-events: none;
    }
    .jogee-follower-zzz.visible {
      opacity: 1;
    }
    .jogee-follow-toggle {
      position: fixed;
      right: 12px;
      bottom: 12px;
      z-index: 901;
      min-height: 44px;
      padding: 0 12px;
      border-radius: 999px;
      background: var(--pxt-surface-toggle);
      border: 1px solid var(--pxt-border);
      box-shadow: var(--pxt-shadow-toggle);
      color: var(--pxt-main-dark);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.className = 'jogee-follower-root';

  const sprite = document.createElement('div');
  sprite.className = 'jogee-follower-sprite';
  sprite.setAttribute('role', 'button');
  sprite.setAttribute('aria-label', 'JOGEE');

  const img = document.createElement('img');
  img.src = `${ASSET_BASE}/jogee-hero.png`;
  img.alt = 'JOGEE';

  const zzz = document.createElement('span');
  zzz.className = 'jogee-follower-zzz';
  zzz.textContent = 'Zzz';

  const bubble = document.createElement('div');
  bubble.className = 'jogee-follower-bubble';

  const toggleBtn = document.createElement('button');
  toggleBtn.type = 'button';
  toggleBtn.className = 'jogee-follow-toggle';

  sprite.appendChild(img);
  sprite.appendChild(zzz);
  root.appendChild(sprite);
  root.appendChild(bubble);
  document.body.appendChild(root);
  document.body.appendChild(toggleBtn);

  function currentLang() {
    if (window.JogeeCommon && typeof window.JogeeCommon.getLang === 'function') {
      return window.JogeeCommon.getLang();
    }
    try {
      return sessionStorage.getItem('guohe_lang_v1') === 'ko' || localStorage.getItem('jogee_lang_v1') === 'ko' ? 'ko' : 'zh';
    } catch {
      return 'zh';
    }
  }

  function updateToggleLabel() {
    const lang = currentLang();
    if (hidden) {
      toggleBtn.textContent = lang === 'ko' ? '🍇 조지 보이기' : '🍇 显示 JOGEE';
    } else {
      toggleBtn.textContent = lang === 'ko' ? '🙈 조지 숨기기' : '🙈 隐藏桌宠';
    }
    sprite.style.display = hidden ? 'none' : 'flex';
    if (hidden) bubble.classList.remove('visible');
  }

  function showBubble(text, ms = 3200) {
    bubble.textContent = text;
    bubble.classList.add('visible');
    clearTimeout(showBubble._t);
    showBubble._t = setTimeout(() => bubble.classList.remove('visible'), ms);
  }

  function setImgForState(s) {
    const map = {
      idle: `${ASSET_BASE}/jogee-hero.png`,
      walk: `${ASSET_BASE}/poses/walk.png`,
      sleep: `${ASSET_BASE}/expressions/normal.png`,
      surprised: `${ASSET_BASE}/expressions/surprised.png`,
      drag: `${ASSET_BASE}/poses/think.png`
    };
    const nextSrc = map[s] || map.idle;
    if (!img.src.endsWith(nextSrc.replace('./', ''))) {
      img.src = nextSrc;
    }
    zzz.classList.toggle('visible', s === 'sleep');
  }

  function renderPosition(bobY = 0) {
    const clampedX = Math.max(42, Math.min(window.innerWidth - 42, x));
    const clampedY = Math.max(54, Math.min(window.innerHeight - 54, y));
    x = clampedX;
    y = clampedY;
    sprite.style.left = `${x}px`;
    sprite.style.top = `${y + bobY}px`;
    img.style.transform = `scaleX(${facingLeft ? -1 : 1})`;

    const bx = Math.max(115, Math.min(window.innerWidth - 115, x));
    const by = Math.max(70, y - 50);
    bubble.style.left = `${bx}px`;
    bubble.style.top = `${by}px`;
  }

  function triggerSurprisedLine() {
    state = 'surprised';
    surprisedUntil = performance.now() + 1800;
    setImgForState('surprised');
    const lang = currentLang();
    const list = LINES[lang] || LINES.zh;
    const line = list[Math.floor(Math.random() * list.length)];
    showBubble(line, 3200);
  }

  // Pointer & cursor listeners
  window.addEventListener('mousemove', (e) => {
    if (hidden || dragging) return;
    targetX = e.clientX;
    targetY = e.clientY;
    lastMoveTime = performance.now();
    if (state === 'sleep') {
      state = 'idle';
      setImgForState('idle');
    }
  });

  window.addEventListener('touchstart', (e) => {
    if (hidden || dragging) return;
    if (e.target === sprite || e.target === toggleBtn) return;
    const t = e.touches[0];
    if (t) {
      targetX = t.clientX;
      targetY = t.clientY;
      lastMoveTime = performance.now();
      if (state === 'sleep') {
        state = 'idle';
        setImgForState('idle');
      }
    }
  }, { passive: true });

  sprite.addEventListener('pointerdown', (e) => {
    if (hidden) return;
    dragging = true;
    didDragMove = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    state = 'drag';
    setImgForState('drag');
    sprite.setPointerCapture(e.pointerId);
  });

  sprite.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const moved = Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY);
    if (moved > 6) didDragMove = true;
    if (!REDUCED_MOTION) {
      x = e.clientX;
      y = e.clientY;
      targetX = x;
      targetY = y;
      renderPosition(0);
    }
  });

  sprite.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    lastMoveTime = performance.now();
    try { sprite.releasePointerCapture(e.pointerId); } catch {}
    if (!didDragMove) {
      triggerSurprisedLine();
    } else {
      state = 'idle';
      arrivedTime = performance.now();
      lookDone = false;
      setImgForState('idle');
    }
  });

  toggleBtn.addEventListener('click', () => {
    hidden = !hidden;
    try { localStorage.setItem(STORAGE_KEY, hidden ? '1' : '0'); } catch {}
    updateToggleLabel();
    if (!hidden && !rafId && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  });

  // Update toggle label if language button changes elsewhere
  window.addEventListener('jogee-lang-changed', updateToggleLabel);

  function tick(now) {
    rafId = null;
    if (hidden || document.hidden) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!dragging) {
      if (state === 'surprised' && now < surprisedUntil) {
        renderPosition(0);
      } else {
        if (state === 'surprised') {
          state = 'idle';
          arrivedTime = now;
          lookDone = false;
        }
        if (REDUCED_MOTION) {
          // Reduced motion: stay in place, only switch idle/sleep expressions
          if (now - lastMoveTime > 20000) {
            state = 'sleep';
          } else {
            state = 'idle';
          }
          setImgForState(state);
          renderPosition(0);
        } else {
          const dx = targetX - x;
          const dy = targetY - y;
          const dist = Math.hypot(dx, dy);

          if (dist > 60) {
            state = 'walk';
            setImgForState('walk');
            const speed = Math.min(220, Math.max(90, dist * 1.9));
            const step = Math.min(dist - 60, speed * dt);
            const ux = dx / dist;
            const uy = dy / dist;
            x += ux * step;
            y += uy * step;
            if (Math.abs(dx) > 4) {
              facingLeft = dx < 0;
            }
            bobPhase += dt * 12;
            arrivedTime = now;
            lookDone = false;
            renderPosition(Math.sin(bobPhase) * 3);
          } else {
            if (now - lastMoveTime > 20000) {
              state = 'sleep';
              setImgForState('sleep');
            } else {
              state = 'idle';
              setImgForState('idle');
              // Look around 2 times after standing 3s
              const idleElapsed = now - arrivedTime;
              if (!lookDone && idleElapsed > 3000) {
                if (idleElapsed < 3600) facingLeft = true;
                else if (idleElapsed < 4200) facingLeft = false;
                else if (idleElapsed < 4800) facingLeft = true;
                else if (idleElapsed < 5400) facingLeft = false;
                else lookDone = true;
              }
            }
            renderPosition(0);
          }
        }
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (!hidden && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  });

  updateToggleLabel();
  setImgForState(state);
  renderPosition(0);
  if (!hidden && !document.hidden) {
    rafId = requestAnimationFrame(tick);
  }
})();
