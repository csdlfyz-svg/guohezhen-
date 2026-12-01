/* 负责人：团队介绍与留声板分块 · 填充 #team（8果全家福展示、透明3D抠图回执头像、无计数本地贴纸留声板） */
import {
  loadTeamData,
  onLangChange,
  t,
  observeReveals,
  getRoomUrl,
  iconSvg,
  escapeHtml
} from './store.js?v=9';

const mount = document.getElementById('team');
const STORAGE_KEY = 'guohe_echo_stickers_v1';
const echoText = {
  kicker: { ko: '과핵 메아리판', zh: '果核留声板' },
  lead: { ko: '마음이 닿는 엽서에 스티커를 붙여 보세요. 스티커는 이 브라우저에만 남아요.', zh: '读到有共鸣的小事，就贴上一枚贴纸。你的贴纸只留在这个浏览器里。' },
  filters: { ko: '답장을 보낸 이웃으로 보기', zh: '按回信居民筛选' },
  all: { ko: '모든 엽서', zh: '全部明信片' },
  stickerGroup: { ko: '공감 스티커', zh: '共鸣贴纸' },
  anonymous: { ko: '익명의 편지', zh: '匿名来信' }
};
const teamComic = {
  image: {
    ko: './assets/tea-hill-team-comic-ko.jpg',
    zh: './assets/tea-hill-team-comic.jpg'
  },
  kicker: { ko: '과핵진 팀 4컷 만화', zh: '果核镇团队四格漫画' },
  title: { ko: '잎사귀 한 장, 차 여덟 잔', zh: '一片叶子，八杯茶' },
  summary: {
    ko: '풍차 차 언덕의 찻상에 빗방울이 떨어져요. 여덟 친구는 커다란 잎사귀로 함께 비를 피할 자리를 만들어요.',
    zh: '风车茶坡的茶桌上落下几滴雨。八位邻居一起撑起一片大叶子，接着喝还热乎的茶。'
  },
  alt: {
    ko: '갑자기 비가 내리자 과일 친구들이 큰 잎을 옮겨 찻상을 덮고, 여덟 친구가 그 아래에서 차를 마시는 4컷 만화',
    zh: '四格漫画：茶坡忽然下雨，居民们搬来大叶子，合力给茶桌遮雨，八位居民最后聚在叶子下喝茶。'
  },
  fullImage: { ko: '새 탭에서 원본 보기', zh: '在新标签页查看原图' },
  dialogueLabel: { ko: '대사 읽기', zh: '阅读台词' },
  lines: [
    { ko: '불소감: “앗, 비가 와!”', zh: '佛小柑：“哎呀，下雨了！”' },
    { ko: '보대포: “이 잎을 우산으로 쓰자!”', zh: '菠大炮：“这片叶子能当伞！”' },
    { ko: '청사과: “자, 같이 받치자!”', zh: '青苹果：“来，一起撑住！”' },
    { ko: '불소감: “차는 아직 따뜻해!”', zh: '佛小柑：“茶还热着呢！”' }
  ]
};

let teamData = null;
let hasRevealedOnce = false;

let echoFilter = 'all';
let stickerState = {};
let canStoreStickers = true;

function readStickersState() {
  if (!canStoreStickers) return stickerState;
  try {
    const state = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return state && typeof state === 'object' && !Array.isArray(state) ? state : {};
  } catch {
    return stickerState;
  }
}

function saveSticker(key, pressed) {
  stickerState = readStickersState();
  if (pressed) stickerState[key] = true;
  else delete stickerState[key];
  if (!canStoreStickers) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stickerState));
  } catch {
    canStoreStickers = false;
  }
}

function stickerIcon(id) {
  if (id === 'tea') {
    return '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h13v3a6.5 6.5 0 0 1-13 0V9Zm13 1h2a2 2 0 1 1 0 4h-2M3 20h17M9 6c-1-1 1-2 0-3m4 3c-1-1 1-2 0-3"/></svg>';
  }
  return iconSvg(id === 'pat' ? 'hand' : 'leaf');
}

