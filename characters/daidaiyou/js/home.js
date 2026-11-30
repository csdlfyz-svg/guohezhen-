/* 呆呆柚的房间主页交互：展台拍拍互动、5 标签切换、留一件小事、迷你剧场与 PWA */
(function () {
  'use strict';

  const GUESTBOOK_KEY = 'daidaiyou_guestbook_v1';

  const EXPRESSIONS = {
    idle: './assets/expressions/idle.png',
    happy: './assets/expressions/happy.png',
    proud: './assets/expressions/proud.png',
    sad: './assets/expressions/sad.png',
    surprised: './assets/expressions/surprised.png',
    sleep: './assets/expressions/sleep.png'
  };

  const STATES = {
    default: { img: 'idle', speechKey: 'heroDefaultBubble', anim: '', pillKey: '' },
    think: { img: 'idle', speechKey: 'speechThink', anim: 'anim-wave', pillKey: '' },
    yuzu: { img: 'happy', speechKey: 'speechYuzu', anim: 'anim-bounce', pillKey: 'leafPerkBadge', stars: true },
    snack: { img: 'sad', speechKey: 'speechSnack', anim: 'anim-bounce', pillKey: 'snackOfferBadge' },
    goodnight: { img: 'sleep', speechKey: 'speechGoodnight', anim: 'anim-wave', pillKey: '' },
    proud: { img: 'proud', speechKey: 'speechProud', anim: 'anim-jump', pillKey: 'leafPerkBadge', stars: true },
    surprised: { img: 'surprised', speechKey: 'speechSurprised', anim: 'anim-wave', pillKey: '' }
  };

  const POKE_CYCLE = ['yuzu', 'snack', 'proud', 'think', 'goodnight', 'surprised'];
  let pokeIdx = 0;
  let currentStageKey = 'default';
  let deferredPrompt = null;

  function t(key) {
    return window.DAIDAIYOU_I18N ? window.DAIDAIYOU_I18N.t(key) : key;
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function spawnStars() {
    const container = document.getElementById('heroStarBurst');
    if (!container || prefersReducedMotion()) return;
    container.innerHTML = '';
    const symbols = ['✨', '🍋', '🌿', '⭐', '💛', '✨', '🌿', '⭐'];
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8;
      const dist = 68 + (i % 2) * 18;
      const sp = document.createElement('span');
      sp.className = 'star-particle';
      sp.textContent = symbols[i];
      sp.style.setProperty('--tx', `${Math.round(Math.cos(a) * dist)}px`);
      sp.style.setProperty('--ty', `${Math.round(Math.sin(a) * dist)}px`);
      container.appendChild(sp);
    }
    setTimeout(() => { container.innerHTML = ''; }, 780);
  }

  function setStage(key) {
    const cfg = STATES[key] || STATES.default;
    currentStageKey = key;
    const imgEl = document.getElementById('heroCharImg');
    const speechEl = document.getElementById('heroSpeech');
    const floatEl = document.getElementById('heroStatusFloat');

    if (imgEl) {
      imgEl.src = EXPRESSIONS[cfg.img];
      imgEl.classList.remove('anim-bounce', 'anim-jump', 'anim-wave');
      if (cfg.anim && !prefersReducedMotion()) {
        void imgEl.offsetWidth;
        imgEl.classList.add(cfg.anim);
      }
    }
    if (speechEl) {
      speechEl.textContent = t(cfg.speechKey);
    }
    if (floatEl) {
      if (cfg.pillKey) {
        floatEl.textContent = t(cfg.pillKey);
        floatEl.classList.add('show');
      } else {
        floatEl.classList.remove('show');
      }
    }
    if (cfg.stars) spawnStars();

    document.querySelectorAll('[data-nook-act]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-nook-act') === key);
    });
  }

  function triggerPoke() {
    const nextKey = POKE_CYCLE[pokeIdx % POKE_CYCLE.length];
    pokeIdx += 1;
    setStage(nextKey);
  }

  function activateTab(tabName) {
    document.querySelectorAll('[data-room-tab]').forEach((btn) => {
      const isActive = btn.getAttribute('data-room-tab') === tabName;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.hidden = panel.id !== `panel-${tabName}`;
    });
    if (tabName !== 'video') {
      document.querySelectorAll('.short-video-el').forEach((vid) => {
        if (!vid.paused) vid.pause();
      });
    }
  }

  function refreshHomeStats() {
    const now = new Date();
    const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-`;
    let monthCount = 0;

    try {
      const rawA = localStorage.getItem('daidaiyou_goodnight_v1');
      if (rawA) {
        const parsed = JSON.parse(rawA);
        if (parsed && parsed.entries) {
          monthCount = Object.keys(parsed.entries).filter((k) => k.startsWith(monthPrefix)).length;
        }
      }
    } catch (_) {}

    const statA = document.getElementById('homeAppAStat');
    const progA = document.getElementById('homeAppAProgress');
    if (statA) statA.textContent = `${t('statMonthLabel')} ${monthCount} / 10 ${t('statDaysUnit')}`;
    if (progA) {
      progA.style.width = `${Math.min(100, Math.round((monthCount / 10) * 100))}%`;
    }

    let bestScore = 0;
    try {
      const rawB = localStorage.getItem('daidaiyou_snackgame_v1');
      if (rawB) {
        const parsed = JSON.parse(rawB);
        if (parsed && typeof parsed.bestScore === 'number') bestScore = parsed.bestScore;
      }
    } catch (_) {}

    const statB = document.getElementById('homeAppBStat');
    const progB = document.getElementById('homeAppBProgress');
    if (statB) statB.textContent = `🏆 ${t('statBestPrefix')} ${bestScore} ${t('statScoreUnit')}`;
    if (progB) {
      progB.style.width = `${Math.min(100, Math.round((bestScore / 25) * 100))}%`;
    }
  }

  function loadNotes() {
    try {
      const raw = localStorage.getItem(GUESTBOOK_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveNotes(list) {
    try {
      localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(list.slice(0, 20)));
    } catch (_) {}
  }

  function renderGuestbook() {
    const listEl = document.getElementById('guestbookList');
    if (!listEl) return;
    const notes = loadNotes();
    if (!notes.length) {
      listEl.innerHTML = `<div class="guestbook-item" style="color: var(--text-muted);">${t('guestbookEmpty')}</div>`;
      return;
    }
    listEl.innerHTML = notes
      .map((item) => {
        const safeText = String(item.text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        return `<div class="guestbook-item"><div>📝 ${safeText}</div><div class="guestbook-item-reply">🍋 ${t('guestbookReply')}</div></div>`;
      })
      .join('');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function syncShortVideosLang() {
    const lang = window.DAIDAIYOU_I18N ? window.DAIDAIYOU_I18N.getLang() : 'zh';
    const suf = lang === 'ko' ? 'ko' : 'zh';
    const configs = [
      { vidId: 'shortVideo1', dlId: 'short1HdLink', web: `./assets/media/short01-${suf}-web.mp4`, hd: `./shorts-export/daidaiyou-short01-${suf}.mp4`, name: `daidaiyou-short01-${suf}.mp4` },
      { vidId: 'shortVideo2', dlId: 'short2HdLink', web: `./assets/media/short02-${suf}-web.mp4`, hd: `./shorts-export/daidaiyou-short02-${suf}.mp4`, name: `daidaiyou-short02-${suf}.mp4` }
    ];
    configs.forEach((c) => {
      const vid = document.getElementById(c.vidId);
      if (vid) {
        const wasPlaying = !vid.paused;
        const curSrc = vid.getAttribute('data-current-src');
        if (curSrc !== c.web) {
          vid.setAttribute('data-current-src', c.web);
          vid.src = c.web;
          vid.load();
          if (wasPlaying) vid.play().catch(() => {});
        }
      }
      const dl = document.getElementById(c.dlId);
      if (dl) {
        dl.href = c.hd;
        dl.setAttribute('download', c.name);
      }
    });
  }

  function setupPWA() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    }
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
    });
    const installBtn = document.getElementById('pwaInstallBtn');
    const pwaModal = document.getElementById('pwaModal');
    const pwaClose = document.getElementById('pwaModalClose');

    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
          deferredPrompt = null;
        } else if (pwaModal) {
          pwaModal.classList.add('open');
        }
      });
    }
    if (pwaClose && pwaModal) {
      pwaClose.addEventListener('click', () => pwaModal.classList.remove('open'));
      pwaModal.addEventListener('click', (e) => { if (e.target === pwaModal) pwaModal.classList.remove('open'); });
    }
  }

  const STICKERS = Array.from({ length: 20 }, (_, i) => {
    const num = String(i + 1).padStart(2, '0');
    return {
      src: `./assets/stickers/sticker-${num}.png`,
      key: `st${num}`,
      download: `daidaiyou-sticker-${num}.png`
    };
  });

  const COMICS = [
    { src: './assets/comics/comic-01.jpg', titleKey: 'comicEp1Title', download: 'daidaiyou-comic-01.jpg' },
    { src: './assets/comics/comic-02.jpg', titleKey: 'comicEp2Title', download: 'daidaiyou-comic-02.jpg' }
  ];

  const PROP_QUOTE_KEYS = ['propQuote0', 'propQuote1', 'propQuote2', 'propQuote3'];
  const MERCH_ITEMS = [
    { src: './assets/showcase/merch-hourglass.jpg', titleKey: 'merch1Title', download: 'daidaiyou-merch-hourglass.jpg' },
    { src: './assets/showcase/merch-brooch.jpg', titleKey: 'merch2Title', download: 'daidaiyou-merch-brooch.jpg' }
  ];

  let lightboxItems = [];
  let lightboxIndex = 0;
  let propQuoteIndex = 0;

  function renderPropQuote(animate) {
    const qEl = document.getElementById('propQuoteText');
    const cEl = document.getElementById('propQuoteCount');
    const stageBtn = document.getElementById('propStageBtn');
    const bubbleBox = document.getElementById('propBubbleBox');
    const safeIdx = propQuoteIndex % PROP_QUOTE_KEYS.length;
    if (qEl) qEl.textContent = t(PROP_QUOTE_KEYS[safeIdx]);
    if (cEl) cEl.textContent = `${safeIdx + 1} / ${PROP_QUOTE_KEYS.length}`;
    if (animate && !prefersReducedMotion()) {
      [stageBtn, bubbleBox].forEach((node) => {
        if (!node) return;
        node.classList.remove('is-pop');
        void node.offsetWidth;
        node.classList.add('is-pop');
      });
    }
  }

  function renderStickers() {
    const grid = document.getElementById('stickerGrid');
    if (!grid) return;
    grid.innerHTML = '';
    STICKERS.forEach((st, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-card';
      btn.innerHTML = `<img src="${st.src}" alt="${t(st.key)}" loading="lazy" /><span class="sticker-label">${t(st.key)}</span>`;
      btn.addEventListener('click', () => {
        openLightbox(
          STICKERS.map((s) => ({ src: s.src, title: `${t('charName')} · ${t(s.key)}`, download: s.download })),
          idx
        );
      });
      grid.appendChild(btn);
    });
  }

  function switchExprView(view) {
    document.querySelectorAll('[data-expr-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-expr-view') === view);
    });
    const vStickers = document.getElementById('exprViewStickers');
    const vSheet = document.getElementById('exprViewSheet');
    const v3d = document.getElementById('exprView3d');
    if (vStickers) vStickers.hidden = view !== 'stickers';
    if (vSheet) vSheet.hidden = view !== 'sheet';
    if (v3d) v3d.hidden = view !== '3d';
  }

  function renderLightbox() {
    if (!lightboxItems.length) return;
    const item = lightboxItems[lightboxIndex];
    const img = document.getElementById('lightboxImg');
    const title = document.getElementById('lightboxTitle');
    const counter = document.getElementById('lightboxCounter');
    const dl = document.getElementById('lightboxDownloadBtn');
    const prev = document.getElementById('lightboxPrevBtn');
    const next = document.getElementById('lightboxNextBtn');

    if (img) { img.src = item.src; img.alt = item.title; }
    if (title) title.textContent = item.title;
    if (counter) counter.textContent = lightboxItems.length > 1 ? `${lightboxIndex + 1} / ${lightboxItems.length}` : '';
    if (dl) { dl.href = item.src; dl.setAttribute('download', item.download); }
    if (prev) prev.hidden = lightboxItems.length <= 1;
    if (next) next.hidden = lightboxItems.length <= 1;
  }

  function openLightbox(items, startIdx) {
    lightboxItems = items;
    lightboxIndex = startIdx || 0;
    renderLightbox();
    const lb = document.getElementById('mediaLightbox');
    if (lb) lb.classList.add('open');
  }

  function closeLightbox() {
    const lb = document.getElementById('mediaLightbox');
    if (lb) lb.classList.remove('open');
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.title = t('homePageTitle');
    renderStickers();
    renderPropQuote(false);

    const triggerProp = () => {
      propQuoteIndex = (propQuoteIndex + 1) % PROP_QUOTE_KEYS.length;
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
          [{ src: './assets/showcase/prop-yuzu-snack.jpg?v=3', title: `${t('charName')} · ${t('propTitle')}`, download: 'daidaiyou-prop-yuzu-snack.jpg', titleFn: () => `${t('charName')} · ${t('propTitle')}` }],
          0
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
            download: m.download
          })),
          idx
        );
      });
    });

    document.querySelectorAll('[data-expr-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchExprView(btn.getAttribute('data-expr-view')));
    });

    const openSheetLightbox = () => {
      openLightbox(
        [{ src: './assets/stickers/sheet-20.jpg', title: `${t('charName')} · ${t('exprSubSheet')}`, download: 'daidaiyou-stickers-20.jpg' }],
        0
      );
    };
    const sheetImg = document.getElementById('sheetFullImg');
    const sheetZoom = document.getElementById('sheetZoomBtn');
    if (sheetImg) sheetImg.addEventListener('click', openSheetLightbox);
    if (sheetZoom) sheetZoom.addEventListener('click', openSheetLightbox);

    document.querySelectorAll('[data-open-comic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-open-comic')) || 0;
        openLightbox(
          COMICS.map((c) => ({ src: c.src, title: t(c.titleKey), download: c.download })),
          idx
        );
      });
    });

    const lb = document.getElementById('mediaLightbox');
    const lbClose = document.getElementById('lightboxCloseBtn');
    const lbPrev = document.getElementById('lightboxPrevBtn');
    const lbNext = document.getElementById('lightboxNextBtn');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
    if (lbPrev) {
      lbPrev.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightbox();
      });
    }
    if (lbNext) {
      lbNext.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        renderLightbox();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['mediaLightbox', 'guestbookModal', 'townModal', 'pwaModal'].forEach((id) => {
          const modal = document.getElementById(id);
          if (modal && modal.classList.contains('open')) modal.classList.remove('open');
        });
        return;
      }
      if (!lb || !lb.classList.contains('open')) return;
      if (e.key === 'ArrowLeft' && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightbox();
      } else if (e.key === 'ArrowRight' && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        renderLightbox();
      }
    });

    const pokeBtn = document.getElementById('pokeBtn');
    const heroWrap = document.getElementById('heroCharWrap');

    if (pokeBtn) pokeBtn.addEventListener('click', triggerPoke);
    document.querySelectorAll('[data-nook-act]').forEach((btn) => {
      btn.addEventListener('click', () => setStage(btn.getAttribute('data-nook-act')));
    });
    if (heroWrap) {
      heroWrap.addEventListener('click', triggerPoke);
      heroWrap.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerPoke();
        }
      });
    }

    document.querySelectorAll('[data-room-tab]').forEach((btn) => {
      btn.addEventListener('click', () => activateTab(btn.getAttribute('data-room-tab')));
    });

    document.querySelectorAll('.exp-card[data-preview]').forEach((card) => {
      card.addEventListener('click', () => {
        setStage(card.getAttribute('data-preview'));
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      });
    });

    // 同步双语短视频源
    syncShortVideosLang();

    const gbModal = document.getElementById('guestbookModal');
    const gbInput = document.getElementById('guestbookInput');
    const gbSend = document.getElementById('guestbookSubmitBtn');
    const gbClose = document.getElementById('guestbookCloseBtn');

    document.querySelectorAll('[data-open-guestbook]').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderGuestbook();
        gbModal.classList.add('open');
      });
    });
    if (gbClose) gbClose.addEventListener('click', () => gbModal.classList.remove('open'));
    if (gbModal) gbModal.addEventListener('click', (e) => { if (e.target === gbModal) gbModal.classList.remove('open'); });
    if (gbSend) {
      gbSend.addEventListener('click', () => {
        const val = (gbInput.value || '').trim();
        if (!val) return;
        const notes = loadNotes();
        notes.unshift({ text: val, at: Date.now() });
        saveNotes(notes);
        gbInput.value = '';
        renderGuestbook();
        setStage('snack');
        showToast(t('guestbookReply'));
      });
    }

    const townBtn = document.getElementById('townBackBtn');
    const townModal = document.getElementById('townModal');
    const townClose = document.getElementById('townModalClose');
    if (townBtn) {
      // 智能适配主站嵌套深度：
      // - 位于 /characters/daidaiyou/（两级目录）：保持默认 ../../index.html 返回主站
      // - 位于 /daidaiyou/（一级目录）：自动改为 ../index.html 返回主站
      // - 独立部署在根目录 / 时：点击打开果核镇介绍弹窗
      const dirSegs = location.pathname.replace(/\/[^/]*$/, '').split('/').filter(Boolean);
      if (dirSegs.length === 0) {
        townBtn.addEventListener('click', (e) => {
          e.preventDefault();
          if (townModal) townModal.classList.add('open');
        });
      } else if (dirSegs.length === 1) {
        townBtn.setAttribute('href', '../index.html');
      }
    }
    if (townClose && townModal) townClose.addEventListener('click', () => townModal.classList.remove('open'));
    if (townModal) townModal.addEventListener('click', (e) => { if (e.target === townModal) townModal.classList.remove('open'); });

    setStage('default');
    refreshHomeStats();
    setupPWA();

    window.addEventListener('pageshow', () => {
      refreshHomeStats();
      setStage(currentStageKey);
      syncShortVideosLang();
    });

    window.addEventListener('daidaiyou:langchange', () => {
      document.title = t('homePageTitle');
      setStage(currentStageKey);
      refreshHomeStats();
      renderStickers();
      renderPropQuote(false);
      syncShortVideosLang();
      if (lb && lb.classList.contains('open') && lightboxItems.length) {
        lightboxItems.forEach((it) => {
          if (typeof it.titleFn === 'function') it.title = it.titleFn();
        });
        renderLightbox();
      }
      if (gbModal && gbModal.classList.contains('open')) renderGuestbook();
    });
  });
})();
