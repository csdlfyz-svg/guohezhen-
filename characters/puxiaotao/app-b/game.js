/* 实操 2 · 游戏型小应用：P38 接掉落物 5 步实现（JOGEE 接葡萄大作战）
 * Step 1: 底部站着角色，左右键 + 触摸拖动移动
 * Step 2: 顶部随机掉落道具，delta time 保证不同设备速度一致
 * Step 3: 掉落角色弱点（葡萄虫 -1 命，共 3 命），每 30 秒速度提升 15%
 * Step 4: 开始画面、结束画面（按分数 3 档台词）、保存最高纪录
 * Step 5: 首次触摸后激活 Web Audio 音效、静音按钮、离开页面自动暂停
 */
(() => {
  const STORAGE_KEY = 'jogee_app_b_v1';

  const TEXT = {
    gameTitle: { zh: '接葡萄大作战', ko: '조지 포도 받기' },
    tabRoom: { zh: '🏡 我的房间', ko: '🏡 내 방' },
    tabAppA: { zh: '🍇 打卡', ko: '🍇 체크' },
    tabAppB: { zh: '🎮 游戏', ko: '🎮 게임' },
    tabPwa: { zh: '📱 PWA', ko: '📱 PWA' },
    hudScoreLabel: { zh: '当前分数', ko: '현재 점수' },
    hudLivesLabel: { zh: '剩余生命', ko: '남은 하트' },
    hudBestLabel: { zh: '最高纪录', ko: '최고 기록' },
    speedUp: { zh: '⚡ 速度提升 15%!', ko: '⚡ 낙하 속도 15% UP!' },
    startHeading: { zh: 'JOGEE 接葡萄大作战', ko: '조지의 포도 받기 대작전' },
    startDesc: {
      zh: '背着小背包接住成熟紫葡萄！每 30 秒速度提升 15%，小心别碰到葡萄虫哦！',
      ko: '작은 배낭을 메고 잘 익은 포도를 받아요! 30초마다 속도가 15% 빨라지고, 벌레는 피해야 해요!'
    },
    itemGrape: { zh: '成熟葡萄', ko: '잘 익은 포도' },
    itemJuice: { zh: '葡萄汁加速', ko: '포도 주스 부스트' },
    itemBug: { zh: '躲开小虫', ko: '벌레 조심' },
    startBtn: { zh: '🎮 开始巡逻接葡萄', ko: '🎮 포도 받기 시작' },
    pauseTitle: { zh: '休息一下，已自动暂停', ko: '잠깐 쉬는 중 (자동 일시정지)' },
    resumeBtn: { zh: '▶ 继续接葡萄', ko: '▶ 이어서 하기' },
    overTitle: { zh: '本局结束啦！', ko: '한 판 끝!' },
    retryBtn: { zh: '🔄 再来一局', ko: '🔄 다시 한 판' },
    controlsHint: {
      zh: '操作：电脑按左右方向键（← / →），手机直接手指左右拖动 JOGEE',
      ko: '조작: 키보드 좌우 방향키(← / →) 또는 화면을 좌우로 드래그하세요'
    },
    footerNote: {
      zh: '最高纪录仅保存在本地设备 · 切出页面时自动暂停',
      ko: '최고 기록은 이 기기에만 저장돼요 · 화면을 나가면 자동 일시정지'
    }
  };

  // Step 4: 按分数 3 档台词
  const TIER_QUOTES = {
    low: {
      expr: '../assets/expressions/normal.png',
      zh: '刚开始巡逻已经很棒啦！多练两局一定能装满小背包！',
      ko: '첫 순찰 치고 정말 잘했어! 조금만 더 연습하면 배낭이 가득 찰 거야!'
    },
    mid: {
      expr: '../assets/expressions/happy.png',
      zh: '哇，摘了好多甜葡萄！今天也像葡萄一样甜甜地努力了！',
      ko: '와, 달콤한 포도를 정말 많이 모았네! 오늘도 포도처럼 열심히 했어!'
    },
    high: {
      expr: '../assets/expressions/proud.png',
      zh: '葡萄园冠军！！这么厉害，必须干杯一大杯紫葡萄汁！',
      ko: '포도밭 챔피언!! 이 정도면 시원한 포도 주스로 건배해야지!'
    }
  };

  function loadStore() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        bestScore: Number(parsed.bestScore) || 0,
        muted: Boolean(parsed.muted)
      };
    } catch {
      return { bestScore: 0, muted: false };
    }
  }

  let store = loadStore();
  let lang = JogeeCommon.getLang();

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {}
  }

  // Step 5: Web Audio API SFX (initialized ONLY after first user interaction)
  let audioCtx = null;
  function unlockAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq, duration = 0.09, type = 'sine', slideTo = null) {
    if (store.muted || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  // Load JOGEE sprite
  const jogeeImg = new Image();
  jogeeImg.src = '../assets/jogee-hero.png';
  const jogeeHurtImg = new Image();
  jogeeHurtImg.src = '../assets/expressions/surprised.png';

  // Game State
  let gameState = 'start'; // 'start' | 'playing' | 'paused' | 'over'
  let score = 0;
  let lives = 3;
  let elapsedSeconds = 0;
  let speedTier = 0;
  let boostTimer = 0;
  let hurtTimer = 0;
  let spawnTimer = 0;
  let items = [];
  let floats = [];
  let keys = { left: false, right: false };
  let dragging = false;
  let rafId = null;
  let lastFrameTime = 0;

  const player = {
    x: W / 2,
    y: H - 54,
    w: 66,
    h: 72,
    speed: 270
  };

  function updateHUD() {
    document.getElementById('hudScore').textContent = String(score);
    document.getElementById('hudLives').textContent = '❤️'.repeat(Math.max(0, lives)) + '🤍'.repeat(Math.max(0, 3 - lives));
    document.getElementById('hudBest').textContent = String(store.bestScore);
    document.getElementById('muteBtn').textContent = store.muted ? '🔇' : '🔊';
  }

  function renderLang() {
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'zh-CN';
    document.getElementById('langToggle').textContent = lang === 'ko' ? '中文' : '한국어';
    document.querySelectorAll('[data-t]').forEach((el) => {
      const k = el.getAttribute('data-t');
      if (TEXT[k] && TEXT[k][lang]) {
        el.textContent = TEXT[k][lang];
      }
    });
    if (gameState === 'over') {
      updateGameOverText();
    }
    updateHUD();
  }

  function updateGameOverText() {
    const tier = score >= 25 ? TIER_QUOTES.high : score >= 10 ? TIER_QUOTES.mid : TIER_QUOTES.low;
    document.getElementById('overImg').src = tier.expr;
    document.getElementById('overScoreText').textContent = lang === 'ko'
      ? `이번 점수: ${score}점  |  최고 기록: ${store.bestScore}점`
      : `本局得分：${score} 分  |  最高纪录：${store.bestScore} 分`;
    document.getElementById('overQuote').textContent = tier[lang];
  }

  function resetGame() {
    score = 0;
    lives = 3;
    elapsedSeconds = 0;
    speedTier = 0;
    boostTimer = 0;
    hurtTimer = 0;
    spawnTimer = 0.4;
    items = [];
    floats = [];
    player.x = W / 2;
    updateHUD();
  }

  function startGame() {
    unlockAudio();
    resetGame();
    gameState = 'playing';
    document.getElementById('startOverlay').classList.add('hidden');
    document.getElementById('overOverlay').classList.add('hidden');
    document.getElementById('pauseOverlay').classList.add('hidden');
    document.getElementById('pauseBtn').style.display = 'inline-flex';
    lastFrameTime = performance.now();
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  function pauseGame() {
    if (gameState !== 'playing') return;
    gameState = 'paused';
    document.getElementById('pauseOverlay').classList.remove('hidden');
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function resumeGame() {
    if (gameState !== 'paused') return;
    unlockAudio();
    gameState = 'playing';
    document.getElementById('pauseOverlay').classList.add('hidden');
    lastFrameTime = performance.now();
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  function endGame() {
    gameState = 'over';
    document.getElementById('pauseBtn').style.display = 'none';
    if (score > store.bestScore) {
      store.bestScore = score;
      saveStore();
    }
    updateHUD();
    updateGameOverText();
    document.getElementById('overOverlay').classList.remove('hidden');
    playTone(330, 0.22, 'triangle', 190);
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function spawnItem() {
    const r = Math.random();
    let kind = 'grape';
    if (r > 0.88) kind = 'juice';
    else if (r > 0.68) kind = 'bug';

    const speedMultiplier = Math.pow(1.15, speedTier);
    const baseSpeed = kind === 'juice' ? 170 : kind === 'bug' ? 155 : 138;
    items.push({
      kind,
      x: 28 + Math.random() * (W - 56),
      y: -26,
      radius: 18,
      vy: (baseSpeed + Math.random() * 45) * speedMultiplier
    });
  }

  function addFloatText(x, y, text, color) {
    floats.push({ x, y, text, color, life: 0.7 });
  }

  function showSpeedBanner() {
    const badge = document.getElementById('speedBadge');
    badge.classList.add('show');
    clearTimeout(showSpeedBanner._t);
    showSpeedBanner._t = setTimeout(() => badge.classList.remove('show'), 1600);
  }

  function update(dt) {
    elapsedSeconds += dt;
    const newTier = Math.floor(elapsedSeconds / 30);
    if (newTier > speedTier) {
      speedTier = newTier;
      showSpeedBanner();
    }

    if (boostTimer > 0) boostTimer = Math.max(0, boostTimer - dt);
    if (hurtTimer > 0) hurtTimer = Math.max(0, hurtTimer - dt);

    // Step 1: Left / Right keyboard movement
    const moveSpeed = player.speed * (boostTimer > 0 ? 1.3 : 1);
    if (keys.left) player.x -= moveSpeed * dt;
    if (keys.right) player.x += moveSpeed * dt;
    player.x = Math.max(player.w / 2 + 6, Math.min(W - player.w / 2 - 6, player.x));

    // Step 2 & 3: Spawn & delta-time falling
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnItem();
      const interval = Math.max(0.38, 0.92 - speedTier * 0.08);
      spawnTimer = interval * (0.75 + Math.random() * 0.5);
    }

    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.y += it.vy * dt;

      // Magnet gentle pull when juice boost active
      if (boostTimer > 0 && it.kind !== 'bug') {
        const dx = player.x - it.x;
        if (Math.abs(dx) < 110 && Math.abs(player.y - it.y) < 140) {
          it.x += dx * 3.5 * dt;
        }
      }

      // Collision check
      const hitX = Math.abs(it.x - player.x) < (player.w * 0.42 + it.radius);
      const hitY = Math.abs(it.y - player.y) < (player.h * 0.40 + it.radius);
      if (hitX && hitY) {
        if (it.kind === 'grape') {
          score += 1;
          playTone(580, 0.08, 'sine', 780);
          addFloatText(it.x, it.y, '+1 🍇', '#6B469C');
        } else if (it.kind === 'juice') {
          score += 3;
          boostTimer = 5;
          playTone(660, 0.14, 'triangle', 1040);
          addFloatText(it.x, it.y, '+3 ⚡', '#D97724');
        } else {
          lives -= 1;
          hurtTimer = 0.55;
          playTone(220, 0.14, 'sawtooth', 140);
          addFloatText(it.x, it.y, '-1 ❤️', '#B93848');
        }
        items.splice(i, 1);
        updateHUD();
        if (lives <= 0) {
          endGame();
          return;
        }
        continue;
      }

      if (it.y > H + 30) {
        items.splice(i, 1);
      }
    }

    for (let i = floats.length - 1; i >= 0; i--) {
      floats[i].y -= 38 * dt;
      floats[i].life -= dt;
      if (floats[i].life <= 0) floats.splice(i, 1);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Subtle ground grass bar
    ctx.fillStyle = '#CFDAB3';
    ctx.fillRect(0, H - 22, W, 22);

    // Power-up aura when juice active
    if (boostTimer > 0) {
      ctx.save();
      ctx.fillStyle = 'rgba(217, 119, 36, 0.18)';
      ctx.beginPath();
      ctx.arc(player.x, player.y, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw JOGEE
    const scaleBoost = boostTimer > 0 ? 1.12 : 1;
    const drawW = player.w * scaleBoost;
    const drawH = player.h * scaleBoost;
    const sprite = hurtTimer > 0 && jogeeHurtImg.complete ? jogeeHurtImg : jogeeImg;
    if (sprite.complete) {
      ctx.drawImage(sprite, player.x - drawW / 2, player.y - drawH / 2, drawW, drawH);
    } else {
      ctx.fillStyle = '#6B469C';
      ctx.beginPath();
      ctx.arc(player.x, player.y, 26, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw falling items
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '30px sans-serif';
    for (const it of items) {
      const emoji = it.kind === 'grape' ? '🍇' : it.kind === 'juice' ? '🧃' : '🐛';
      ctx.fillText(emoji, it.x, it.y);
    }

    // Floating feedback text
    ctx.font = 'bold 16px "Noto Sans SC", "Noto Sans KR", sans-serif';
    for (const f of floats) {
      ctx.globalAlpha = Math.max(0, f.life / 0.7);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    rafId = null;
    if (gameState !== 'playing') return;
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    update(dt);
    draw();
    if (gameState === 'playing') {
      rafId = requestAnimationFrame(loop);
    }
  }

  // Keyboard controls
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
  });

  // Touch & pointer drag controls inside canvas
  function moveToClientX(clientX) {
    const rect = canvas.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    player.x = Math.max(player.w / 2 + 6, Math.min(W - player.w / 2 - 6, ratio * W));
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (gameState !== 'playing') return;
    unlockAudio();
    dragging = true;
    moveToClientX(e.clientX);
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging || gameState !== 'playing') return;
    moveToClientX(e.clientX);
  });
  canvas.addEventListener('pointerup', (e) => {
    dragging = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
  });

  // Buttons
  document.getElementById('startBtn').addEventListener('click', startGame);
  document.getElementById('retryBtn').addEventListener('click', startGame);
  document.getElementById('resumeBtn').addEventListener('click', resumeGame);
  document.getElementById('pauseBtn').addEventListener('click', () => {
    if (gameState === 'playing') pauseGame();
    else if (gameState === 'paused') resumeGame();
  });

  document.getElementById('muteBtn').addEventListener('click', () => {
    unlockAudio();
    store.muted = !store.muted;
    saveStore();
    updateHUD();
  });

  document.getElementById('langToggle').addEventListener('click', () => {
    lang = JogeeCommon.setLang(lang === 'zh' ? 'ko' : 'zh');
    renderLang();
  });

  // Step 5: Auto-pause when leaving page
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && gameState === 'playing') {
      pauseGame();
    }
  });

  renderLang();
  draw();
})();
