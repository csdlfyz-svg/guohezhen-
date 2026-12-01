/* 释小迦的果果小屋 · 交互控制（6 栏切换、角色互动、24 贴纸灯箱、子应用懒加载与双语实时同步） */
(function () {
  'use strict';

  const SPEECH_KEYS = ['speech0', 'speech1', 'speech2', 'speech3'];
  const STICKERS = Array.from({ length: 24 }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      src: `./assets/stickers/${num}.jpg`,
      key: `st${num}`,
      download: `shixiaojia-sticker-${num}.jpg`,
    };
  });

  const COMICS = [
    { src: './assets/comic-fruit-storage.jpg', titleKey: 'comic01Title', download: 'shixiaojia-comic-01.jpg' },
    { src: './assets/comic-sleep.jpg', titleKey: 'comic02Title', download: 'shixiaojia-comic-02.jpg' },
  ];

  const PROP_QUOTE_KEYS = ['propQuote0', 'propQuote1', 'propQuote2', 'propQuote3'];
  const MERCH_ITEMS = [
    { src: './assets/showcase/merch-ceramic-jar.jpg', titleKey: 'merch1Title', download: 'shixiaojia-merch-ceramic-jar.jpg' },
    { src: './assets/showcase/merch-windchime.jpg', titleKey: 'merch2Title', download: 'shixiaojia-merch-windchime.jpg' },
  ];

  let speechIndex = 0;
  let propQuoteIdx = 0;
  let activeTab = 'character';
  let activeApp = 'menu';
  let lbItems = [];
  let lbIdx = 0;
  let lbLabelKey = 'btnSaveImg';

  function renderPropQuote(animate) {
    const qEl = document.getElementById('propQuoteText');
    const cEl = document.getElementById('propQuoteCount');
    const stageBtn = document.getElementById('propStageBtn');
    const bubbleBox = document.getElementById('propBubbleBox');
    const safeIdx = propQuoteIdx % PROP_QUOTE_KEYS.length;
    if (qEl) qEl.textContent = t(PROP_QUOTE_KEYS[safeIdx]);
    if (cEl) cEl.textContent = `${safeIdx + 1} / ${PROP_QUOTE_KEYS.length}`;
    if (animate) {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        [stageBtn, bubbleBox].forEach((node) => {
          if (!node) return;
          node.classList.remove('is-pop');
          void node.offsetWidth;
          node.classList.add('is-pop');
        });
      }
    }
  }

  function t(key) {
    return window.SHIXIAOJIA_I18N ? window.SHIXIAOJIA_I18N.t(key) : key;
  }

  function currentLang() {
    return window.SHIXIAOJIA_I18N ? window.SHIXIAOJIA_I18N.getLang() : 'zh';
  }

  function syncIframeLang(frame) {
    if (!frame || !frame.contentWindow) return;
    try {
      frame.contentWindow.postMessage({ type: 'sxj-lang', lang: currentLang() }, '*');
    } catch (_) {}
  }

  function pauseGameFrame() {
    const gf = document.getElementById('gameFrame');
    if (gf && gf.contentWindow) {
      try {
        gf.contentWindow.postMessage('pause-game', '*');
      } catch (_) {}
    }
  }

  function refreshAppStats() {
    let best = 0;
    try {
      best = Number(localStorage.getItem('sxjBest')) || 0;
    } catch (_) {}
    const gameStat = document.getElementById('appGameStat');
    if (gameStat) {
      gameStat.textContent = `${t('statBestPrefix')} ${best} ${t('statScoreUnit')}`;
    }

    let diaryCount = 0;
    try {
      const raw = JSON.parse(localStorage.getItem('shixiaojia-diary-v1') || '[]');
      if (Array.isArray(raw)) diaryCount = raw.length;
    } catch (_) {}
    const diaryStat = document.getElementById('appDiaryStat');
    if (diaryStat) {
      diaryStat.textContent = `${t('statDiaryPrefix')} ${diaryCount} ${t('statDiaryUnit')}`;
    }
  }

  function openApp(mode, presetMood) {
    activeApp = mode;
    const menu = document.getElementById('appMenu');
    const runner = document.getElementById('appRunnerWrap');
    const gameWrap = document.getElementById('gameWrap');
    const diaryWrap = document.getElementById('diaryWrap');
    const gameFrame = document.getElementById('gameFrame');
    const diaryFrame = document.getElementById('diaryFrame');
    const launchGame = document.getElementById('launchGameBtn');

    if (mode === 'menu') {
      pauseGameFrame();
      if (menu) menu.hidden = false;
      if (runner) runner.hidden = true;
      if (gameWrap) gameWrap.hidden = true;
      if (diaryWrap) diaryWrap.hidden = true;
      refreshAppStats();
      return;
    }

    if (menu) menu.hidden = true;
    if (runner) runner.hidden = false;

    if (mode === 'game') {
      if (gameWrap) gameWrap.hidden = false;
      if (diaryWrap) diaryWrap.hidden = true;
      if (gameFrame && launchGame && !gameFrame.hasAttribute('src')) {
        gameFrame.src = launchGame.href;
      } else {
        syncIframeLang(gameFrame);
      }
    } else if (mode === 'diary') {
      pauseGameFrame();
      if (gameWrap) gameWrap.hidden = true;
      if (diaryWrap) diaryWrap.hidden = false;
      const targetSrc = typeof presetMood === 'number' ? `./diary.html?v=1&mood=${presetMood}` : './diary.html?v=1';
      if (diaryFrame) {
        if (diaryFrame.getAttribute('src') !== targetSrc) {
          diaryFrame.setAttribute('src', targetSrc);
        } else {
          syncIframeLang(diaryFrame);
        }
      }
    }
  }

  function showTab(name, scrollToTabs) {
    activeTab = name;
    if (name !== 'app') {
      openApp('menu');
    }
    if (name !== 'video') {
      const vid = document.getElementById('mainVideo');
      if (vid && !vid.paused) vid.pause();
    }

    document.querySelectorAll('.sxj-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `panel-${name}`);
    });
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      const match = btn.getAttribute('data-tab') === name;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-selected', String(match));
    });

    if (scrollToTabs) {
      const bar = document.querySelector('.sxj-tabs');
      if (bar) {
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        bar.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }

  function renderStickers() {
    const grid = document.getElementById('stickerGrid');
    if (!grid) return;
    grid.innerHTML = '';
    STICKERS.forEach((st, idx) => {
      const label = t(st.key);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sxj-sticker-tile';
      btn.innerHTML = `<img src="${st.src}" alt="${label}" loading="lazy" /><span>${label}</span>`;
      btn.addEventListener('click', () => {
        openLightbox(
          STICKERS.map((item) => ({
            src: item.src,
            title: `${t('nb_sugarapple')} · ${t(item.key)}`,
            download: item.download,
          })),
          idx,
          'btnSaveSticker'
        );
      });
      grid.appendChild(btn);
    });
  }

  function switchExprMode(mode) {
    document.querySelectorAll('[data-expr-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-expr-mode') === mode);
    });
    const gWrap = document.getElementById('exprGridWrap');
    const sWrap = document.getElementById('exprSheetWrap');
    if (gWrap) gWrap.hidden = mode !== 'grid';
    if (sWrap) sWrap.hidden = mode !== 'sheet';
  }

  function renderLightbox() {
    if (!lbItems.length) return;
    const item = lbItems[lbIdx];
    const img = document.getElementById('lightboxImg');
    const title = document.getElementById('lightboxTitle');
    const counter = document.getElementById('lightboxCounter');
    const dl = document.getElementById('lightboxDownloadBtn');
    const dlLabel = document.getElementById('lightboxDownloadLabel');
    const prev = document.getElementById('lightboxPrevBtn');
    const next = document.getElementById('lightboxNextBtn');

    if (img) {
      img.src = item.src;
      img.alt = item.title;
    }
    if (title) title.textContent = item.title;
    if (counter) counter.textContent = lbItems.length > 1 ? `${lbIdx + 1} / ${lbItems.length}` : '';
    if (dl) {
      dl.href = item.src;
      dl.setAttribute('download', item.download);
    }
    if (dlLabel) dlLabel.textContent = t(lbLabelKey);
    if (prev) prev.hidden = lbItems.length <= 1;
    if (next) next.hidden = lbItems.length <= 1;
  }

  function openLightbox(items, startIdx, downloadLabelKey) {
    lbItems = items;
    lbIdx = startIdx || 0;
    lbLabelKey = downloadLabelKey || 'btnSaveImg';
    renderLightbox();
    const modal = document.getElementById('lightboxModal');
    if (modal) modal.classList.add('is-open');
  }

  function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (modal) modal.classList.remove('is-open');
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.title = t('pageTitle');
    renderStickers();
    renderPropQuote(false);
    refreshAppStats();

    // 道具点击回声气泡彩蛋 + 大图/周边概念灯箱
    const triggerProp = () => {
      propQuoteIdx = (propQuoteIdx + 1) % PROP_QUOTE_KEYS.length;
      renderPropQuote(true);
    };
    const propStageBtn = document.getElementById('propStageBtn');
    const propPokeBtn = document.getElementById('propPokeBtn');
    const propZoomBtn = document.getElementById('propZoomBtn');
    if (propStageBtn) propStageBtn.addEventListener('click', triggerProp);
    if (propPokeBtn) propPokeBtn.addEventListener('click', triggerProp);
    if (propZoomBtn) {
      propZoomBtn.addEventListener('click', () => {
        openLightbox(
          [{
            src: './assets/showcase/prop-satchel.jpg?v=2',
            title: `${t('propTitle')} · ${t('propBadge')}`,
            titleFn: () => `${t('propTitle')} · ${t('propBadge')}`,
            download: 'shixiaojia-prop-satchel.jpg',
          }],
          0,
          'saveConceptBtn'
        );
      });
    }
    document.querySelectorAll('[data-open-merch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-open-merch')) || 0;
        openLightbox(
          MERCH_ITEMS.map((m) => ({
            src: m.src,
            title: `${t(m.titleKey)} · ${t('merchNonCommPill')}`,
            titleFn: () => `${t(m.titleKey)} · ${t('merchNonCommPill')}`,
            download: m.download,
          })),
          idx,
          'saveConceptBtn'
        );
      });
    });

    // 拍拍小迦切换台词与弹跳
    const charBtn = document.getElementById('heroCharBtn');
    const speechEl = document.getElementById('heroSpeech');
    if (charBtn && speechEl) {
      charBtn.addEventListener('click', () => {
        speechIndex = (speechIndex + 1) % SPEECH_KEYS.length;
        speechEl.textContent = t(SPEECH_KEYS[speechIndex]);
        charBtn.classList.remove('is-bouncing');
        void charBtn.offsetWidth;
        charBtn.classList.add('is-bouncing');
      });
    }

    // 顶栏/Hero/卡片跳转标签
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => showTab(btn.getAttribute('data-tab'), false));
    });
    document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => showTab(btn.getAttribute('data-jump-tab'), true));
    });

    // 表情视图切换 + 合集放大
    document.querySelectorAll('[data-expr-mode]').forEach((btn) => {
      btn.addEventListener('click', () => switchExprMode(btn.getAttribute('data-expr-mode')));
    });

    const openSheet = () => {
      openLightbox(
        [{ src: './assets/stickers24.jpg', title: t('exprViewSheet'), download: 'shixiaojia-stickers-24.jpg' }],
        0,
        'btnSaveImg'
      );
    };
    const sheetImg = document.getElementById('sheetFullImg');
    const sheetZoom = document.getElementById('sheetZoomBtn');
    if (sheetImg) sheetImg.addEventListener('click', openSheet);
    if (sheetZoom) sheetZoom.addEventListener('click', openSheet);

    // 角色海报放大
    const posterBtn = document.getElementById('posterZoomBtn');
    if (posterBtn) {
      posterBtn.addEventListener('click', () => {
        openLightbox(
          [{ src: './assets/character-poster.jpg', title: t('posterLabel'), download: 'shixiaojia-poster.jpg' }],
          0,
          'btnSaveImg'
        );
      });
    }

    // 漫画放大
    document.querySelectorAll('[data-open-comic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-open-comic')) || 0;
        openLightbox(
          COMICS.map((c) => ({ src: c.src, title: t(c.titleKey), download: c.download })),
          idx,
          'btnSaveImg'
        );
      });
    });

    // 应用启动与返回
    const launchGame = document.getElementById('launchGameBtn');
    const launchDiary = document.getElementById('launchDiaryBtn');
    const appBack = document.getElementById('appBackBtn');
    if (launchGame) launchGame.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (location.hash !== '#panel-app') history.replaceState(history.state, '', '#panel-app');
      if (matchMedia('(max-width: 860px), (pointer: coarse)').matches) return;
      event.preventDefault();
      openApp('game');
      appBack?.focus({ preventScroll: true });
      appBack?.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
    if (launchDiary) launchDiary.addEventListener('click', () => openApp('diary'));
    if (appBack) appBack.addEventListener('click', () => {
      const opener = activeApp === 'game' ? launchGame : launchDiary;
      openApp('menu');
      opener?.focus();
    });
    if (location.hash === '#panel-app') {
      showTab('app', false);
      if (performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
        document.getElementById('panel-app')?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    }

    const gameFrame = document.getElementById('gameFrame');
    const diaryFrame = document.getElementById('diaryFrame');
    if (gameFrame) gameFrame.addEventListener('load', () => syncIframeLang(gameFrame));
    if (diaryFrame) diaryFrame.addEventListener('load', () => syncIframeLang(diaryFrame));

    // 接收子应用返回或数据变更通知
    window.addEventListener('message', (e) => {
      if (e.data === 'return-home') {
        const opener = activeApp === 'game' ? launchGame : launchDiary;
        openApp('menu');
        opener?.focus();
      } else if (e.data === 'sxj-stats-updated') {
        refreshAppStats();
      }
    });

    // 灯箱交互
    const modal = document.getElementById('lightboxModal');
    const lbClose = document.getElementById('lightboxCloseBtn');
    const lbPrev = document.getElementById('lightboxPrevBtn');
    const lbNext = document.getElementById('lightboxNextBtn');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeLightbox(); });
    if (lbPrev) {
      lbPrev.addEventListener('click', () => {
        lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
        renderLightbox();
      });
    }
    if (lbNext) {
      lbNext.addEventListener('click', () => {
        lbIdx = (lbIdx + 1) % lbItems.length;
        renderLightbox();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (!modal || !modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft' && lbItems.length > 1) {
        lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length;
        renderLightbox();
      } else if (e.key === 'ArrowRight' && lbItems.length > 1) {
        lbIdx = (lbIdx + 1) % lbItems.length;
        renderLightbox();
      }
    });

    // 双语切换实时同步所有动态区域与子应用
    window.addEventListener('sxj:langchange', () => {
      document.title = t('pageTitle');
      if (speechEl) speechEl.textContent = t(SPEECH_KEYS[speechIndex]);
      renderStickers();
      renderPropQuote(false);
      refreshAppStats();
      syncIframeLang(gameFrame);
      syncIframeLang(diaryFrame);
      if (modal && modal.classList.contains('is-open')) {
        if (lbItems.length) {
          lbItems.forEach((it) => {
            if (typeof it.titleFn === 'function') it.title = it.titleFn();
          });
          renderLightbox();
        }
        const dlLabel = document.getElementById('lightboxDownloadLabel');
        if (dlLabel) dlLabel.textContent = t(lbLabelKey);
      }
    });
  });
})();
