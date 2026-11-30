/* Shared bilingual helper & date utility for 葡小萄 (JOGEE) apps */
window.JogeeCommon = (() => {
  const TOWN_LANG_KEY = 'guohe_lang_v1';
  const LANG_KEY = 'jogee_lang_v1';

  function getLang() {
    try {
      const qLang = new URLSearchParams(window.location.search).get('lang');
      const saved = qLang || sessionStorage.getItem(TOWN_LANG_KEY) || localStorage.getItem(LANG_KEY);
      return saved === 'ko' ? 'ko' : 'zh';
    } catch {
      return 'zh';
    }
  }

  function setLang(lang) {
    const next = lang === 'ko' ? 'ko' : 'zh';
    try {
      sessionStorage.setItem(TOWN_LANG_KEY, next);
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore storage failure
    }
    return next;
  }

  function getTodayStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function diffDays(fromStr, toStr) {
    if (!fromStr || !toStr) return 0;
    const [y1, m1, d1] = fromStr.split('-').map(Number);
    const [y2, m2, d2] = toStr.split('-').map(Number);
    const t1 = Date.UTC(y1, m1 - 1, d1);
    const t2 = Date.UTC(y2, m2 - 1, d2);
    return Math.round((t2 - t1) / 86400000);
  }

  function registerSW(swPath = './sw.js') {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register(swPath).catch(() => {});
    }
  }

  return { getLang, setLang, getTodayStr, diffDays, registerSW };
})();
