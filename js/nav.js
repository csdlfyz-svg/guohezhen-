/* 负责人：导航与韩/中切换分块 · 填充 #nav（严格无登录/账号图标） */
import {
  loadTeamData,
  getLang,
  setLang,
  onLangChange,
  t,
  dispatchAction,
  showToast,
  iconSvg,
  escapeHtml
} from './store.js?v=9';

const mount = document.getElementById('nav');
let teamData = null;
let activeId = 'hero';
let drawerOpen = false;

function render() {
  if (!mount || !teamData) return;
  const focusedLang = document.activeElement?.dataset.setLang;
  const lang = getLang();
  const ui = {
    navigation: { ko: '주 메뉴', zh: '主导航' },
    language: { ko: '언어 전환', zh: '语言切换' },
    closeMenu: { ko: '메뉴 닫기', zh: '关闭导航菜单' }
  };

  const navLinksHtml = teamData.nav.items
    .map((item) => {
      const activeClass = item.id === activeId ? ' is-active' : '';
      const ariaCurrent = item.id === activeId ? ' aria-current="location"' : '';
      return `<a class="nav-links__item${activeClass}" href="${item.href}" data-nav-id="${item.id}"${ariaCurrent}>${escapeHtml(t(item.label))}</a>`;
    })
    .join('');

  const drawerLinksHtml = teamData.nav.items
    .map(
      (item) => {
        const active = item.id === activeId;
        return `<a class="nav-drawer__link${active ? ' is-active' : ''}" href="${item.href}" data-drawer-id="${item.id}"${active ? ' aria-current="location"' : ''}><span>${escapeHtml(t(item.label))}</span>${iconSvg('arrowRight')}</a>`;
      }
    )
    .join('');

  mount.innerHTML = `
    <div class="site-nav">
      <div class="container site-nav__inner">
        <a class="brand-mark" href="#hero">
          <span class="brand-mark__emblem">${iconSvg('leaf', true)}</span>
          <span class="brand-mark__text">
            <span class="brand-mark__title">${escapeHtml(t(teamData.group.name))}</span>
            <span class="brand-mark__sub">${escapeHtml(teamData.group.enName)}</span>
          </span>
        </a>

        <nav class="nav-links" aria-label="${escapeHtml(t(ui.navigation))}">
          ${navLinksHtml}
        </nav>

        <div class="nav-actions">
          <div class="lang-switch" role="group" aria-label="${escapeHtml(t(ui.language))}">
            <button type="button" class="lang-switch__btn${lang === 'zh' ? ' is-active' : ''}" data-set-lang="zh" aria-pressed="${lang === 'zh'}">中</button>
            <button type="button" class="lang-switch__btn${lang === 'ko' ? ' is-active' : ''}" data-set-lang="ko" aria-pressed="${lang === 'ko'}">한</button>
          </div>
          <button type="button" class="btn-amber nav-cta-desktop" id="navEnterHollowBtn">
            ${escapeHtml(t(teamData.nav.enterCta))}
          </button>
          <button type="button" class="nav-menu-toggle" id="navMenuToggle" aria-controls="navDrawer" aria-expanded="${drawerOpen}" aria-label="${escapeHtml(t(drawerOpen ? ui.closeMenu : teamData.nav.menuAria))}">
            ${iconSvg(drawerOpen ? 'close' : 'menu')}
          </button>
        </div>
      </div>

      <div class="nav-drawer${drawerOpen ? ' is-open' : ''}" id="navDrawer">
        ${drawerLinksHtml}
        <button type="button" class="btn-amber" id="drawerEnterHollowBtn">
          ${iconSvg('door')}
          <span>${escapeHtml(t(teamData.nav.enterCta))}</span>
        </button>
      </div>
    </div>
  `;

  bindEvents();
  if (focusedLang) mount.querySelector(`[data-set-lang="${focusedLang}"]`)?.focus({ preventScroll: true });
}

function closeDrawer() {
  drawerOpen = false;
  render();
  mount.querySelector('#navMenuToggle')?.focus({ preventScroll: true });
}

function bindEvents() {
  mount.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-set-lang');
      if (target !== getLang()) {
        setLang(target);
        showToast(teamData.nav.langSwitchToast[target]);
      }
    });
  });

  const enterBtn = mount.querySelector('#navEnterHollowBtn');
  if (enterBtn) {
    enterBtn.addEventListener('click', () => dispatchAction('enter-hollow'));
  }

  const drawerEnterBtn = mount.querySelector('#drawerEnterHollowBtn');
  if (drawerEnterBtn) {
    drawerEnterBtn.addEventListener('click', () => {
      closeDrawer();
      dispatchAction('enter-hollow');
    });
  }

  const menuToggle = mount.querySelector('#navMenuToggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      drawerOpen = !drawerOpen;
      render();
      mount.querySelector('#navMenuToggle')?.focus();
    });
  }

  mount.querySelectorAll('[data-nav-id], [data-drawer-id]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = link.dataset.navId || link.dataset.drawerId;
      if (id === 'mailbox') {
        e.preventDefault();
        if (drawerOpen) closeDrawer();
        else link.focus({ preventScroll: true });
        dispatchAction('open-mailbox');
        return;
      }
      if (drawerOpen) closeDrawer();
    });
  });
}

function setupScrollSpy() {
  const sections = ['team', 'world', 'lineup', 'hero'].map((id) => document.getElementById(id));
  let scrollFrame = null;

  function update() {
    scrollFrame = null;
    const marker = window.innerHeight * 0.35;
    const mailbox = document.getElementById('mailbox-portal')?.getBoundingClientRect();
    const section = sections.find((el) => el && el.getBoundingClientRect().top <= marker);
    const nextId = mailbox && mailbox.top <= marker && mailbox.bottom > marker ? 'mailbox' : section?.id || 'hero';
    if (nextId === activeId) return;

    activeId = nextId;
    mount.querySelectorAll('[data-nav-id], [data-drawer-id]').forEach((item) => {
      const match = (item.dataset.navId || item.dataset.drawerId) === activeId;
      item.classList.toggle('is-active', match);
      if (match) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
  }

  function scheduleUpdate() {
    if (scrollFrame === null) scrollFrame = requestAnimationFrame(update);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate, { once: true });
  scheduleUpdate();
}

loadTeamData()
  .then((data) => {
    teamData = data;
    render();
    setupScrollSpy();
    onLangChange(render);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawerOpen) {
        closeDrawer();
      }
    });
  })
  .catch((err) => {
    console.error('[nav.js]', err);
  });
