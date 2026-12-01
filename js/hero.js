/* 首页树洞舞台、居民快览与入镇转场 */
import {
  loadTeamData,
  onLangChange,
  t,
  prefersReducedMotion,
  onAction,
  showToast,
  iconSvg,
  escapeHtml
} from './store.js?v=9';

const mount = document.getElementById('hero');
let teamData = null;
let transitionTimer = null;
let isTransitioning = false;
let overlayEl = null;

function ensureOverlay() {
  if (!overlayEl) {
    overlayEl = document.createElement('div');
    overlayEl.id = 'treeHollowTransition';
    overlayEl.className = 'portal-transition';
    overlayEl.setAttribute('aria-hidden', 'true');
    overlayEl.setAttribute('role', 'dialog');
    overlayEl.setAttribute('aria-modal', 'true');
    overlayEl.setAttribute('aria-labelledby', 'portalTransitionTitle');
    overlayEl.inert = true;
    overlayEl.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') event.preventDefault();
      if (event.key === 'Escape') finishPortalTransition();
    });
    document.body.appendChild(overlayEl);
  }
  const tr = teamData.hero.transition;
  overlayEl.innerHTML = `
    <div class="portal-transition__glow"></div>
    <button type="button" class="portal-transition__skip" id="skipPortalBtn">
      ${escapeHtml(t(tr.skip))} ✕
    </button>
    <div class="portal-transition__inner">
      <div class="portal-transition__icon">${iconSvg('door', true)}</div>
      <span class="section-kicker">${escapeHtml(t(tr.kicker))}</span>
      <h2 class="portal-transition__title" id="portalTransitionTitle">${escapeHtml(t(tr.title))}</h2>
      <p class="portal-transition__desc">${escapeHtml(t(tr.desc))}</p>
      <div class="portal-transition__bar"><div class="portal-transition__fill"></div></div>
    </div>
  `;

  const skipBtn = overlayEl.querySelector('#skipPortalBtn');
  if (skipBtn) {
    skipBtn.addEventListener('click', finishPortalTransition);
  }
}

function finishPortalTransition() {
  clearTimeout(transitionTimer);
  const stage = mount.querySelector('#heroPortalStage');
  if (stage) stage.classList.remove('is-pushing');
  const lineupEl = document.getElementById('lineup');
  if (lineupEl) {
    const heading = lineupEl.querySelector('h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
    lineupEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
  if (overlayEl) {
    overlayEl.inert = true;
    overlayEl.classList.remove('is-active');
    overlayEl.setAttribute('aria-hidden', 'true');
  }
  if (teamData) {
    showToast(t(teamData.hero.transition.doneToast));
  }
  isTransitioning = false;
}

function triggerPortalTransition() {
  if (isTransitioning || !teamData) return;

  if (prefersReducedMotion()) {
    finishPortalTransition();
    return;
  }

  isTransitioning = true;
  ensureOverlay();

  const stage = mount.querySelector('#heroPortalStage');
  if (stage) stage.classList.add('is-pushing');

  requestAnimationFrame(() => {
    if (!isTransitioning) return;
    overlayEl.classList.add('is-active');
    overlayEl.setAttribute('aria-hidden', 'false');
    overlayEl.inert = false;
    overlayEl.querySelector('#skipPortalBtn').focus({ preventScroll: true });
  });

  transitionTimer = setTimeout(finishPortalTransition, 900);
}

function render() {
  if (!mount || !teamData) return;
  const hero = teamData.hero;
  const headline = t(hero.headline).replace(/^“|”$/g, '');
  const residentsLabel = { ko: '과핵진 주민 여덟 명', zh: '果核镇八位居民' };

  const castStripHtml = teamData.characters
    .map(
      (char) => `
      <span class="hero__cast-chip" data-role="${char.id}">
        <span class="hero__cast-avatar-box">
          <img class="hero__cast-avatar" src="${char.cutout}" alt="" width="34" height="40">
        </span>
        <span>${escapeHtml(t(char.name))}</span>
      </span>
    `
    )
    .join('');

  mount.innerHTML = `
    <div class="hero" id="heroStageWrap">
      <div class="hero__dust" id="heroParallaxDust" aria-hidden="true">
        <span class="dust-dot dust-dot--1"></span>
        <span class="dust-dot dust-dot--2"></span>
        <span class="dust-dot dust-dot--3"></span>
        <span class="dust-dot dust-dot--4"></span>
        <span class="dust-dot dust-dot--5"></span>
        <span class="dust-dot dust-dot--6"></span>
      </div>

      <div class="container hero__content">
        <div class="hero__intro">
          <h1 class="hero__caption-title">${escapeHtml(t(teamData.group.name))}</h1>
          <p class="hero__intro-text">${escapeHtml(headline)}</p>
          <div class="hero__cta-row">
            <button type="button" class="btn-amber hero__cta-primary" id="heroPrimaryCta">
              ${iconSvg('door')}
              <span>${escapeHtml(t(hero.primaryCta))}</span>
              ${iconSvg('arrowDown')}
            </button>
            <a class="btn-wood" href="#world">
              ${iconSvg('book')}
              <span>${escapeHtml(t(hero.secondaryCta))}</span>
            </a>
          </div>
        </div>

        <div class="hero__portal-frame" id="heroParallaxFrame">
          <button type="button" class="hero__portal-stage" id="heroPortalStage" aria-label="${escapeHtml(t(hero.hotspot))}">
            <img class="hero__portal-img" src="${hero.image}" alt="${escapeHtml(t(hero.imageAlt))}"
              width="1024" height="682" fetchpriority="high">

          </button>
        </div>

        <div class="hero__cast-strip" role="group" aria-label="${escapeHtml(t(residentsLabel))}">
          <div class="hero__resident-badge">
            <span class="hero__resident-dot" aria-hidden="true"></span>
            <span>${escapeHtml(t(hero.residentStatus))}</span>
          </div>
          <div class="hero__cast-links">${castStripHtml}</div>
        </div>
      </div>
    </div>
  `;

  ensureOverlay();
  bindEvents();
}

function bindEvents() {
  const stage = mount.querySelector('#heroPortalStage');
  const primaryCta = mount.querySelector('#heroPrimaryCta');

  stage?.addEventListener('click', triggerPortalTransition);
  primaryCta?.addEventListener('click', triggerPortalTransition);

  const heroWrap = mount.querySelector('#heroStageWrap');
  const dust = mount.querySelector('#heroParallaxDust');

  if (heroWrap && !prefersReducedMotion()) {
    heroWrap.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroWrap.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      if (dust) dust.style.transform = `translate(${(nx * 12).toFixed(1)}px, ${(ny * 10).toFixed(1)}px)`;
    });

    heroWrap.addEventListener('pointerleave', () => {
      if (dust) dust.style.transform = '';
    });
  }
}

loadTeamData()
  .then((data) => {
    teamData = data;
    render();
    onLangChange(render);
    onAction('enter-hollow', triggerPortalTransition);
  })
  .catch((err) => {
    console.error('[hero.js]', err);
  });
