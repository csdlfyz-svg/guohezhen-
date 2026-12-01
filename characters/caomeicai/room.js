(function () {
  var current = 'zh';
  var TOWN_LANG_KEY = 'guohe_lang_v1';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    document.body.classList.add('reduce-motion');
  }

  var PROPS = {
    bag: {
      expr: 'happy',
      shield: true,
      react: { zh: '背得动，也护得住！', ko: '메고 갈 수도, 지킬 수도 있어!' },
      special: { zh: '白菜，变大吧！', ko: '배추야, 커져라!' }
    },
    cap: {
      expr: 'shy',
      shield: false,
      react: { zh: '别笑，我知道歪了。', ko: '웃지 마, 삐뚤어진 거 알아.' },
      special: { zh: '帽子扶正，出发！', ko: '모자 바로 쓰고 출발!' }
    },
    boots: {
      expr: 'normal',
      shield: false,
      react: { zh: '跑起来才不会摔。', ko: '뛰어야 안 넘어져.' },
      special: { zh: '踩水花，交朋友！', ko: '물튀기며 친구 만들기!' }
    }
  };

  var heroStage = document.getElementById('heroStage');
  var heroChar = document.getElementById('heroChar');
  var heroTap = document.getElementById('heroTap');
  var langBtns = document.querySelectorAll('.lang-btn');

  var stageEl = document.getElementById('propStage');
  var stageFace = document.getElementById('stageFace');
  var stageBubbleText = document.getElementById('stageBubbleText');
  var stageBubble = document.querySelector('.stage-bubble');
  var stageState = { prop: null, special: false };
  var guardTimer = null;

  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbName = document.getElementById('lbName');
  var lbLine = document.getElementById('lbLine');
  var lbClose = document.getElementById('lbClose');
  var lbState = { card: null };

  function applyLang(lang) {
    current = lang;
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'zh-CN';
    document.title = lang === 'ko' ? '딸기채의 방 · 과핵진' : '草莓菜的房间 · 果核镇';

    document.querySelectorAll('[data-zh]').forEach(function (el) {
      var v = el.getAttribute('data-' + lang);
      if (v !== null) {
        el.textContent = v;
      }
    });

    document.querySelectorAll('img[data-alt-zh]').forEach(function (img) {
      var v = img.getAttribute('data-alt-' + lang);
      if (v) {
        img.alt = v;
      }
    });

    langBtns.forEach(function (btn) {
      var on = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    renderStage();
    renderLightbox();
    renderMedia();
    renderWater();
    renderGameOverlay();
    renderGameMode();

    try {
      sessionStorage.setItem(TOWN_LANG_KEY, lang);
    } catch (err) {}
    try {
      localStorage.setItem('cai-room-lang', lang);
    } catch (err) {}
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));

  function selectTab(name, updateHash) {
    var found = false;
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('data-tab') === name;
      if (on) {
        found = true;
      }
      tab.classList.toggle('is-on', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    if (!found) {
      return;
    }
    if (name !== 'app') {
      pauseGame();
    }
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== 'panel-' + name;
    });
    if (updateHash) {
      try {
        history.replaceState(null, '', '#' + name);
      } catch (err) {}
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      selectTab(tab.getAttribute('data-tab'), true);
    });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') {
        next = tabs[(index + 1) % tabs.length];
      } else if (e.key === 'ArrowLeft') {
        next = tabs[(index - 1 + tabs.length) % tabs.length];
      } else if (e.key === 'Home') {
        next = tabs[0];
      } else if (e.key === 'End') {
        next = tabs[tabs.length - 1];
      }
      if (next) {
        e.preventDefault();
        selectTab(next.getAttribute('data-tab'), true);
        next.focus();
      }
    });
  });

  var guard = false;
  var pinned = false;

  function setGuard(on) {
    guard = on;
    heroStage.classList.toggle('is-guard', on);
    heroTap.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (reduced) {
      heroChar.src = on ? 'assets/cai-guard.png' : 'assets/cai-hero.png';
    }
  }

  function toggleGuard() {
    if (!pinned) {
      pinned = true;
      setGuard(true);
      return;
    }
    pinned = false;
    setGuard(false);
  }

  heroTap.addEventListener('click', function (e) {
    e.stopPropagation();
    toggleGuard();
  });

  heroStage.addEventListener('click', function (e) {
    if (e.target.closest('#heroTap')) {
      return;
    }
    toggleGuard();
  });

  heroStage.addEventListener('mousemove', function (e) {
    if (pinned) {
      return;
    }
    var r = heroChar.getBoundingClientRect();
    var cx = r.left + r.width / 2;
    var cy = r.top + r.height * 0.55;
    var d = Math.sqrt(Math.pow(e.clientX - cx, 2) + Math.pow(e.clientY - cy, 2));
    if (d < r.width * 0.55) {
      if (!guard) {
        setGuard(true);
      }
    } else if (d > r.width * 0.85) {
      if (guard) {
        setGuard(false);
      }
    }
  });

  heroStage.addEventListener('pointerleave', function () {
    if (!pinned && guard) {
      setGuard(false);
    }
  });

  document.querySelectorAll('.expr-card').forEach(function (card) {
    card.addEventListener('click', function () {
      lbState.card = card;
      renderLightbox();
      if (typeof lb.showModal === 'function') {
        lb.showModal();
      } else {
        lb.setAttribute('open', '');
      }
    });
  });

  function renderLightbox() {
    if (!lbState.card) {
      return;
    }
    var card = lbState.card;
    lbImg.src = card.getAttribute('data-img');
    lbName.textContent = current === 'ko' ? card.getAttribute('data-name-ko') : card.getAttribute('data-name-zh');
    lbLine.textContent = current === 'ko' ? card.getAttribute('data-line-ko') : card.getAttribute('data-line-zh');
    lbImg.alt = lbName.textContent;
  }

  function closeLightbox() {
    if (typeof lb.close === 'function') {
      lb.close();
    } else {
      lb.removeAttribute('open');
    }
  }

  lbClose.addEventListener('click', closeLightbox);

  lb.addEventListener('click', function (e) {
    if (e.target === lb) {
      closeLightbox();
    }
  });

  var mediaBox = document.getElementById('mediaBox');
  var mediaImg = document.getElementById('mediaImg');
  var mediaVideo = document.getElementById('mediaVideo');
  var mediaCap = document.getElementById('mediaCap');
  var mediaClose = document.getElementById('mediaClose');
  var mediaState = { type: null, src: '', capZh: '', capKo: '', poster: '' };

  function renderMedia() {
    if (!mediaState.type) {
      return;
    }
    mediaCap.textContent = current === 'ko' ? mediaState.capKo : mediaState.capZh;
    if (mediaState.type === 'img') {
      mediaImg.hidden = false;
      mediaImg.src = mediaState.src;
      mediaImg.alt = mediaCap.textContent;
      mediaVideo.hidden = true;
      mediaVideo.pause();
      if (mediaVideo.getAttribute('src')) {
        mediaVideo.removeAttribute('src');
        mediaVideo.load();
      }
    } else {
      mediaImg.hidden = true;
      mediaVideo.hidden = false;
      if (mediaState.poster) {
        mediaVideo.poster = mediaState.poster;
      }
      if (mediaVideo.getAttribute('src') !== mediaState.src) {
        mediaVideo.src = mediaState.src;
      }
    }
  }

  function openMedia(type, src, capZh, capKo, poster) {
    mediaState = { type: type, src: src, capZh: capZh, capKo: capKo, poster: poster };
    renderMedia();
    if (typeof mediaBox.showModal === 'function') {
      mediaBox.showModal();
    } else {
      mediaBox.setAttribute('open', '');
    }
    if (type === 'video') {
      if (mediaVideo.readyState >= 1) {
        try {
          mediaVideo.currentTime = 0;
        } catch (err) {}
      }
      var p = mediaVideo.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {});
      }
    }
  }

  function closeMedia() {
    mediaVideo.pause();
    if (typeof mediaBox.close === 'function') {
      mediaBox.close();
    } else {
      mediaBox.removeAttribute('open');
    }
  }

  document.querySelectorAll('[data-media]').forEach(function (el) {
    el.addEventListener('click', function () {
      openMedia(
        el.getAttribute('data-media'),
        el.getAttribute('data-src'),
        el.getAttribute('data-cap-zh'),
        el.getAttribute('data-cap-ko'),
        el.getAttribute('data-poster')
      );
    });
  });

  mediaClose.addEventListener('click', closeMedia);

  mediaBox.addEventListener('click', function (e) {
    if (e.target === mediaBox) {
      closeMedia();
    }
  });

  mediaBox.addEventListener('close', function () {
    mediaVideo.pause();
  });

  function renderStage() {
    if (!stageState.prop) {
      return;
    }
    var p = PROPS[stageState.prop];
    var text = stageState.special ? p.special : p.react;
    stageBubbleText.textContent = text[current];
    stageBubbleText.removeAttribute('data-zh');
    stageBubbleText.removeAttribute('data-ko');
    var face = stageState.special && p.shield ? 'surprise' : p.expr;
    stageFace.src = 'assets/cai-' + face + '.png';
    stageFace.classList.add('is-on');
    stageBubble.classList.toggle('is-hot', stageState.special);
    if (stageState.special && p.shield) {
      stageEl.classList.add('is-guard');
      if (guardTimer) {
        clearTimeout(guardTimer);
      }
      guardTimer = setTimeout(function () {
        stageEl.classList.remove('is-guard');
      }, 1800);
    }
  }

  function react(id, special) {
    stageState.prop = id;
    stageState.special = special;
    renderStage();
    var r = stageEl.getBoundingClientRect();
    if (r.top < 64 || r.bottom > window.innerHeight) {
      stageEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  }

  function setFlipped(card, on) {
    card.classList.toggle('is-flipped', on);
    var front = card.querySelector('.prop-front');
    var back = card.querySelector('.prop-back');
    if (front) {
      front.setAttribute('aria-expanded', on ? 'true' : 'false');
      front.inert = on;
    }
    if (back) {
      back.inert = !on;
      if (on) {
        var first = back.querySelector('.mini-main');
        if (first) {
          first.focus({ preventScroll: true });
        }
      } else if (front) {
        front.focus({ preventScroll: true });
      }
    }
  }

  var suppressClick = false;

  document.querySelectorAll('.prop-card').forEach(function (card) {
    var front = card.querySelector('.prop-front');
    var back = card.querySelector('.prop-back');
    var id = card.getAttribute('data-prop');
    if (!front || !back) {
      return;
    }

    back.inert = true;
    var lastTap = 0;

    front.addEventListener('click', function () {
      if (suppressClick) {
        return;
      }
      var now = Date.now();
      if (now - lastTap < 320) {
        lastTap = 0;
        react(id, true);
        return;
      }
      lastTap = now;
      setFlipped(card, !card.classList.contains('is-flipped'));
      react(id, false);
    });

    front.addEventListener('dblclick', function () {
      react(id, true);
    });

    front.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) {
        return;
      }
      var sx = e.clientX;
      var sy = e.clientY;
      var moved = false;

      function onMove(ev) {
        if (!moved && Math.sqrt(Math.pow(ev.clientX - sx, 2) + Math.pow(ev.clientY - sy, 2)) > 10) {
          moved = true;
          card.classList.add('is-dragging');
          stageEl.classList.add('is-drop');
        }
        if (moved) {
          var r = stageEl.getBoundingClientRect();
          var over = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
          stageEl.classList.toggle('is-drop', over);
        }
      }

      function onUp(ev) {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        card.classList.remove('is-dragging');
        stageEl.classList.remove('is-drop');
        if (!moved) {
          return;
        }
        suppressClick = true;
        setTimeout(function () {
          suppressClick = false;
        }, 120);
        var r = stageEl.getBoundingClientRect();
        var over = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom;
        if (over) {
          react(id, true);
        }
      }

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });

    back.querySelectorAll('[data-give]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        react(id, true);
      });
    });

    back.querySelectorAll('[data-back]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setFlipped(card, false);
      });
    });
  });

  var waterCells = Array.prototype.slice.call(document.querySelectorAll('.water-day'));
  var waterBtn = document.getElementById('waterBtn');
  var waterStatus = document.getElementById('waterStatus');
  var waterTotal = document.getElementById('waterTotal');
  var waterKey = 'cai-water-week';

  function mondayKey() {
    var d = new Date();
    var back = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - back);
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function todayIndex() {
    return (new Date().getDay() + 6) % 7;
  }

  function loadWater() {
    try {
      var raw = localStorage.getItem(waterKey);
      if (raw) {
        var data = JSON.parse(raw);
        if (data && data.key === mondayKey() && data.counts && data.counts.length === 7) {
          return data;
        }
      }
    } catch (err) {}
    return { key: mondayKey(), counts: [0, 0, 0, 0, 0, 0, 0] };
  }

  var water = loadWater();

  function saveWater() {
    try {
      localStorage.setItem(waterKey, JSON.stringify(water));
    } catch (err) {}
  }

  function renderWater() {
    if (!waterCells.length) {
      return;
    }
    var today = todayIndex();
    waterCells.forEach(function (cell, i) {
      cell.classList.toggle('is-today', i === today);
      var dots = cell.querySelectorAll('.water-dots i');
      for (var d = 0; d < dots.length; d++) {
        dots[d].classList.toggle('on', d < water.counts[i]);
      }
      cell.querySelector('.water-num').textContent = water.counts[i];
    });

    var n = water.counts[today];
    waterBtn.disabled = n >= 3;

    var total = water.counts.reduce(function (a, b) {
      return a + b;
    }, 0);
    waterTotal.textContent = current === 'ko'
      ? '이번 주에 모두 ' + total + '번 물을 줬어요.'
      : '这周一共浇了 ' + total + ' 次。';

    var msg;
    if (n === 0) {
      msg = current === 'ko'
        ? '오늘은 아직 물을 안 줬어요. 딸기 모종이 기다려요.'
        : '今天还没浇水，草莓苗在等你。';
    } else if (n === 1) {
      msg = current === 'ko'
        ? '오늘 한 번 줬어요. 흙이 아직 촉촉해요.'
        : '今天浇了 1 次，土还是湿的。';
    } else if (n === 2) {
      msg = current === 'ko'
        ? '오늘 두 번 줬어요. 이제 거의 충분해요.'
        : '今天浇了 2 次，差不多够了。';
    } else {
      msg = current === 'ko'
        ? '오늘 세 번 다 줬어요. 내일 다시 만나요.'
        : '今天浇够 3 次了，明天再来。';
    }
    waterStatus.textContent = msg;
  }

  waterBtn.addEventListener('click', function () {
    var today = todayIndex();
    if (water.counts[today] >= 3) {
      return;
    }
    water.counts[today] += 1;
    saveWater();
    renderWater();
  });

  var canvas = document.getElementById('gameCanvas');
  var ctx = canvas.getContext('2d');
  var gameScoreEl = document.getElementById('gameScore');
  var gameTimeEl = document.getElementById('gameTime');
  var gameBestEl = document.getElementById('gameBest');
  var gameOverlay = document.getElementById('gameOverlay');
  var gameOverlayText = document.getElementById('gameOverlayText');
  var gameStart = document.getElementById('gameStart');
  var gameStartText = document.getElementById('gameStartText');
  var gameBox = document.getElementById('gameBox');
  var gameBoxClose = document.getElementById('gameBoxClose');
  var gameBoxMode = document.getElementById('gameBoxMode');
  var gameKey = 'cai-game-best';
  var GAME_SECONDS = 45;
  var GAME_EDGE = 52;
  var GAME_MODES = {
    classic: { speed: 130, accel: 2.6, gap: 0.72, gapDrop: 0.006 },
    speed: { speed: 178, accel: 3.2, gap: 0.55, gapDrop: 0.005 }
  };
  var GAME_MODE_LABELS = {
    classic: { zh: '经典', ko: '클래식' },
    speed: { zh: '加速', ko: '스피드' }
  };

  var game = {
    state: 'idle',
    mode: 'classic',
    score: 0,
    best: 0,
    timeLeft: GAME_SECONDS,
    catcherX: canvas.width / 2,
    berries: [],
    spawnAcc: 0,
    raf: null,
    last: 0,
    keyLeft: false,
    keyRight: false
  };

  try {
    var bestRaw = localStorage.getItem(gameKey);
    if (bestRaw) {
      game.best = parseInt(bestRaw, 10) || 0;
    }
  } catch (err) {}

  var cabbage = new Image();
  cabbage.src = 'assets/cabbage.png';
  cabbage.addEventListener('load', function () {
    if (game.state !== 'playing') {
      drawGame();
    }
  });

  var berrySeeds = [[-4, -4], [4, -2], [-2, 3], [5, 4], [0, -8], [-7, 2]];

  function cssToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function drawBerry(bx, by) {
    ctx.fillStyle = cssToken('--cmc-accent');
    ctx.beginPath();
    ctx.arc(bx, by, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = cssToken('--cmc-canvas-seed');
    for (var i = 0; i < berrySeeds.length; i++) {
      ctx.beginPath();
      ctx.arc(bx + berrySeeds[i][0], by + berrySeeds[i][1], 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = cssToken('--cmc-canvas-leaf');
    ctx.beginPath();
    ctx.moveTo(bx - 11, by - 8);
    ctx.lineTo(bx - 2, by - 21);
    ctx.lineTo(bx + 1, by - 8);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(bx - 1, by - 9);
    ctx.lineTo(bx + 9, by - 20);
    ctx.lineTo(bx + 10, by - 7);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(bx - 6, by - 10);
    ctx.lineTo(bx + 2, by - 17);
    ctx.lineTo(bx + 5, by - 9);
    ctx.closePath();
    ctx.fill();
  }

  function drawGame() {
    var W = canvas.width;
    var H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = cssToken('--cmc-canvas-sky');
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = cssToken('--cmc-canvas-cloud');
    ctx.beginPath();
    ctx.arc(88, 84, 24, 0, Math.PI * 2);
    ctx.arc(118, 82, 32, 0, Math.PI * 2);
    ctx.arc(150, 86, 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(360, 132, 18, 0, Math.PI * 2);
    ctx.arc(384, 130, 24, 0, Math.PI * 2);
    ctx.arc(408, 134, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = cssToken('--cmc-canvas-ground');
    ctx.fillRect(0, H - 70, W, 70);

    if (game.state === 'idle' && !game.berries.length) {
      var demo = [[86, 118], [382, 96], [150, 250], [330, 286], [246, 78]];
      for (var d = 0; d < demo.length; d++) {
        drawBerry(demo[d][0], demo[d][1]);
      }
    }

    for (var i = 0; i < game.berries.length; i++) {
      drawBerry(game.berries[i].x, game.berries[i].y);
    }

    var cx = game.catcherX;
    ctx.fillStyle = cssToken('--cmc-canvas-shadow');
    ctx.beginPath();
    ctx.ellipse(cx, H - 24, 46, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    if (cabbage.complete && cabbage.naturalWidth) {
      ctx.drawImage(cabbage, cx - 48, H - 132, 96, 96);
    } else {
      ctx.fillStyle = cssToken('--cmc-canvas-cabbage');
      ctx.beginPath();
      ctx.arc(cx, H - 80, 40, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function renderGameHud() {
    gameScoreEl.textContent = game.score;
    gameTimeEl.textContent = Math.ceil(game.timeLeft);
    gameBestEl.textContent = game.best;
  }

  function renderGameOverlay() {
    if (!gameOverlay) {
      return;
    }
    if (game.state === 'playing') {
      gameOverlay.hidden = true;
      return;
    }
    gameOverlay.hidden = false;
    if (game.state === 'over') {
      gameOverlayText.textContent = current === 'ko'
        ? game.score + '개 받았어요. 최고 기록은 ' + game.best + '개예요.'
        : '接到 ' + game.score + ' 颗，最高 ' + game.best + ' 颗。';
      gameStartText.textContent = current === 'ko' ? '다시 하기' : '再来一次';
    } else if (game.state === 'paused') {
      gameOverlayText.textContent = current === 'ko'
        ? '잠깐 쉬는 중이에요. 돌아오면 이어서 해요.'
        : '先休息一下，回来接着玩。';
      gameStartText.textContent = current === 'ko' ? '계속' : '继续';
    } else {
      gameOverlayText.textContent = current === 'ko'
        ? '눌러서 시작하세요. 45초 동안 등에 멘 배추로 떨어지는 딸기를 받아 보세요.'
        : '点一下开始。45 秒内用背上的白菜接住掉下来的草莓。';
      gameStartText.textContent = current === 'ko' ? '시작' : '开始';
    }
  }

  function gameLoop(ts) {
    if (game.state !== 'playing') {
      return;
    }
    if (!game.last) {
      game.last = ts;
    }
    var dt = Math.min(0.05, (ts - game.last) / 1000);
    game.last = ts;

    game.timeLeft -= dt;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      renderGameHud();
      endGame();
      return;
    }

    var elapsed = GAME_SECONDS - game.timeLeft;
    var cfg = GAME_MODES[game.mode] || GAME_MODES.classic;
    var speed = cfg.speed + elapsed * cfg.accel;
    var gap = Math.max(0.32, cfg.gap - elapsed * cfg.gapDrop);
    game.spawnAcc += dt;
    if (game.spawnAcc >= gap) {
      game.spawnAcc = 0;
      game.berries.push({
        x: 30 + Math.random() * (canvas.width - 60),
        y: -20,
        speed: speed
      });
    }

    var dir = 0;
    if (game.keyLeft) {
      dir -= 1;
    }
    if (game.keyRight) {
      dir += 1;
    }
    if (dir !== 0) {
      game.catcherX += dir * 330 * dt;
    }
    game.catcherX = Math.max(GAME_EDGE, Math.min(canvas.width - GAME_EDGE, game.catcherX));

    for (var i = game.berries.length - 1; i >= 0; i--) {
      var b = game.berries[i];
      b.y += b.speed * dt;
      var inX = Math.abs(b.x - game.catcherX) < 54;
      if (inX && b.y > canvas.height - 150 && b.y < canvas.height - 60) {
        game.berries.splice(i, 1);
        game.score += 1;
        continue;
      }
      if (b.y > canvas.height + 24) {
        game.berries.splice(i, 1);
      }
    }

    drawGame();
    renderGameHud();
    game.raf = requestAnimationFrame(gameLoop);
  }

  function startGame() {
    game.state = 'playing';
    game.score = 0;
    game.timeLeft = GAME_SECONDS;
    game.berries.length = 0;
    game.spawnAcc = 0;
    game.catcherX = canvas.width / 2;
    game.last = 0;
    game.keyLeft = false;
    game.keyRight = false;
    gameOverlay.hidden = true;
    renderGameHud();
    if (game.raf) {
      cancelAnimationFrame(game.raf);
    }
    game.raf = requestAnimationFrame(gameLoop);
    canvas.focus({ preventScroll: true });
  }

  function endGame() {
    game.state = 'over';
    if (game.raf) {
      cancelAnimationFrame(game.raf);
      game.raf = null;
    }
    if (game.score > game.best) {
      game.best = game.score;
      try {
        localStorage.setItem(gameKey, String(game.best));
      } catch (err) {}
    }
    renderGameHud();
    renderGameOverlay();
    gameOverlay.hidden = false;
  }

  function pauseGame() {
    if (game.state !== 'playing') {
      return;
    }
    game.state = 'paused';
    if (game.raf) {
      cancelAnimationFrame(game.raf);
      game.raf = null;
    }
    renderGameOverlay();
    gameOverlay.hidden = false;
  }

  function resumeGame() {
    if (game.state !== 'paused') {
      return;
    }
    game.state = 'playing';
    game.last = 0;
    gameOverlay.hidden = true;
    if (game.raf) {
      cancelAnimationFrame(game.raf);
    }
    game.raf = requestAnimationFrame(gameLoop);
    canvas.focus({ preventScroll: true });
  }

  function renderGameMode() {
    if (!gameBoxMode) {
      return;
    }
    var label = GAME_MODE_LABELS[game.mode] || GAME_MODE_LABELS.classic;
    gameBoxMode.textContent = current === 'ko' ? label.ko : label.zh;
  }

  function resetGame() {
    if (game.raf) {
      cancelAnimationFrame(game.raf);
      game.raf = null;
    }
    game.state = 'idle';
    game.score = 0;
    game.timeLeft = GAME_SECONDS;
    game.berries.length = 0;
    game.spawnAcc = 0;
    game.catcherX = canvas.width / 2;
    game.last = 0;
    game.keyLeft = false;
    game.keyRight = false;
    renderGameHud();
    renderGameOverlay();
    drawGame();
  }

  function openGame(mode) {
    game.mode = GAME_MODES[mode] ? mode : 'classic';
    resetGame();
    renderGameMode();
    if (typeof gameBox.showModal === 'function') {
      gameBox.showModal();
    } else {
      gameBox.setAttribute('open', '');
    }
  }

  gameStart.addEventListener('click', function () {
    if (game.state === 'paused') {
      resumeGame();
    } else {
      startGame();
    }
  });

  gameOverlay.addEventListener('click', function () {
    if (game.state === 'paused') {
      resumeGame();
    } else if (game.state === 'idle' || game.state === 'over') {
      startGame();
    }
  });

  document.querySelectorAll('[data-game]').forEach(function (el) {
    el.addEventListener('click', function () {
      openGame(el.getAttribute('data-game'));
    });
  });

  gameBoxClose.addEventListener('click', function () {
    if (typeof gameBox.close === 'function') {
      gameBox.close();
    } else {
      gameBox.removeAttribute('open');
    }
  });

  gameBox.addEventListener('click', function (e) {
    if (e.target === gameBox && typeof gameBox.close === 'function') {
      gameBox.close();
    }
  });

  gameBox.addEventListener('close', function () {
    resetGame();
  });

  function moveCatcher(clientX) {
    var r = canvas.getBoundingClientRect();
    if (!r.width) {
      return;
    }
    var x = (clientX - r.left) / r.width * canvas.width;
    game.catcherX = Math.max(GAME_EDGE, Math.min(canvas.width - GAME_EDGE, x));
  }

  canvas.addEventListener('pointermove', function (e) {
    if (game.state !== 'playing') {
      return;
    }
    moveCatcher(e.clientX);
  });

  canvas.addEventListener('pointerdown', function (e) {
    if (game.state !== 'playing') {
      return;
    }
    if (canvas.setPointerCapture) {
      canvas.setPointerCapture(e.pointerId);
    }
    moveCatcher(e.clientX);
  });

  canvas.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      game.keyLeft = true;
      e.preventDefault();
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      game.keyRight = true;
      e.preventDefault();
    }
  });

  canvas.addEventListener('keyup', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      game.keyLeft = false;
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      game.keyRight = false;
    }
  });

  canvas.addEventListener('blur', function () {
    game.keyLeft = false;
    game.keyRight = false;
  });

  renderGameHud();
  drawGame();

  var stored = null;
  try {
    stored = sessionStorage.getItem(TOWN_LANG_KEY) || localStorage.getItem('cai-room-lang');
  } catch (err) {}

  var params = new URLSearchParams(window.location.search);
  var langParam = params.get('lang');
  applyLang(langParam === 'ko' || langParam === 'zh' ? langParam : (stored === 'ko' ? 'ko' : 'zh'));

  window.addEventListener('pageshow', function (event) {
    if (!event.persisted) return;
    var saved;
    try { saved = sessionStorage.getItem(TOWN_LANG_KEY); } catch (err) {}
    if ((saved === 'zh' || saved === 'ko') && saved !== current) {
      applyLang(saved);
    }
  });

  var start = params.get('tab') || window.location.hash.replace('#', '');
  if (start) {
    selectTab(start, false);
  }
})();
