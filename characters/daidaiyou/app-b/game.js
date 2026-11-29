/*
 * 实操 2：给疲惫朋友递柚子干！（app-b）
 * 升级 & 纠错：
 *  - 修复游戏中切换中/韩语时裁判气泡与已弹出窗口标签未实时刷新的问题
 *  - 升级 5 格发呆蓄力槽 + 柔和五声音阶马林巴连击音效 + 裁判头像弹跳反馈 + 误点喇叭轻震动
 *  - 新增桌面端 1-9 数字键快捷投喂 & Space/Esc 暂停恢复
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'daidaiyou_snackgame_v1';
  const ROUND_SECONDS = 30.0;
  const SLOW_CHARGE_NEEDED = 5;
  const SLOW_DURATION = 5.0;
  const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

  const EXPRESSIONS = {
    idle: '../assets/expressions/idle.png',
    happy: '../assets/expressions/happy.png',
    proud: '../assets/expressions/proud.png',
    sad: '../assets/expressions/sad.png',
    surprised: '../assets/expressions/surprised.png',
    sleep: '../assets/expressions/sleep.png'
  };

  const ENTITY_SVGS = {
    bear: {
      tired: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><circle cx="18" cy="20" r="8" fill="#C99262"/><circle cx="18" cy="20" r="4" fill="#E8C29E"/><circle cx="46" cy="20" r="8" fill="#C99262"/><circle cx="46" cy="20" r="4" fill="#E8C29E"/><circle cx="32" cy="35" r="20" fill="#D8A273"/><ellipse cx="32" cy="41" rx="9" ry="7" fill="#F8E7D2"/><path d="M21 31 Q25 34 28 31" stroke="#3E2E22" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M36 31 Q40 34 43 31" stroke="#3E2E22" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="32" cy="38" r="2.6" fill="#3E2E22"/><path d="M29 44 Q32 41.5 35 44" stroke="#3E2E22" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M49 18 Q53 24 49 27 Q45 24 49 18Z" fill="#6CB4F5"/></svg>`,
      happy: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><circle cx="18" cy="20" r="8" fill="#C99262"/><circle cx="46" cy="20" r="8" fill="#C99262"/><circle cx="32" cy="35" r="20" fill="#D8A273"/><ellipse cx="32" cy="41" rx="9" ry="7" fill="#F8E7D2"/><path d="M21 33 Q24.5 27.5 28 33" stroke="#3E2E22" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M36 33 Q39.5 27.5 43 33" stroke="#3E2E22" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="20" cy="38" r="3.8" fill="#F4A59A"/><circle cx="44" cy="38" r="3.8" fill="#F4A59A"/><path d="M28 42 Q32 47 36 42" stroke="#3E2E22" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="38" y="42" width="17" height="15" rx="3" fill="#9BC53D" stroke="#446E13" stroke-width="1.6"/><circle cx="46.5" cy="49.5" r="3.5" fill="#F6CA44"/></svg>`
    },
    cat: {
      tired: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><polygon points="14,29 18,11 30,22" fill="#F2C27B"/><polygon points="50,29 46,11 34,22" fill="#F2C27B"/><circle cx="32" cy="36" r="19" fill="#F7D294"/><path d="M21 32 L28 34.5" stroke="#3E2E22" stroke-width="2.5" stroke-linecap="round"/><path d="M43 32 L36 34.5" stroke="#3E2E22" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="24.5" cy="38" rx="3.6" ry="2" fill="#B5A3C4"/><ellipse cx="39.5" cy="38" rx="3.6" ry="2" fill="#B5A3C4"/><path d="M29 43 Q32 40 35 43" stroke="#3E2E22" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
      happy: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><polygon points="14,29 18,11 30,22" fill="#F2C27B"/><polygon points="50,29 46,11 34,22" fill="#F2C27B"/><circle cx="32" cy="36" r="19" fill="#F7D294"/><path d="M21 34 Q24.5 28.5 28 34" stroke="#3E2E22" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M36 34 Q39.5 28.5 43 34" stroke="#3E2E22" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="20" cy="39" r="3.8" fill="#F4A59A"/><circle cx="44" cy="39" r="3.8" fill="#F4A59A"/><path d="M28 42 Q32 46.5 36 42" stroke="#3E2E22" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="38" y="42" width="17" height="15" rx="3" fill="#9BC53D" stroke="#446E13" stroke-width="1.6"/><circle cx="46.5" cy="49.5" r="3.5" fill="#F6CA44"/></svg>`
    },
    bunny: {
      tired: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="21" cy="18" rx="5.5" ry="13" transform="rotate(-16 21 18)" fill="#FFF5EA" stroke="#DFCBB5" stroke-width="1.6"/><ellipse cx="43" cy="18" rx="5.5" ry="13" transform="rotate(16 43 18)" fill="#FFF5EA" stroke="#DFCBB5" stroke-width="1.6"/><circle cx="32" cy="38" r="18" fill="#FFF7EE" stroke="#DFCBB5" stroke-width="1.6"/><circle cx="25" cy="37" r="2.6" fill="#3E2E22"/><circle cx="39" cy="37" r="2.6" fill="#3E2E22"/><path d="M28 45 Q32 41 36 45" stroke="#3E2E22" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M22 32 L27 33.5 M42 32 L37 33.5" stroke="#8C735B" stroke-width="2" stroke-linecap="round"/></svg>`,
      happy: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="23" cy="16" rx="5.5" ry="13" fill="#FFF5EA" stroke="#DFCBB5" stroke-width="1.6"/><ellipse cx="41" cy="16" rx="5.5" ry="13" fill="#FFF5EA" stroke="#DFCBB5" stroke-width="1.6"/><circle cx="32" cy="38" r="18" fill="#FFF7EE" stroke="#DFCBB5" stroke-width="1.6"/><path d="M22 37 Q25 32 28 37" stroke="#3E2E22" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M36 37 Q39 32 42 37" stroke="#3E2E22" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="20" cy="41" r="3.6" fill="#F4A59A"/><circle cx="44" cy="41" r="3.6" fill="#F4A59A"/><path d="M28 43 Q32 47 36 43" stroke="#3E2E22" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="38" y="42" width="17" height="15" rx="3" fill="#9BC53D" stroke="#446E13" stroke-width="1.6"/><circle cx="46.5" cy="49.5" r="3.5" fill="#F6CA44"/></svg>`
    },
    gold: {
      tired: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="37" r="20" fill="#FFE066" stroke="#D99800" stroke-width="2"/><polygon points="32,7 35,14 43,14 37,18 39,25 32,21 25,25 27,18 21,14 29,14" fill="#F59E0B"/><path d="M22 35 L28 37 M42 35 L36 37" stroke="#3E2E22" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="32" cy="43" rx="7" ry="4" fill="#FF9838"/></svg>`,
      happy: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="37" r="20" fill="#FFE066" stroke="#D99800" stroke-width="2"/><polygon points="32,7 35,14 43,14 37,18 39,25 32,21 25,25 27,18 21,14 29,14" fill="#F59E0B"/><path d="M21 36 Q25 30.5 29 36 M35 36 Q39 30.5 43 36" stroke="#3E2E22" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="44" rx="7" ry="4.5" fill="#FF9838"/><rect x="38" y="42" width="17" height="15" rx="3" fill="#9BC53D" stroke="#446E13" stroke-width="1.6"/><circle cx="46.5" cy="49.5" r="3.5" fill="#F6CA44"/></svg>`
    },
    rush: {
      tired: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><path d="M16 37 L44 20 L44 49 L16 39 Z" fill="#E64A3B" stroke="#8F1D14" stroke-width="2.5" stroke-linejoin="round"/><rect x="11" y="34" width="9" height="12" rx="3" fill="#3E2E22"/><path d="M49 24 L56 20 M50 34 L58 34 M49 44 L56 48" stroke="#E64A3B" stroke-width="3" stroke-linecap="round"/></svg>`,
      happy: `<svg class="window-svg" viewBox="0 0 64 64" aria-hidden="true"><path d="M16 37 L44 20 L44 49 L16 39 Z" fill="#B53124" stroke="#6E140C" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 20 L48 48 M48 20 L20 48" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/></svg>`
    }
  };

  let saveData = loadSave();
  let running = false;
  let paused = false;
  let timeLeft = ROUND_SECONDS;
  let score = 0;
  let combo = 0;
  let maxCombo = 0;
  let slowCharge = 0;
  let slowTimeLeft = 0;
  let slowUsedCount = 0;
  let spawnCooldown = 0.35;
  let audioCtx = null;
  let audioUnlocked = false;
  let rafId = null;
  let prevTs = 0;
  let lastTierKey = 'gameTierMid';
  let lastOverImg = EXPRESSIONS.happy;
  let lastCoachSpeechKey = 'gameSpeechStart';

  const slots = [];

  function t(key) {
    return window.DAIDAIYOU_I18N ? window.DAIDAIYOU_I18N.t(key) : key;
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function loadSave() {
    const def = { bestScore: 0, bestCombo: 0, gamesPlayed: 0, muted: false };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const p = JSON.parse(raw);
      return {
        bestScore: Number(p.bestScore) || 0,
        bestCombo: Number(p.bestCombo) || 0,
        gamesPlayed: Number(p.gamesPlayed) || 0,
        muted: Boolean(p.muted)
      };
    } catch (_) {
      return def;
    }
  }

  function persistSave() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
    } catch (_) {}
  }

  function unlockAudio() {
    if (audioUnlocked) {
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return;
    }
    audioUnlocked = true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      try { audioCtx = new AudioCtx(); } catch (_) {}
    }
  }

  function playTone(freq, duration, type, volume) {
    if (saveData.muted || !audioCtx) return;
    try {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(volume || 0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {}
  }

  function playHitSound(kind) {
    if (kind === 'gold') {
      playTone(659.25, 0.12, 'triangle', 0.1);
      setTimeout(() => playTone(880, 0.14, 'triangle', 0.1), 65);
      setTimeout(() => playTone(1046.5, 0.18, 'sine', 0.09), 130);
    } else if (kind === 'rush') {
      playTone(185, 0.2, 'sawtooth', 0.065);
    } else if (kind === 'slow') {
      playTone(523.25, 0.18, 'sine', 0.09);
      setTimeout(() => playTone(659.25, 0.22, 'sine', 0.09), 80);
      setTimeout(() => playTone(783.99, 0.28, 'sine', 0.09), 160);
    } else {
      const note = PENTATONIC[(Math.max(1, combo) - 1) % PENTATONIC.length];
      playTone(note, 0.14, 'triangle', 0.085);
    }
  }

  function updateMuteBtn() {
    const btn = document.getElementById('muteBtn');
    if (!btn) return;
    btn.innerHTML = saveData.muted
      ? `🔇 <span>${t('gameSoundOff')}</span>`
      : `🔊 <span>${t('gameSoundOn')}</span>`;
  }

  function setCoach(exp, speechKey, bounce) {
    lastCoachSpeechKey = speechKey;
    const img = document.getElementById('coachImg');
    const wrap = img ? img.parentElement : null;
    const bubble = document.getElementById('coachSpeech');
    if (img) img.src = EXPRESSIONS[exp] || EXPRESSIONS.happy;
    if (bubble) bubble.textContent = t(speechKey);
    if (wrap && bounce && !prefersReducedMotion()) {
      wrap.classList.remove('pop');
      void wrap.offsetWidth;
      wrap.classList.add('pop');
    }
  }

  function buildBoard() {
    const board = document.getElementById('townBoard');
    board.innerHTML = '';
    slots.length = 0;

    for (let i = 0; i < 9; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'window-cell';
      btn.setAttribute('aria-label', `Window ${i + 1}`);
      btn.innerHTML = `<div class="window-entity"><div class="window-art"></div><span class="window-tag"></span></div>`;

      const slot = {
        index: i,
        el: btn,
        artEl: btn.querySelector('.window-art'),
        tagEl: btn.querySelector('.window-tag'),
        active: false,
        hit: false,
        kind: null,
        ttl: 0
      };

      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        unlockAudio();
        onSlotTap(slot);
      });

      slots.push(slot);
      board.appendChild(btn);
    }
  }

  function clearSlot(slot) {
    slot.active = false;
    slot.hit = false;
    slot.kind = null;
    slot.ttl = 0;
    slot.el.classList.remove('open', 'type-gold', 'type-rush', 'hit-good');
    slot.el.querySelectorAll('.pop-float').forEach((node) => node.remove());
  }

  function getEntityTag(kind, hit) {
    if (hit) return kind === 'rush' ? t('rushHitLabel') : t('friendSaved');
    if (kind === 'bear') return t('friendBearTired');
    if (kind === 'cat') return t('friendCatDDL');
    if (kind === 'bunny') return t('friendBunnyDown');
    if (kind === 'gold') return t('friendGoldBoss');
    return t('rushHornLabel');
  }

  function spawnOne() {
    const free = slots.filter((s) => !s.active);
    if (!free.length) return;
    const slot = free[Math.floor(Math.random() * free.length)];

    const r = Math.random();
    let kind = 'bear';
    if (r < 0.21) kind = 'rush';
    else if (r < 0.34) kind = 'gold';
    else if (r < 0.56) kind = 'bear';
    else if (r < 0.78) kind = 'cat';
    else kind = 'bunny';

    slot.active = true;
    slot.hit = false;
    slot.kind = kind;
    slot.ttl = kind === 'gold' ? 1.2 : kind === 'rush' ? 1.3 : 1.5;

    slot.artEl.innerHTML = ENTITY_SVGS[kind].tired;
    slot.tagEl.textContent = getEntityTag(kind, false);
    slot.el.classList.remove('type-gold', 'type-rush', 'hit-good');
    if (kind === 'gold') slot.el.classList.add('type-gold');
    if (kind === 'rush') slot.el.classList.add('type-rush');
    slot.el.classList.add('open');
  }

  function showFloat(slot, text, good) {
    const el = document.createElement('span');
    el.className = 'pop-float ' + (good ? 'good' : 'bad');
    el.textContent = text;
    slot.el.appendChild(el);
    setTimeout(() => el.remove(), 600);
  }

  function triggerBoardShake() {
    if (prefersReducedMotion()) return;
    const panel = document.getElementById('playScreen');
    panel.classList.remove('board-shake');
    void panel.offsetWidth;
    panel.classList.add('board-shake');
  }

  function activateSlowTime() {
    if (slowTimeLeft > 0 || slowCharge < SLOW_CHARGE_NEEDED) return;
    slowCharge = 0;
    slowTimeLeft = SLOW_DURATION;
    slowUsedCount += 1;
    document.getElementById('playScreen').classList.add('slow-active');
    setCoach('sleep', 'gameSpeechSlow', true);
    playHitSound('slow');
    updateHUD();
  }

  function onSlotTap(slot) {
    if (!running || paused || !slot.active || slot.hit) return;
    slot.hit = true;

    if (slot.kind === 'rush') {
      score = Math.max(0, score - 1);
      combo = 0;
      slot.artEl.innerHTML = ENTITY_SVGS.rush.happy;
      slot.tagEl.textContent = getEntityTag('rush', true);
      showFloat(slot, '-1 📢', false);
      setCoach('sad', 'gameSpeechRush', true);
      playHitSound('rush');
      triggerBoardShake();
      slot.ttl = 0.36;
    } else {
      const gain = slot.kind === 'gold' ? 3 : 1;
      score += gain;
      combo += 1;
      if (combo > maxCombo) maxCombo = combo;

      if (slowTimeLeft <= 0 && slowCharge < SLOW_CHARGE_NEEDED) {
        slowCharge += 1;
      }

      slot.el.classList.add('hit-good');
      slot.artEl.innerHTML = ENTITY_SVGS[slot.kind].happy;
      slot.tagEl.textContent = getEntityTag(slot.kind, true);
      showFloat(slot, slot.kind === 'gold' ? '+3 🌟' : '+1 🍬', true);
      playHitSound(slot.kind === 'gold' ? 'gold' : 'normal');

      if (slowTimeLeft <= 0) {
        setCoach(slot.kind === 'gold' ? 'proud' : 'happy', slot.kind === 'gold' ? 'gameSpeechGold' : 'gameSpeechHit', true);
      }
      slot.ttl = 0.4;

      if (slowTimeLeft <= 0 && slowCharge >= SLOW_CHARGE_NEEDED) {
        activateSlowTime();
      }
    }

    updateHUD();
  }

  function updateHUD() {
    document.getElementById('hudScore').textContent = score;
    document.getElementById('hudTime').textContent = `${Math.max(0, timeLeft).toFixed(1)}s`;
    document.getElementById('hudCombo').textContent = combo;

    const bar = document.getElementById('slowPowerBar');
    const fill = document.getElementById('slowPowerFill');
    const label = document.getElementById('slowPowerText');
    const pips = document.querySelectorAll('#slowPips .pip');

    if (slowTimeLeft > 0) {
      bar.classList.add('active');
      fill.style.width = `${(slowTimeLeft / SLOW_DURATION) * 100}%`;
      label.textContent = `${t('gameSlowBtnActive')} (${slowTimeLeft.toFixed(1)}s)`;
      pips.forEach((p) => p.classList.add('filled'));
    } else {
      bar.classList.remove('active');
      fill.style.width = `${(slowCharge / SLOW_CHARGE_NEEDED) * 100}%`;
      label.textContent = `🫧 ${t('gameSlowBtnCharging')} (${slowCharge}/${SLOW_CHARGE_NEEDED})`;
      pips.forEach((p, idx) => p.classList.toggle('filled', idx < slowCharge));
    }
  }

  function gameLoop(ts) {
    rafId = null;
    if (!running || paused) return;

    const rawDt = Math.max(0, Math.min(0.08, (ts - prevTs) / 1000));
    prevTs = ts;

    const isSlow = slowTimeLeft > 0;
    const worldScale = isSlow ? 0.45 : 1.0;

    if (isSlow) {
      slowTimeLeft -= rawDt;
      if (slowTimeLeft <= 0) {
        slowTimeLeft = 0;
        document.getElementById('playScreen').classList.remove('slow-active');
      }
    }

    timeLeft -= rawDt * worldScale;
    if (timeLeft <= 0) {
      timeLeft = 0;
      finishGame();
      return;
    }

    slots.forEach((slot) => {
      if (!slot.active) return;
      const decay = slot.hit ? rawDt : rawDt * worldScale;
      slot.ttl -= decay;
      if (slot.ttl <= 0) clearSlot(slot);
    });

    spawnCooldown -= rawDt * (isSlow ? 0.65 : 1.0);
    const activeCount = slots.filter((s) => s.active).length;
    if (spawnCooldown <= 0 && activeCount < 4) {
      spawnOne();
      const progress = 1 - timeLeft / ROUND_SECONDS;
      spawnCooldown = Math.max(0.4, 0.76 - progress * 0.28);
    }

    updateHUD();
    rafId = requestAnimationFrame(gameLoop);
  }

  function startGame() {
    unlockAudio();
    running = true;
    paused = false;
    timeLeft = ROUND_SECONDS;
    score = 0;
    combo = 0;
    maxCombo = 0;
    slowCharge = 0;
    slowTimeLeft = 0;
    slowUsedCount = 0;
    spawnCooldown = 0.22;

    slots.forEach(clearSlot);
    document.getElementById('playScreen').classList.remove('slow-active');
    document.getElementById('pauseOverlay').hidden = true;
    document.getElementById('startScreen').hidden = true;
    document.getElementById('overScreen').hidden = true;
    document.getElementById('playScreen').hidden = false;

    setCoach('happy', 'gameSpeechStart', false);
    updateHUD();

    prevTs = performance.now();
    rafId = requestAnimationFrame(gameLoop);
  }

  function pauseGame() {
    if (!running || paused) return;
    paused = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    document.getElementById('pauseOverlay').hidden = false;
  }

  function resumeGame() {
    if (!running || !paused) return;
    paused = false;
    document.getElementById('pauseOverlay').hidden = true;
    prevTs = performance.now();
    rafId = requestAnimationFrame(gameLoop);
  }

  function spawnOverStars() {
    const c = document.getElementById('overStarBurst');
    if (!c || prefersReducedMotion()) return;
    c.innerHTML = '';
    const syms = ['✨', '🍋', '🌿', '⭐', '🍬', '💛', '✨', '🌿'];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      const dist = 66 + (i % 2) * 16;
      const sp = document.createElement('span');
      sp.className = 'star-particle';
      sp.textContent = syms[i];
      sp.style.setProperty('--tx', `${Math.round(Math.cos(a) * dist)}px`);
      sp.style.setProperty('--ty', `${Math.round(Math.sin(a) * dist)}px`);
      c.appendChild(sp);
    }
    setTimeout(() => { c.innerHTML = ''; }, 820);
  }

  function finishGame() {
    running = false;
    paused = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    slots.forEach(clearSlot);
    document.getElementById('playScreen').classList.remove('slow-active');
    document.getElementById('playScreen').hidden = true;
    document.getElementById('overScreen').hidden = false;

    const isNewRecord = score > saveData.bestScore;
    if (isNewRecord) saveData.bestScore = score;
    if (maxCombo > saveData.bestCombo) saveData.bestCombo = maxCombo;
    saveData.gamesPlayed += 1;
    persistSave();

    if (score >= 24) {
      lastTierKey = 'gameTierHigh';
      lastOverImg = EXPRESSIONS.proud;
    } else if (score >= 12) {
      lastTierKey = 'gameTierMid';
      lastOverImg = EXPRESSIONS.happy;
    } else {
      lastTierKey = 'gameTierLow';
      lastOverImg = EXPRESSIONS.sad;
    }

    document.getElementById('newRecordBadge').hidden = !isNewRecord;
    document.getElementById('overCharImg').src = lastOverImg;
    document.getElementById('overScoreNum').textContent = score;
    document.getElementById('overStatFriends').textContent = score;
    document.getElementById('overStatCombo').textContent = maxCombo;
    document.getElementById('overStatSlows').textContent = slowUsedCount;
    document.getElementById('overQuote').textContent = t(lastTierKey);
    document.getElementById('startBestVal').textContent = saveData.bestScore;

    if (score >= 12 || isNewRecord) spawnOverStars();
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  async function exportScoreCard() {
    if (!window.DAIDAIYOU_CARD) return;
    const canvas = await window.DAIDAIYOU_CARD.renderGameCard({
      badge: `🍬 ${t('appBTitle')}`,
      imageSrc: lastOverImg,
      score,
      scoreSub: `${t('gameStatFriends')} (${t('gameBestLabel')}: ${saveData.bestScore})`,
      stats: [
        { label: t('gameStatFriends'), value: score },
        { label: t('gameStatCombo'), value: maxCombo },
        { label: t('gameStatSlows'), value: slowUsedCount }
      ],
      quote: t(lastTierKey),
      footerBrand: t('cardFooterAppB')
    });

    const ok = await window.DAIDAIYOU_CARD.saveOrShareCanvas(
      canvas,
      `daidaiyou-snack-score-${score}.png`,
      t('cardFooterAppB')
    );
    if (ok) showToast(t('cardSavedToast'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.title = t('appBPageTitle');
    buildBoard();
    updateMuteBtn();
    document.getElementById('startBestVal').textContent = saveData.bestScore;

    document.getElementById('startGameBtn').addEventListener('click', startGame);
    document.getElementById('playAgainBtn').addEventListener('click', startGame);
    document.getElementById('pauseBtn').addEventListener('click', pauseGame);
    document.getElementById('resumeBtn').addEventListener('click', resumeGame);
    document.getElementById('saveScoreCardBtn').addEventListener('click', exportScoreCard);

    document.getElementById('muteBtn').addEventListener('click', () => {
      unlockAudio();
      saveData.muted = !saveData.muted;
      persistSave();
      updateMuteBtn();
    });

    // 桌面端快捷键：数字键 1-9 投喂，空格/Esc 暂停恢复
    window.addEventListener('keydown', (e) => {
      if (!running) return;
      if (e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        if (paused) resumeGame();
        else pauseGame();
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= 9 && !paused) {
        unlockAudio();
        onSlotTap(slots[num - 1]);
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && running && !paused) pauseGame();
    });

    window.addEventListener('daidaiyou:langchange', () => {
      document.title = t('appBPageTitle');
      updateMuteBtn();
      updateHUD();
      const bubble = document.getElementById('coachSpeech');
      if (bubble) bubble.textContent = t(lastCoachSpeechKey);
      slots.forEach((s) => {
        if (s.active && s.kind) s.tagEl.textContent = getEntityTag(s.kind, s.hit);
      });
      if (!document.getElementById('overScreen').hidden) {
        document.getElementById('overQuote').textContent = t(lastTierKey);
      }
    });
  });
})();
