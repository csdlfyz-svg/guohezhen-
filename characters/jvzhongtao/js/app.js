(() => {
  const DATA = window.PEACH_DATA;
  const LANG_SESSION_KEY = 'guohe_lang_v1';
  const LANG_LOCAL_KEY = 'peachLang';
  const MASCOT_HIDE_KEY = 'peachMascotHidden';

  function readSavedLang() {
    try {
      const s = sessionStorage.getItem(LANG_SESSION_KEY);
      if (s === 'zh' || s === 'ko') return s;
    } catch (_) {}
    try {
      const l = localStorage.getItem(LANG_LOCAL_KEY);
      if (l === 'zh' || l === 'ko') return l;
    } catch (_) {}
    return 'zh';
  }

  function persistLang(next) {
    try { sessionStorage.setItem(LANG_SESSION_KEY, next); } catch (_) {}
    try { localStorage.setItem(LANG_LOCAL_KEY, next); } catch (_) {}
  }

  let lang = readSavedLang();
  persistLang(lang);

  let quoteIndex = 0;
  let propQuoteIdx = 0;
  let currentStickerIdx = 0;
  let comicModalMode = 'comic';
  let currentComicIdx = 0;
  let currentMerchIdx = 0;
  let currentVideoIdx = -1;
  let currentAppKind = '';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function t(key) {
    return DATA.i18n[lang][key];
  }

  function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }

  function getTimeTag() {
    const h = new Date().getHours();
    if (h < 11) return t('morningTag');
    if (h < 18) return t('afternoonTag');
    return t('eveningTag');
  }

  function notifyIframeLang() {
    const iframe = $('#appIframe');
    if (iframe && iframe.contentWindow && iframe.src && iframe.src !== 'about:blank') {
      try {
        iframe.contentWindow.postMessage({ type: 'peachLangChanged', lang }, '*');
      } catch (_) {}
    }
  }

  function renderI18n() {
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'zh-CN';
    document.title = t('pageTitle');

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (DATA.i18n[lang][key] !== undefined) {
        el.textContent = DATA.i18n[lang][key];
      }
    });

    $$('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (DATA.i18n[lang][key] !== undefined) {
        el.setAttribute('aria-label', DATA.i18n[lang][key]);
      }
    });

    $('#heroTimeTag').textContent = getTimeTag();
    $('#heroQuote').textContent = DATA.i18n[lang].quotes[quoteIndex % DATA.i18n[lang].quotes.length];

    // Tags on app cards
    $('#diaryTags').innerHTML = t('diaryTags')
      .map((s) => `<span class="feature-tag">${escapeHtml(s)}</span>`)
      .join('');
    $('#diffTags').innerHTML = t('diffTags')
      .map((s) => `<span class="feature-tag">${escapeHtml(s)}</span>`)
      .join('');

    // Language switch buttons
    $$('.lang-opt').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Mascot hide button
    const hidden = $('#miniMascot').classList.contains('hidden');
    $('#btnHideMascot').textContent = hidden ? t('showMascot') : t('hideMascot');

    renderCharacterProfile();
    renderStickers();
    renderVideos();
    renderComics();
    renderPropQuote(false);
    syncDiaryStatus();
    syncDiffStatus();
    refreshOpenModalText();
    notifyIframeLang();
  }

  function renderPropQuote(animate) {
    const quotes = DATA.i18n[lang].propQuotes || [];
    if (!quotes.length) return;
    const safeIdx = propQuoteIdx % quotes.length;
    const qEl = $('#propQuoteText');
    const cEl = $('#propQuoteCount');
    if (qEl) qEl.textContent = quotes[safeIdx];
    if (cEl) cEl.textContent = `${safeIdx + 1} / ${quotes.length}`;
    if (animate) {
      [$('#propStageBtn'), $('#propBubbleBox')].forEach((node) => {
        if (!node) return;
        node.classList.remove('is-pop');
        void node.offsetWidth;
        node.classList.add('is-pop');
      });
    }
  }

  function refreshOpenModalText() {
    if ($('#stickerModal').classList.contains('open')) {
      showStickerAt(currentStickerIdx);
    }
    if ($('#comicModal').classList.contains('open')) {
      if (comicModalMode === 'sheet') {
        $('#comicModalTitle').textContent = t('charName');
      } else if (comicModalMode === 'prop') {
        openPropLightbox();
      } else if (comicModalMode === 'merch') {
        showMerchAt(currentMerchIdx);
      } else {
        showComicAt(currentComicIdx);
      }
    }
    if ($('#videoModal').classList.contains('open') && currentVideoIdx >= 0) {
      const v = DATA.videos[currentVideoIdx];
      if (v) $('#videoModalTitle').textContent = lang === 'ko' ? v.koTitle : v.zhTitle;
    }
    if ($('#appModal').classList.contains('open') && currentAppKind) {
      $('#appModalTitle').textContent = currentAppKind === 'diary' ? t('diaryTitle') : t('diffTitle');
    }
  }

  function syncDiffStatus() {
    let best = 0;
    try { best = Number(localStorage.getItem('peachDiffBestTime') || 0); } catch (_) {}
    const el = $('#diffStatus');
    if (!el) return;
    if (best > 0) {
      el.textContent = lang === 'ko' ? `최고 기록 ${best}초` : `最佳用时 ${best} 秒`;
    } else {
      el.textContent = t('diffStatusReady');
    }
  }

  function syncDiaryStatus() {
    let pct = 0;
    let cups = 0;
    try {
      const raw = localStorage.getItem('peachHealth');
      if (raw) {
        const all = JSON.parse(raw);
        const d = new Date();
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const cur = all[key] || {};
        cups = typeof cur.waterCups === 'number' ? cur.waterCups : (cur.water ? 8 : 0);
        pct = Math.round(
          (cur.sport ? 25 : 0) +
          (Math.min(8, Math.max(0, cups)) / 8) * 25 +
          (cur.sleep ? 25 : 0) +
          (cur.meals ? 25 : 0)
        );
      }
    } catch (_) {}
    $('#diaryStatus').textContent = lang === 'ko' ? `오늘 ${pct}% 완료` : `今日完成 ${pct}%`;
    $('#diaryProgressBar').style.width = `${pct}%`;
  }

  function renderCharacterProfile() {
    $('#charName').textContent = t('charName');
    $('#charBio').textContent = t('charBio');
    $('#charMotto').textContent = t('charMotto');

    const facts = t('charFacts') || [];
    $('#charFactsList').innerHTML = facts
      .map(
        (item) => `
      <div class="char-fact-item">
        <span class="char-fact-label">${escapeHtml(item.label)}</span>
        <span class="char-fact-value">${escapeHtml(item.value)}</span>
      </div>`
      )
      .join('');

    const stats = t('charStats') || [];
    $('#charStatsList').innerHTML = stats
      .map(
        (s) => `
      <div class="char-stat-row">
        <div class="char-stat-meta">
          <span class="char-stat-name">${escapeHtml(s.label)}</span>
          <span class="char-stat-val">${Number(s.value)}</span>
        </div>
        <div class="char-stat-track" role="progressbar" aria-valuenow="${Number(s.value)}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(s.label)}">
          <div class="char-stat-fill" style="width:${Math.min(100, Math.max(0, Number(s.value)))}%"></div>
        </div>
      </div>`
      )
      .join('');
  }

  function renderStickers() {
    const grid = $('#stickersGrid');
    grid.innerHTML = DATA.stickers
      .map(
        (st, i) => `
      <button type="button" class="sticker-item" data-sticker-idx="${i}">
        <img src="assets/stickers/${st.file}" alt="${escapeHtml(st[lang])}" width="96" height="96" loading="lazy" />
        <span class="sticker-label">${escapeHtml(st[lang])}</span>
      </button>`
      )
      .join('');
  }

  function renderVideos() {
    const grid = $('#videosGrid');
    const playSvg = `<svg class="jzt-ico" width="22" height="22" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M6.5 4.8L15.4 10L6.5 15.2V4.8Z" fill="currentColor"/></svg>`;
    grid.innerHTML = DATA.videos
      .map(
        (v, i) => `
      <article class="video-card">
        <button type="button" class="video-thumb-btn" data-video-idx="${i}">
          <div class="video-thumb-wrap">
            <video src="${v.src}#t=0.5" muted playsinline preload="metadata"></video>
            <div class="play-badge"><div class="play-circle">${playSvg}</div></div>
          </div>
        </button>
        <div class="video-meta">
          <div>
            <h3>${escapeHtml(lang === 'ko' ? v.koTitle : v.zhTitle)}</h3>
            <p>${escapeHtml(lang === 'ko' ? v.koDesc : v.zhDesc)}</p>
          </div>
          <button type="button" class="zoom-chip" data-video-idx="${i}">${escapeHtml(t('watchVideo'))}</button>
        </div>
      </article>`
      )
      .join('');
  }

  function renderComics() {
    const grid = $('#comicsGrid');
    grid.innerHTML = DATA.comics
      .map(
        (c, i) => `
      <article class="comic-card">
        <button type="button" class="comic-img-btn" data-comic-idx="${i}">
          <img src="${c.src}" alt="${escapeHtml(lang === 'ko' ? c.koTitle : c.zhTitle)}" loading="lazy" />
        </button>
        <div class="comic-meta">
          <div>
            <h3>${escapeHtml(lang === 'ko' ? c.koTitle : c.zhTitle)}</h3>
            <p>${escapeHtml(lang === 'ko' ? c.koDesc : c.zhDesc)}</p>
          </div>
          <div class="comic-actions">
            <button type="button" class="zoom-chip" data-comic-idx="${i}">${escapeHtml(t('zoomComic'))}</button>
            <a class="zoom-chip zoom-chip-solid" href="${c.src}" download="${c.downloadName}">${escapeHtml(t('saveOriginal'))}</a>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  // Hero Peach Interaction (crisp SVG sparkle/heart/star bursts, zero raw emojis)
  const PARTICLE_SVGS = [
    {
      cls: 'particle--peach',
      svg: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 16.5s-5.8-3.7-6.8-7.2C2.4 6.6 4.4 4.2 7 4.2c1.4 0 2.5.8 3 1.9.5-1.1 1.6-1.9 3-1.9 2.6 0 4.6 2.4 3.8 5.1-1 3.5-6.8 7.2-6.8 7.2Z" fill="currentColor"/></svg>'
    },
    {
      cls: 'particle--gold',
      svg: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2.2L11.8 7.6L17.2 9.4L11.8 11.2L10 16.6L8.2 11.2L2.8 9.4L8.2 7.6L10 2.2Z" fill="currentColor"/></svg>'
    },
    {
      cls: 'particle--leaf',
      svg: '<svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 15.5C4.5 9.5 9 4.5 16 4c-.5 7-5.5 11.5-12 11.5Z" fill="currentColor"/></svg>'
    }
  ];

  function pokePeach() {
    const img = $('#heroPeachImg');
    img.classList.remove('bounce');
    void img.offsetWidth;
    img.classList.add('bounce');

    quoteIndex = (quoteIndex + 1) % DATA.i18n[lang].quotes.length;
    const bubble = $('#heroQuote');
    bubble.textContent = DATA.i18n[lang].quotes[quoteIndex];
    bubble.classList.add('pop');
    setTimeout(() => bubble.classList.remove('pop'), 200);

    const stage = $('#peachStage');
    for (let i = 0; i < 5; i++) {
      const spec = PARTICLE_SVGS[i % PARTICLE_SVGS.length];
      const p = document.createElement('span');
      p.className = `particle ${spec.cls}`;
      p.innerHTML = spec.svg;
      const dx = (Math.random() - 0.5) * 140;
      const dy = -50 - Math.random() * 80;
      p.style.left = `${95 + (Math.random() - 0.5) * 60}px`;
      p.style.top = `${80 + (Math.random() - 0.5) * 40}px`;
      p.style.setProperty('--dx', `${dx}px`);
      p.style.setProperty('--dy', `${dy}px`);
      stage.appendChild(p);
      setTimeout(() => p.remove(), 860);
    }
  }

  // Tab switcher
  function switchTab(target) {
    $$('.tab-btn').forEach((b) => {
      const active = b.dataset.tab === target;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    $$('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `panel-${target}`);
    });
  }

  // Modals helpers
  function openModal(id) {
    $(`#${id}`).classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = $(`#${id}`);
    if (!el || !el.classList.contains('open')) return;
    el.classList.remove('open');
    if (id === 'appModal') {
      $('#appIframe').src = 'about:blank';
      currentAppKind = '';
      syncDiaryStatus();
      syncDiffStatus();
    }
    if (id === 'videoModal') {
      const v = $('#modalVideoPlayer');
      v.pause();
      v.src = '';
      currentVideoIdx = -1;
    }
    if (!$$('.modal-backdrop.open').length) {
      document.body.style.overflow = '';
    }
  }

  function openAppIframe(kind, title, url) {
    currentAppKind = kind;
    $('#appModalTitle').textContent = title;
    $('#appModalNewTab').href = url;
    $('#appIframe').src = url;
    openModal('appModal');
  }

  function showStickerAt(idx) {
    const total = DATA.stickers.length;
    currentStickerIdx = ((idx % total) + total) % total;
    const st = DATA.stickers[currentStickerIdx];
    const src = `assets/stickers/${st.file}`;
    $('#stickerModalTitle').textContent = st[lang];
    $('#stickerPreviewImg').src = src;
    $('#stickerPreviewImg').alt = st[lang];
    $('#stickerDownloadBtn').href = src;
    $('#stickerDownloadBtn').download = `jvzhongtao-sticker-${st.file}`;
    $('#stickerCounter').textContent = `${String(currentStickerIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }

  function showComicAt(idx) {
    const total = DATA.comics.length;
    comicModalMode = 'comic';
    currentComicIdx = ((idx % total) + total) % total;
    const c = DATA.comics[currentComicIdx];
    $('#comicModalTitle').textContent = lang === 'ko' ? c.koTitle : c.zhTitle;
    $('#comicPreviewImg').src = c.src;
    $('#comicPreviewImg').alt = lang === 'ko' ? c.koTitle : c.zhTitle;
    $('#comicDownloadBtn').href = c.src;
    $('#comicDownloadBtn').download = c.downloadName;
    $('#comicPrevBtn').classList.remove('is-hidden');
    $('#comicNextBtn').classList.remove('is-hidden');
    $('#comicCounter').textContent = `${String(currentComicIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }

  function openCharSheetLightbox() {
    comicModalMode = 'sheet';
    $('#comicModalTitle').textContent = t('charName');
    $('#comicPreviewImg').src = 'assets/character-sheet.png';
    $('#comicPreviewImg').alt = t('sheetTitle');
    $('#comicDownloadBtn').href = 'assets/character-sheet.png';
    $('#comicDownloadBtn').download = 'jvzhongtao-character-sheet.png';
    $('#comicPrevBtn').classList.add('is-hidden');
    $('#comicNextBtn').classList.add('is-hidden');
    $('#comicCounter').textContent = '';
    openModal('comicModal');
  }

  function openPropLightbox() {
    comicModalMode = 'prop';
    const quotes = DATA.i18n[lang].propQuotes || [];
    const safeIdx = propQuoteIdx % Math.max(1, quotes.length);
    $('#comicModalTitle').textContent = `${t('propTitle')} · ${t('propBadge')}`;
    $('#comicPreviewImg').src = 'assets/showcase/prop-barbell.jpg?v=2';
    $('#comicPreviewImg').alt = t('propTitle');
    $('#comicDownloadBtn').href = 'assets/showcase/prop-barbell.jpg?v=2';
    $('#comicDownloadBtn').download = 'jvzhongtao-prop-barbell.jpg';
    $('#comicPrevBtn').classList.add('is-hidden');
    $('#comicNextBtn').classList.add('is-hidden');
    $('#comicCounter').textContent = quotes[safeIdx] || '';
    if (!$('#comicModal').classList.contains('open')) openModal('comicModal');
  }

  function showMerchAt(idx) {
    const total = DATA.merch.length;
    comicModalMode = 'merch';
    currentMerchIdx = ((idx % total) + total) % total;
    const item = DATA.merch[currentMerchIdx];
    const title = t(item.titleKey);
    $('#comicModalTitle').textContent = `${title} · ${t('merchNonCommPill')}`;
    $('#comicPreviewImg').src = item.src;
    $('#comicPreviewImg').alt = title;
    $('#comicDownloadBtn').href = item.src;
    $('#comicDownloadBtn').download = item.downloadName;
    $('#comicPrevBtn').classList.remove('is-hidden');
    $('#comicNextBtn').classList.remove('is-hidden');
    $('#comicCounter').textContent = `${String(currentMerchIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }

  // Event bindings
  $$('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $('#btnJumpApps').addEventListener('click', () => {
    switchTab('apps');
    const bar = $('.tab-bar-wrap');
    if (bar) bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  $$('.lang-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang === 'ko' ? 'ko' : 'zh';
      if (next === lang) return;
      lang = next;
      persistLang(lang);
      renderI18n();
    });
  });

  $('#btnPoke').addEventListener('click', pokePeach);
  $('#peachStage').addEventListener('click', pokePeach);
  $('#peachStage').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pokePeach();
    }
  });
  $('#btnInteractPill').addEventListener('click', pokePeach);

  $('#btnOpenDiary').addEventListener('click', () => {
    openAppIframe('diary', t('diaryTitle'), 'apps/peach-diary.html?v=2');
  });

  $('#btnOpenDiff').addEventListener('click', () => {
    openAppIframe('diff', t('diffTitle'), 'games/find-diff.html?v=2');
  });

  $('#appIframe').addEventListener('load', notifyIframeLang);

  let deferredPwaPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPwaPrompt = e;
  });

  $('#btnPwa').addEventListener('click', () => {
    if (deferredPwaPrompt) {
      deferredPwaPrompt.prompt();
      deferredPwaPrompt.userChoice.finally(() => {
        deferredPwaPrompt = null;
      });
    } else {
      openModal('pwaModal');
    }
  });

  // Sticker preview + Prev/Next
  $('#stickersGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-sticker-idx]');
    if (!card) return;
    showStickerAt(Number(card.dataset.stickerIdx));
    openModal('stickerModal');
  });
  $('#stickerPrevBtn').addEventListener('click', () => showStickerAt(currentStickerIdx - 1));
  $('#stickerNextBtn').addEventListener('click', () => showStickerAt(currentStickerIdx + 1));

  // Character sheet lightbox
  $('#charSheetStage').addEventListener('click', openCharSheetLightbox);
  $('#charSheetStage').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCharSheetLightbox();
    }
  });
  $('#btnZoomCharSheet').addEventListener('click', openCharSheetLightbox);

  // Comic, Prop & Merch lightbox + Prev/Next
  function triggerPropEasterEgg() {
    const quotes = DATA.i18n[lang].propQuotes || [];
    propQuoteIdx = (propQuoteIdx + 1) % Math.max(1, quotes.length);
    renderPropQuote(true);
  }
  if ($('#propStageBtn')) $('#propStageBtn').addEventListener('click', triggerPropEasterEgg);
  if ($('#propPokeBtn')) $('#propPokeBtn').addEventListener('click', triggerPropEasterEgg);
  if ($('#propZoomBtn')) $('#propZoomBtn').addEventListener('click', openPropLightbox);
  $$('[data-open-merch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showMerchAt(Number(btn.dataset.openMerch));
      openModal('comicModal');
    });
  });

  $('#comicsGrid').addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-comic-idx]');
    if (!trigger) return;
    showComicAt(Number(trigger.dataset.comicIdx));
    openModal('comicModal');
  });
  $('#comicPrevBtn').addEventListener('click', () => {
    if (comicModalMode === 'comic') showComicAt(currentComicIdx - 1);
    else if (comicModalMode === 'merch') showMerchAt(currentMerchIdx - 1);
  });
  $('#comicNextBtn').addEventListener('click', () => {
    if (comicModalMode === 'comic') showComicAt(currentComicIdx + 1);
    else if (comicModalMode === 'merch') showMerchAt(currentMerchIdx + 1);
  });

  // Video modal
  $('#videosGrid').addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-video-idx]');
    if (!trigger) return;
    currentVideoIdx = Number(trigger.dataset.videoIdx);
    const v = DATA.videos[currentVideoIdx];
    $('#videoModalTitle').textContent = lang === 'ko' ? v.koTitle : v.zhTitle;
    $('#videoDownloadBtn').href = v.src;
    $('#videoDownloadBtn').download = v.downloadName;
    const player = $('#modalVideoPlayer');
    player.src = v.src;
    openModal('videoModal');
    player.play().catch(() => {});
  });

  // Close modals
  $$('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  $$('.modal-backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => {
      if (e.target === bg) closeModal(bg.id);
    });
  });

  // Keyboard shortcuts (Escape / ArrowLeft / ArrowRight)
  window.addEventListener('keydown', (e) => {
    const openModals = $$('.modal-backdrop.open');
    if (!openModals.length) return;
    const topModal = openModals[openModals.length - 1];
    if (e.key === 'Escape') {
      closeModal(topModal.id);
      return;
    }
    if (topModal.id === 'stickerModal') {
      if (e.key === 'ArrowLeft') showStickerAt(currentStickerIdx - 1);
      if (e.key === 'ArrowRight') showStickerAt(currentStickerIdx + 1);
    } else if (topModal.id === 'comicModal' && (comicModalMode === 'comic' || comicModalMode === 'merch')) {
      if (e.key === 'ArrowLeft') {
        if (comicModalMode === 'merch') showMerchAt(currentMerchIdx - 1);
        else showComicAt(currentComicIdx - 1);
      }
      if (e.key === 'ArrowRight') {
        if (comicModalMode === 'merch') showMerchAt(currentMerchIdx + 1);
        else showComicAt(currentComicIdx + 1);
      }
    }
  });

  // Floating mascot with persisted hidden state
  try {
    if (localStorage.getItem(MASCOT_HIDE_KEY) === '1') {
      $('#miniMascot').classList.add('hidden');
    }
  } catch (_) {}

  $('#miniMascot').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(pokePeach, 350);
  });

  $('#btnHideMascot').addEventListener('click', () => {
    const m = $('#miniMascot');
    const isNowHidden = m.classList.toggle('hidden');
    $('#btnHideMascot').textContent = isNowHidden ? t('showMascot') : t('hideMascot');
    try { localStorage.setItem(MASCOT_HIDE_KEY, isNowHidden ? '1' : '0'); } catch (_) {}
  });

  // Cross-page language sync on browser Back/Forward cache restore
  window.addEventListener('pageshow', () => {
    const synced = readSavedLang();
    if (synced !== lang) {
      lang = synced;
      persistLang(lang);
      renderI18n();
    }
  });

  // Listen for iframe updates from embedded apps/games
  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'peachHealthUpdated') {
      syncDiaryStatus();
    }
    if (e.data && e.data.type === 'peachDiffUpdated') {
      syncDiffStatus();
    }
  });

  renderI18n();
})();