function renderEchoFilters(echoes) {
  const residents = teamData.characters.filter((char) => echoes.some((echo) => echo.characterId === char.id));
  return `
    <div class="echo-board__filters" role="group" aria-label="${escapeHtml(t(echoText.filters))}">
      <button class="echo-filter" type="button" data-echo-filter="all" aria-controls="echoesCards" aria-pressed="${echoFilter === 'all'}">
        ${iconSvg('mail')}<span>${escapeHtml(t(echoText.all))}</span>
      </button>
      ${residents.map((char) => `
        <button class="echo-filter" type="button" data-echo-filter="${char.id}" aria-controls="echoesCards" aria-pressed="${echoFilter === char.id}">
          <img src="${char.cutout}" alt="" loading="lazy" width="22" height="26">
          <span>${escapeHtml(t(char.name))}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function renderEcho(echo) {
  const char = teamData.characters.find((c) => c.id === echo.characterId) || teamData.characters[0];
  const stickers = teamData.teamSection.stickers.map((sticker) => {
    const key = `${echo.id}:${sticker.id}`;
    return { key, label: t(sticker.label), icon: stickerIcon(sticker.id), pressed: Boolean(stickerState[key]) };
  });

  return `
    <article class="echo-card" data-role="${char.id}"${echoFilter === 'all' || echoFilter === char.id ? '' : ' hidden'} aria-label="${escapeHtml(t(char.roomName))}">
      <header class="echo-card__top">
        <span class="echo-card__postmark">${iconSvg('mail')}<span>${escapeHtml(t(char.roomName))}</span></span>
        <div class="echo-card__imprints" aria-hidden="true">
          ${stickers.map(({ key, icon, pressed }) => `<span class="echo-imprint" data-echo-imprint="${escapeHtml(key)}"${pressed ? '' : ' hidden'}>${icon}</span>`).join('')}
        </div>
      </header>
      <div class="echo-card__letter">
        <blockquote class="echo-card__story">${escapeHtml(t(echo.story))}</blockquote>
        <p class="echo-card__anonymous">${escapeHtml(t(echoText.anonymous))}</p>
      </div>
      <div class="echo-card__reply">
        <span class="echo-card__avatar-wrap" aria-hidden="true">
          <img class="echo-card__avatar" src="${char.cutout}" alt="" loading="lazy" width="38" height="44">
        </span>
        <div>
          <a class="echo-card__reply-name echo-card__reply-name-link" href="${getRoomUrl(char.id)}">
            <span>${escapeHtml(t(char.name))}</span>${iconSvg('arrowRight')}
          </a>
          <p class="echo-card__reply-text">${escapeHtml(t(echo.reply))}</p>
        </div>
      </div>
      <div class="echo-card__tray">
        <div class="echo-card__tray-label" id="${escapeHtml(echo.id)}-stickers">${escapeHtml(t(echoText.stickerGroup))}</div>
        <div class="echo-card__stickers" role="group" aria-labelledby="${escapeHtml(echo.id)}-stickers">
          ${stickers.map(({ key, label, icon, pressed }) => `
            <button type="button" class="sticker-btn" data-sticker-key="${escapeHtml(key)}" aria-pressed="${pressed}">
              ${icon}<span>${escapeHtml(label)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    </article>
  `;
}

function updateEchoStickers(newlyPressed) {
  mount.querySelectorAll('[data-sticker-key]').forEach((button) => {
    button.setAttribute('aria-pressed', String(Boolean(stickerState[button.dataset.stickerKey])));
  });
  mount.querySelectorAll('[data-echo-imprint]').forEach((imprint) => {
    const key = imprint.dataset.echoImprint;
    const hidden = !stickerState[key];
    if (imprint.hidden !== hidden) {
      imprint.classList.toggle('echo-imprint--landing', key === newlyPressed);
      imprint.hidden = hidden;
    }
  });
}

function handleEchoClick(event) {
  const filter = event.target.closest('[data-echo-filter]');
  if (filter) {
    echoFilter = filter.dataset.echoFilter;
    mount.querySelectorAll('[data-echo-filter]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button === filter));
    });
    mount.querySelectorAll('#echoesCards .echo-card').forEach((card) => {
      card.hidden = echoFilter !== 'all' && card.dataset.role !== echoFilter;
    });
    return;
  }

  const button = event.target.closest('[data-sticker-key]');
  if (!button) return;
  const key = button.dataset.stickerKey;
  const pressed = button.getAttribute('aria-pressed') !== 'true';
  saveSticker(key, pressed);
  updateEchoStickers(pressed ? key : null);
}

function render() {
  if (!mount || !teamData) return;
  const sec = teamData.teamSection;
  const revealCls = hasRevealedOnce ? '' : ' reveal-up';
  const comicImage = t(teamComic.image);
  const comicDialogueOpen = mount.querySelector('.team-comic__dialogue')?.open;

  mount.innerHTML = `
    <div class="section-team">
      <div class="container">
        <div class="storybook-divider" aria-hidden="true">${iconSvg('leaf')}</div>
        <!-- 团队介绍 + 8 角色全景全家福 -->
        <div class="team-showcase${revealCls}">
          <div class="team-showcase__media">
            <img
              class="team-showcase__img"
              src="${sec.groupImage}"
              alt="${escapeHtml(t(sec.groupImageAlt))}"
              loading="lazy"
            >
          </div>
          <div class="team-showcase__info">
            <span class="section-kicker">
              <span class="section-kicker__dot" aria-hidden="true"></span>
              <span>${escapeHtml(t(sec.kicker))}</span>
            </span>
            <h2 class="origin-title">${escapeHtml(t(sec.title))}</h2>
            <p class="origin-body">${escapeHtml(t(sec.desc))}</p>
          </div>
        </div>

        <article class="team-showcase team-comic" id="team-comic" aria-labelledby="team-comic-title">
          <div class="team-showcase__info">
            <span class="section-kicker">
              <span class="section-kicker__dot" aria-hidden="true"></span>
              <span>${escapeHtml(t(teamComic.kicker))}</span>
            </span>
            <h3 class="origin-title" id="team-comic-title">${escapeHtml(t(teamComic.title))}</h3>
            <p class="origin-body">${escapeHtml(t(teamComic.summary))}</p>
            <a class="team-comic__original" href="${comicImage}" target="_blank" rel="noopener">
              ${escapeHtml(t(teamComic.fullImage))}
            </a>
            <details class="team-comic__dialogue"${comicDialogueOpen ? ' open' : ''}>
              <summary>${escapeHtml(t(teamComic.dialogueLabel))}</summary>
              <ol>
                ${teamComic.lines.map((line) => `<li>${escapeHtml(t(line))}</li>`).join('')}
              </ol>
            </details>
          </div>
          <img class="team-comic__image" src="${comicImage}" alt="${escapeHtml(t(teamComic.alt))}"
            width="1122" height="1402" loading="lazy" decoding="async">
        </article>

        <section class="echo-board" id="echoes" aria-labelledby="echoesTitle">
          <header class="echoes-header">
            <div>
              <span class="section-kicker">
                ${iconSvg('leaf')}
                <span>${escapeHtml(t(echoText.kicker))}</span>
              </span>
              <h2 class="charter-title" id="echoesTitle">${escapeHtml(t(sec.echoesTitle))}</h2>
              <p class="section-lead">${escapeHtml(t(echoText.lead))}</p>
            </div>
          </header>
          ${renderEchoFilters(sec.echoes)}
          <div class="echoes-grid" id="echoesCards">
            ${sec.echoes.map(renderEcho).join('')}
          </div>
        </section>
      </div>
    </div>
  `;

  if (!hasRevealedOnce) {
    observeReveals(mount);
    hasRevealedOnce = true;
  }
}

loadTeamData()
  .then((data) => {
    teamData = data;
    stickerState = readStickersState();
    render();
    mount.addEventListener('click', handleEchoClick);
    onLangChange(render);
    window.addEventListener('storage', (event) => {
      if (!canStoreStickers || event.storageArea !== window.localStorage || (event.key !== STORAGE_KEY && event.key !== null)) return;
      stickerState = readStickersState();
      updateEchoStickers();
    });
  })
  .catch((err) => {
    console.error('[team.js]', err);
  });
