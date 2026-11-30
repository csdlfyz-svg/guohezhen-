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

function readStickersState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveStickersState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* 隐私模式忽略写入 */
  }
}

function render() {
  if (!mount || !teamData) return;
  const sec = teamData.teamSection;
  const stampedMap = readStickersState();

  const revealCls = hasRevealedOnce ? '' : ' reveal-up';

  const echoesHtml = sec.echoes
    .map((echo, idx) => {
      const char = teamData.characters.find((c) => c.id === echo.characterId) || teamData.characters[0];
      const stickersHtml = sec.stickers
        .map((st) => {
          const key = `${echo.id}:${st.id}`;
          const isStamped = Boolean(stampedMap[key]);
          return `
            <button
              type="button"
              class="sticker-btn${isStamped ? ' is-stamped' : ''}"
              data-sticker-key="${key}"
              aria-pressed="${isStamped}"
            >
              ${escapeHtml(t(st.label))}
            </button>
          `;
        })
        .join('');

      return `
        <article class="echo-card${revealCls}"${hasRevealedOnce ? '' : ` style="--reveal-delay: ${idx * 75}ms"`} data-role="${char.id}">
          <span class="echo-card__postmark">
            ${iconSvg('leaf')}
            <span>GUOHE POST · ${escapeHtml(t(char.roomName))}</span>
          </span>
          <p class="echo-card__story">“${escapeHtml(t(echo.story))}”</p>

          <div class="echo-card__reply">
            <a class="echo-card__avatar-wrap echo-card__reply-link" href="${getRoomUrl(char.id)}" aria-label="${escapeHtml(`${t(char.name)} · ${t(char.roomName)}`)}">
              <img class="echo-card__avatar" src="${char.cutout}" alt="${escapeHtml(t(char.name))}" loading="lazy" width="38" height="44">
            </a>
            <div>
              <a class="echo-card__reply-name echo-card__reply-name-link" href="${getRoomUrl(char.id)}">
                <span>${escapeHtml(t(char.name))} · ${escapeHtml(t(char.roomName))}</span>
                ${iconSvg('arrowRight')}
              </a>
              <p class="echo-card__reply-text">${escapeHtml(t(echo.reply))}</p>
            </div>
          </div>

          <div class="echo-card__stickers" role="group" aria-label="无计数共鸣贴纸">
            ${stickersHtml}
          </div>
        </article>
      `;
    })
    .join('');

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

        <!-- 果核留声板（精选无压共鸣明信片，无评论、无排行、无计数） -->
        <div class="echoes-header">
          <span class="section-kicker">
            <span class="section-kicker__dot section-kicker__dot--moss" aria-hidden="true"></span>
            <span>${escapeHtml(t(sec.echoesKicker))}</span>
          </span>
          <h3 class="charter-title">${escapeHtml(t(sec.echoesTitle))}</h3>
          <p class="section-lead">${escapeHtml(t(sec.echoesLead))}</p>
        </div>

        <div class="echoes-grid">
          ${echoesHtml}
        </div>
      </div>
    </div>
  `;

  mount.querySelectorAll('[data-sticker-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sticker-key');
      const next = readStickersState();
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      saveStickersState(next);
      render();
    });
  });

  if (!hasRevealedOnce) {
    observeReveals(mount);
    hasRevealedOnce = true;
  }
}

loadTeamData()
  .then((data) => {
    teamData = data;
    render();
    onLangChange(render);
    if (window.location.hash === '#team-comic') {
      document.getElementById('team-comic')?.scrollIntoView();
    }
  })
  .catch((err) => {
    console.error('[team.js]', err);
  });
