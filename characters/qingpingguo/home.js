(() => {
  'use strict';

  const TOWN_LANG_KEY = 'guohe_lang_v1';

  const i18nData = {
    zh: {
      htmlLang: 'zh-CN',
      docTitle: '青苹果 · 果核广场 | 果核镇',
      backTown: '果核镇',
      brandName: '果核广场',
      mailBtn: '留一件小事',
      navHome: '⌂ 首页',
      navChar: '🍏 角色',
      navComics: '☺ 漫画',
      navVideos: '▣ 视频',
      navGame: '▣ 应用',
      chip1: '🌙 青苹果主题 · 角色作品集',
      chip2: '🍃 轻松浏览 · 趣味互动',
      heroTitle: '把青苹果小姐<br>放进你的一天',
      heroDesc: '欢迎来到青苹果小姐的专属小屋！在这里可以认识角色、阅读漫画、观看视频，也可以进入小游戏，和青苹果小姐一起开启有趣的一天。',
      heroBtnChar: '✦ 认识青苹果小姐',
      heroBtnGame: '▣ 去玩小游戏',
      heroImgAlt: '青苹果小姐完整角色形象',
      subChar: '🍏 角色',
      subComics: '😊 漫画',
      subGame: '▣ 应用',
      subVideos: '🎬 视频',
      subHome: '⌂ 首页',
      homeSecTitle: '今天想和青苹果小姐做什么？',
      homeCard1Tag: '角色介绍',
      homeCard1Title: '青苹果小姐的角色档案',
      homeCard1Desc: '认识她的外观、性格、身份和设计细节。',
      homeCard1Btn: '打开角色档案 →',
      homeCard2Tag: '互动游戏',
      homeCard2Title: '青苹果跑酷小游戏',
      homeCard2Desc: '这里展示的是游戏真实启动界面。点击下方按钮进入游戏，不是用漫画图片代替游戏。',
      homeCard2Btn: '进入游戏 →',
      charSecTitle: '青苹果小姐 · 角色介绍',
      charName: '青苹果小姐',
      charBio: '她是一位兼具邮差与设计师身份的青苹果女孩。圆润的苹果头套、顶部的叶片和小白花是她的标志，整体以清新的绿色为主色调。',
      fact1Label: '身份',
      fact1Val: '邮差 / 设计师',
      fact2Label: '性格',
      fact2Val: '活泼、温柔、细心',
      fact3Label: '代表色',
      fact3Val: '苹果绿、奶油白、浅棕',
      fact4Label: '随身物品',
      fact4Val: '信件、邮差包、画板、画笔',
      fact5Label: '外观特点',
      fact5Val: '苹果头套、叶片、小白花',
      fact6Label: '兴趣',
      fact6Val: '送信、绘画、发现生活灵感',
      comicSecTitle: '漫画与日常故事',
      comic1Tag: '故事 01',
      comic1Title: '青苹果小姐的送信日',
      comic1Desc: '带着特别的信件出发，确认地址、寻找收件人，最后顺利完成送信任务。',
      comic2Tag: '日常小贴士',
      comic2Title: '坐久了，起来活动一下',
      comic2Desc: '学习和工作时也要记得起身活动、伸展身体，并适当休息。',
      videoSecTitle: '视频展示',
      video1Title: '视频作品 01',
      video2Title: '视频作品 02',
      videoUnsupported: '浏览器不支持视频播放。',
      gameSecTitle: '青苹果跑酷小游戏',
      gameIntroTitle: '和青苹果小姐一起出发！',
      gameIntroDesc: '先看一下游戏真实启动画面，点击“开始游戏”即可打开你制作的跑酷小游戏。',
      gameStartTitle: '青苹果大冒险：创意奇境版',
      gameStartDesc: '操控青苹果角色向前冒险，收集信件与青苹果、跳过路障完成挑战。下方已内置可直接畅玩的网页版，也可点击按钮前往原版 Gemini 页面体验。',
      gamePlayHereBtn: '▶ 直接在下方开玩',
      gameStartBtn: '🍏 打开原版 Gemini 页面 ↗',
      gameNote: '原版第三方页面受嵌入策略限制无法直接内嵌，我们已为你保留外链入口，并在下方内置了手机与电脑都能直接玩的跑酷体验版。',
      gameEmbedTitle: '🍏 网页内直接试玩 · 果核小路跑酷',
      gameOpenNewBtn: '在独立页面打开原版 ↗',
      runnerScoreLabel: '得分',
      runnerLivesLabel: '生命',
      runnerBestLabel: '最高分',
      runnerReadyTitle: '准备好出发送信了吗？',
      runnerReadyDesc: '轻点画面或按空格 / ↑ 键跳跃，收集信件与青苹果，跳过小石墩！',
      runnerStartBtn: '▶ 开始跑酷',
      runnerJumpBtn: '↑ 跳跃（支持二段跳）',
      runnerPauseBtn: '⏸ 暂停',
      runnerResumeBtn: '▶ 继续',
      runnerOverTitle: '这趟送信冒险结束啦！',
      runnerRetryBtn: '↻ 再跑一局',
      runnerHint: '电脑：空格 / ↑ / W 跳跃，P 暂停；手机：点击游戏画面或下方跳跃按钮，支持二段跳。',
      compTag: '陪伴小游戏',
      compTitle: '青苹果小姐 · 树屋陪伴小游戏',
      compDesc: '点开就能直接玩！喂食青苹果、一起画画、听她聊天或陪她做伸展休息，维持她的好心情与活力。',
      compStatHappyLabel: '心情',
      compStatEnergyLabel: '活力',
      compStatBondLabel: '亲密度',
      compResetBtn: '↻ 重新开始',
      compMoodHappy: '🌿 开心又清爽',
      compMoodTired: '🌙 有点想休息',
      compMoodCozy: '✨ 温暖又满足',
      compBubbleInit: '今天也一起慢慢来吧！点一下我，或者选右边的互动按钮都可以哦。',
      compPokeLabel: '轻点青苹果小姐',
      compActFeed: '🍏 分享青苹果点心',
      compActFeedSub: '活力 +15 · 心情 +8',
      compActChat: '💌 听送信与灵感故事',
      compActChatSub: '心情 +12 · 亲密度 +3',
      compActDraw: '🎨 一起画速写本',
      compActDrawSub: '心情 +10 · 活力 -8 · 亲密度 +4',
      compActRest: '🍃 起身伸展与小憩',
      compActRestSub: '活力 +18 · 心情 +6',
      compLogInit: '树屋小游戏已就绪，随时开始陪伴青苹果小姐。',
      neighborsKicker: 'VISIT NEIGHBORS · 果核镇串门地图',
      neighborsTitle: '顺路去其他果核邻居的房间坐坐',
      neighborsMailBtn: '给青苹果留一件小事',
      nb_pineapple: '菠大炮',
      nb_strawberry: '草莓菜',
      nb_pomelo: '呆呆柚',
      nb_bergamot: '佛小柑',
      nb_peach: '举重桃',
      nb_grape: '葡小萄',
      nb_apple: '青苹果',
      nb_sugarapple: '释小迦',
      footerText: '🍏 果核镇 · 青苹果（果核广场）'
    },
    ko: {
      htmlLang: 'ko',
      docTitle: '청사과 · 과핵 광장 | 과핵진',
      backTown: '과핵진',
      brandName: '과핵 광장',
      mailBtn: '소소한 메모',
      navHome: '⌂ 홈',
      navChar: '🍏 캐릭터',
      navComics: '☺ 만화',
      navVideos: '▣ 영상',
      navGame: '▣ 앱',
      chip1: '🌙 풋사과 테마 · 캐릭터 포트폴리오',
      chip2: '🍃 가벼운 둘러보기 · 재미있는 인터랙션',
      heroTitle: '초록 사과 아가씨를<br>당신의 하루에 담아보세요',
      heroDesc: '초록 사과 아가씨의 아늑한 공간에 오신 것을 환영합니다! 이곳에서 캐릭터를 알아가고, 만화를 읽고, 영상을 감상하며 미니게임도 함께 즐길 수 있어요.',
      heroBtnChar: '✦ 초록 사과 아가씨 만나기',
      heroBtnGame: '▣ 미니게임 하러 가기',
      heroImgAlt: '초록 사과 아가씨 캐릭터 전신 이미지',
      subChar: '🍏 캐릭터',
      subComics: '😊 만화',
      subGame: '▣ 앱',
      subVideos: '🎬 영상',
      subHome: '⌂ 홈',
      homeSecTitle: '오늘 초록 사과 아가씨와 무엇을 할까요?',
      homeCard1Tag: '캐릭터 소개',
      homeCard1Title: '초록 사과 아가씨 캐릭터 프로필',
      homeCard1Desc: '그녀의 외형, 성격, 직업과 디자인 디테일을 살펴보세요.',
      homeCard1Btn: '캐릭터 프로필 열기 →',
      homeCard2Tag: '인터랙티브 게임',
      homeCard2Title: '초록 사과 러닝 미니게임',
      homeCard2Desc: '실제 게임 시작 화면입니다. 아래 버튼을 눌러 만화 이미지가 아닌 실제 게임을 플레이해 보세요.',
      homeCard2Btn: '게임 시작하기 →',
      charSecTitle: '초록 사과 아가씨 · 캐릭터 소개',
      charName: '초록 사과 아가씨',
      charBio: '우체부이자 디자이너로 활동하는 풋사과 소녀입니다. 동그란 사과 모자와 꼭지의 나뭇잎, 작은 하얀 꽃이 트레이드마크이며 산뜻한 초록빛을 메인 컬러로 합니다.',
      fact1Label: '직업',
      fact1Val: '우체부 / 디자이너',
      fact2Label: '성격',
      fact2Val: '활발함, 다정함, 세심함',
      fact3Label: '대표 색상',
      fact3Val: '애플 그린, 크림 화이트, 라이트 브라운',
      fact4Label: '소지품',
      fact4Val: '편지, 우체부 가방, 화판, 붓',
      fact5Label: '외형 특징',
      fact5Val: '사과 모자, 나뭇잎, 작은 하얀 꽃',
      fact6Label: '취미',
      fact6Val: '편지 배달, 그림 그리기, 일상의 영감 찾기',
      comicSecTitle: '만화 및 일상 이야기',
      comic1Tag: '에피소드 01',
      comic1Title: '초록 사과 아가씨의 편지 배달 날',
      comic1Desc: '특별한 편지를 들고 출발해 주소를 확인하고 받는 이를 찾아 무사히 배달을 마치는 이야기입니다.',
      comic2Tag: '일상 건강 팁',
      comic2Title: '오래 앉아 있었다면 일어나서 움직여요',
      comic2Desc: '공부하거나 일할 때도 틈틈이 일어나 스트레칭을 하고 적절한 휴식을 취해 주세요.',
      videoSecTitle: '영상 갤러리',
      video1Title: '영상 작품 01',
      video2Title: '영상 작품 02',
      videoUnsupported: '브라우저가 동영상 재생을 지원하지 않습니다.',
      gameSecTitle: '초록 사과 러닝 미니게임',
      gameIntroTitle: '초록 사과 아가씨와 함께 출발해요!',
      gameIntroDesc: '먼저 실제 게임 시작 화면을 확인한 뒤, "게임 시작" 버튼을 누르면 제작한 러닝 미니게임이 열립니다.',
      gameStartTitle: '초록 사과 대모험: 창의 원더랜드 에디션',
      gameStartDesc: '초록 사과 캐릭터를 조작해 편지와 풋사과를 모으고 장애물을 뛰어넘어 보세요. 아래에서 바로 플레이하거나 새 창에서 원본 페이지를 열 수 있어요.',
      gamePlayHereBtn: '▶ 아래에서 바로 플레이',
      gameStartBtn: '🍏 원본 Gemini 페이지 열기 ↗',
      gameNote: '외부 페이지의 임베드 정책으로 인해 새 창 링크를 유지하면서, 아래에 모바일·PC 모두 바로 즐길 수 있는 웹 러닝 버전을 내장했어요.',
      gameEmbedTitle: '🍏 페이지 내 바로 플레이 · 과핵 숲길 러너',
      gameOpenNewBtn: '새 창에서 원본 열기 ↗',
      runnerScoreLabel: '점수',
      runnerLivesLabel: '생명',
      runnerBestLabel: '최고 기록',
      runnerReadyTitle: '편지 배달 모험을 떠날까요?',
      runnerReadyDesc: '화면을 탭하거나 스페이스 / ↑ 키로 점프해 편지와 풋사과를 모으고 돌을 피하세요!',
      runnerStartBtn: '▶ 달리기 시작',
      runnerJumpBtn: '↑ 점프 (2단 점프)',
      runnerPauseBtn: '⏸ 일시정지',
      runnerResumeBtn: '▶ 계속하기',
      runnerOverTitle: '이번 배달 모험이 끝났어요!',
      runnerRetryBtn: '↻ 다시 도전',
      runnerHint: 'PC: 스페이스 / ↑ / W 점프, P 일시정지 · 모바일: 화면 탭 또는 아래 점프 버튼 (2단 점프 지원).',
      compTag: '동행 미니게임',
      compTitle: '초록 사과 아가씨 · 트리하우스 동행 미니게임',
      compDesc: '열자마자 바로 플레이! 사과 간식을 나누고, 함께 그림을 그리고, 이야기를 나누며 기분과 활력을 돌봐주세요.',
      compStatHappyLabel: '기분',
      compStatEnergyLabel: '활력',
      compStatBondLabel: '친밀도',
      compResetBtn: '↻ 다시 시작',
      compMoodHappy: '🌿 상쾌하고 즐거움',
      compMoodTired: '🌙 조금 쉬고 싶어요',
      compMoodCozy: '✨ 따뜻하고 만족스러움',
      compBubbleInit: '오늘도 천천히 함께해요! 저를 콕 누르거나 오른쪽 버튼을 눌러 주세요.',
      compPokeLabel: '청사과를 콕 누르기',
      compActFeed: '🍏 풋사과 간식 나누기',
      compActFeedSub: '활력 +15 · 기분 +8',
      compActChat: '💌 배달과 영감 이야기 듣기',
      compActChatSub: '기분 +12 · 친밀도 +3',
      compActDraw: '🎨 함께 스케치북 그리기',
      compActDrawSub: '기분 +10 · 활력 -8 · 친밀도 +4',
      compActRest: '🍃 일어나 스트레칭 & 휴식',
      compActRestSub: '활력 +18 · 기분 +6',
      compLogInit: '트리하우스 미니게임이 준비되었습니다. 초록 사과 아가씨와 함께해 보세요.',
      neighborsKicker: 'VISIT NEIGHBORS · 이웃 방 구경하기',
      neighborsTitle: '다른 과일 이웃의 방에도 들러 보세요',
      neighborsMailBtn: '청사과에게 편지 남기기',
      nb_pineapple: '보대포',
      nb_strawberry: '딸기채',
      nb_pomelo: '멍유자',
      nb_bergamot: '불소감',
      nb_peach: '역도복숭',
      nb_grape: '포도리',
      nb_apple: '청사과',
      nb_sugarapple: '석가야',
      footerText: '🍏 과핵진 · 청사과 (과핵 광장)'
    }
  };

  function setLang(lang) {
    const normalized = lang === 'ko' ? 'ko' : 'zh';
    const dict = i18nData[normalized] || i18nData.zh;
    document.documentElement.lang = dict.htmlLang;
    document.title = dict.docTitle;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) {
        el.setAttribute('alt', dict[key]);
      }
    });
    document.querySelectorAll('.lang button').forEach((btn) => {
      const active = btn.dataset.lang === normalized;
      btn.classList.toggle('on', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    const avatar = document.getElementById('compAvatarImg');
    if (avatar) {
      avatar.setAttribute('aria-label', dict.compPokeLabel);
      avatar.title = dict.compPokeLabel;
    }
    try {
      sessionStorage.setItem(TOWN_LANG_KEY, normalized);
      localStorage.setItem('apple_girl_lang', normalized);
    } catch (_) {}
  }

  document.querySelectorAll('.lang button').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  function showPage(id) {
    document.querySelectorAll('.panel').forEach((x) => x.classList.toggle('active', x.id === id));
    document.querySelectorAll('[data-page]').forEach((x) => x.classList.toggle('active', x.dataset.page === id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (location.hash !== '#' + id) {
      history.replaceState(null, '', '#' + id);
    }
  }

  document.querySelectorAll('[data-page]').forEach((x) => {
    x.addEventListener('click', () => showPage(x.dataset.page));
  });
  document.querySelectorAll('[data-goto]').forEach((x) => {
    x.addEventListener('click', () => showPage(x.dataset.goto));
  });

  const hash = location.hash.slice(1);
  if (['home', 'character', 'comics', 'videos', 'game'].includes(hash)) {
    showPage(hash);
  }

  let initialLang = 'zh';
  try {
    const qLang = new URLSearchParams(window.location.search).get('lang');
    const saved = qLang || sessionStorage.getItem(TOWN_LANG_KEY) || localStorage.getItem('apple_girl_lang');
    if (saved === 'ko' || saved === 'zh') initialLang = saved;
  } catch (_) {}
  setLang(initialLang);

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    let saved;
    try { saved = sessionStorage.getItem(TOWN_LANG_KEY); } catch (_) {}
    if ((saved === 'zh' || saved === 'ko') && document.documentElement.lang !== i18nData[saved].htmlLang) {
      setLang(saved);
    }
  });

  /* 树屋陪伴小游戏 */
  (function initCompanionGame() {
    const state = { happy: 85, energy: 80, bond: 10 };
    const lines = {
      zh: {
        poke: [
          '头顶的小白花感受到你的轻轻戳戳啦～',
          '邮差包里还留着给你的小问候信呢！',
          '今天风吹过果核镇，听起来像清脆的苹果声。'
        ],
        feed: '咬一口清甜的青苹果点心，整个人都精神起来了！',
        chat: '刚才送信路过花丛，记下了一段关于晚风的小故事。',
        draw: '翻开画板一起涂鸦，小白花和邮差包都画进画面里啦。',
        rest: '离开座位伸个懒腰，深呼吸一下，状态变得很舒展。',
        lowEnergy: '活力有点低啦，先吃点点心或者伸展休息一下吧～',
        reset: '状态已重置，新的陪伴时光开始啦！'
      },
      ko: {
        poke: [
          '꼭지의 하얀 꽃이 콕 누른 손길을 느꼈어요~',
          '우체부 가방 속에 전할 작은 인사 편지가 남아 있어요!',
          '오늘 과핵진에 부는 바람이 상큼한 사과 향 같아요.'
        ],
        feed: '아삭한 풋사과 간식을 먹으니 기운이 쑥 올라가요!',
        chat: '편지를 배달하다 만난 꽃밭 이야기를 들려주었어요.',
        draw: '스케치북을 펼치고 함께 그림을 그리며 아이디어를 모았어요.',
        rest: '자리에서 일어나 기지개를 켜고 숨을 고르니 한결 가벼워졌어요.',
        lowEnergy: '활력이 조금 부족해요. 간식을 먹거나 스트레칭으로 쉬어 볼까요?',
        reset: '상태가 초기화되었어요. 새로운 동행 시간을 시작해요!'
      }
    };

    function getLangKey() {
      const btn = document.querySelector('.lang button.on');
      return btn && btn.dataset.lang === 'ko' ? 'ko' : 'zh';
    }

    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    function renderComp(msg) {
      const hEl = document.getElementById('compHappyVal');
      const eEl = document.getElementById('compEnergyVal');
      const bEl = document.getElementById('compBondVal');
      const bubble = document.getElementById('compBubble');
      const log = document.getElementById('compLog');
      const moodTag = document.getElementById('compMoodTag');
      if (!hEl) return;

      hEl.textContent = state.happy;
      eEl.textContent = state.energy;
      bEl.textContent = state.bond;

      const lang = getLangKey();
      const d = i18nData[lang] || i18nData.zh;
      if (state.energy < 35) {
        moodTag.textContent = d.compMoodTired;
      } else if (state.happy >= 85 && state.bond >= 15) {
        moodTag.textContent = d.compMoodCozy;
      } else {
        moodTag.textContent = d.compMoodHappy;
      }

      if (msg) {
        bubble.textContent = msg;
        log.textContent = msg;
      }
      const box = document.getElementById('compAvatarBox');
      if (box) {
        box.classList.remove('bounce');
        void box.offsetWidth;
        box.classList.add('bounce');
      }
    }

    document.querySelectorAll('[data-comp-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-comp-act');
        const lang = getLangKey();
        const l = lines[lang];
        if (act === 'feed') {
          state.energy = clamp(state.energy + 15, 0, 100);
          state.happy = clamp(state.happy + 8, 0, 100);
          renderComp(l.feed);
        } else if (act === 'chat') {
          state.happy = clamp(state.happy + 12, 0, 100);
          state.bond += 3;
          renderComp(l.chat);
        } else if (act === 'draw') {
          if (state.energy < 8) {
            renderComp(l.lowEnergy);
            return;
          }
          state.happy = clamp(state.happy + 10, 0, 100);
          state.energy = clamp(state.energy - 8, 0, 100);
          state.bond += 4;
          renderComp(l.draw);
        } else if (act === 'rest') {
          state.energy = clamp(state.energy + 18, 0, 100);
          state.happy = clamp(state.happy + 6, 0, 100);
          renderComp(l.rest);
        }
      });
    });

    const avatarImg = document.getElementById('compAvatarImg');
    if (avatarImg) {
      avatarImg.setAttribute('role', 'button');
      avatarImg.tabIndex = 0;
      avatarImg.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        if (!event.repeat) avatarImg.click();
      });
      avatarImg.addEventListener('click', () => {
        const lang = getLangKey();
        const pool = lines[lang].poke;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        state.happy = clamp(state.happy + 4, 0, 100);
        state.bond += 1;
        renderComp(pick);
      });
    }

    const resetBtn = document.getElementById('compResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.happy = 85;
        state.energy = 80;
        state.bond = 10;
        renderComp(lines[getLangKey()].reset);
      });
    }
  })();

  /* 内置可玩 HTML5 Canvas 跑酷小游戏：果核小路跑酷（零外部依赖，全令牌色值） */
  (function initRunnerGame() {
    const canvas = document.getElementById('runnerCanvas');
    const stage = document.getElementById('runnerStage');
    const overlay = document.getElementById('runnerOverlay');
    const overlayTitle = document.getElementById('runnerOverlayTitle');
    const overlayDesc = document.getElementById('runnerOverlayDesc');
    const startBtn = document.getElementById('runnerStartBtn');
    const jumpBtn = document.getElementById('runnerJumpBtn');
    const pauseBtn = document.getElementById('runnerPauseBtn');
    const scrollBtn = document.getElementById('scrollToRunnerBtn');
    const scoreEl = document.getElementById('runnerScoreVal');
    const livesEl = document.getElementById('runnerLivesVal');
    const bestEl = document.getElementById('runnerBestVal');
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const GROUND_Y = 296;
    const BEST_KEY = 'apple_runner_best_v1';

    const heroSprite = new Image();
    heroSprite.src = 'assets/apple-girl-cutout.png';

    let bestScore = 0;
    try { bestScore = Number(localStorage.getItem(BEST_KEY) || 0) || 0; } catch (_) {}
    if (bestEl) bestEl.textContent = bestScore;

    let running = false;
    let paused = false;
    let rafId = null;
    let lastTs = 0;
    let score = 0;
    let lives = 3;
    let speed = 260;
    let distance = 0;
    let spawnObsTimer = 1.2;
    let spawnItemTimer = 0.7;
    let invulnTimer = 0;

    const player = { x: 96, y: GROUND_Y, w: 66, h: 74, vy: 0, jumps: 0 };
    const obstacles = [];
    const items = [];
    const pops = [];

    function tok(name) {
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    function curLang() {
      const btn = document.querySelector('.lang button.on');
      return btn && btn.dataset.lang === 'ko' ? 'ko' : 'zh';
    }

    function syncHud() {
      if (scoreEl) scoreEl.textContent = Math.floor(score);
      if (livesEl) livesEl.textContent = '♥'.repeat(Math.max(0, lives)) || '—';
      if (bestEl) bestEl.textContent = bestScore;
    }

    function resetRun() {
      score = 0;
      lives = 3;
      speed = 265;
      distance = 0;
      spawnObsTimer = 1.1;
      spawnItemTimer = 0.6;
      invulnTimer = 0;
      player.y = GROUND_Y;
      player.vy = 0;
      player.jumps = 0;
      obstacles.length = 0;
      items.length = 0;
      pops.length = 0;
      syncHud();
    }

    function doJump() {
      if (!running) {
        startRun();
        return;
      }
      if (paused) return;
      if (player.jumps < 2) {
        player.vy = player.jumps === 0 ? -560 : -490;
        player.jumps += 1;
      }
    }

    function startRun() {
      resetRun();
      running = true;
      paused = false;
      if (overlay) overlay.classList.add('hidden');
      const d = i18nData[curLang()] || i18nData.zh;
      if (pauseBtn) pauseBtn.textContent = d.runnerPauseBtn;
      lastTs = performance.now();
      if (!rafId) rafId = requestAnimationFrame(loop);
    }

    function setPaused(nextPaused) {
      if (!running) return;
      paused = nextPaused;
      const d = i18nData[curLang()] || i18nData.zh;
      if (pauseBtn) pauseBtn.textContent = paused ? d.runnerResumeBtn : d.runnerPauseBtn;
      if (!paused) {
        lastTs = performance.now();
        if (!rafId) rafId = requestAnimationFrame(loop);
      }
    }

    function endRun() {
      running = false;
      paused = false;
      const finalScore = Math.floor(score);
      if (finalScore > bestScore) {
        bestScore = finalScore;
        try { localStorage.setItem(BEST_KEY, String(bestScore)); } catch (_) {}
      }
      syncHud();
      const l = curLang();
      const d = i18nData[l] || i18nData.zh;
      if (overlayTitle) overlayTitle.textContent = d.runnerOverTitle;
      if (overlayDesc) {
        overlayDesc.textContent = l === 'ko'
          ? `이번 점수 ${finalScore}점 · 최고 기록 ${bestScore}점! 다시 도전해 볼까요?`
          : `本局得分 ${finalScore} 分 · 最高纪录 ${bestScore} 分！再来一局吧～`;
      }
      if (startBtn) startBtn.textContent = d.runnerRetryBtn;
      if (overlay) overlay.classList.remove('hidden');
    }

    function drawFrame() {
      const cSkyTop = tok('--qpg-surface-chip');
      const cSkyBot = tok('--qpg-cream');
      const cHill = tok('--qpg-surface-tag');
      const cGround = tok('--qpg-lime');
      const cTrack = tok('--qpg-surface-fact');
      const cInk = tok('--qpg-brown');
      const cDeep = tok('--qpg-deep');
      const cGold = tok('--qpg-gold');
      const cWhite = tok('--qpg-white');

      const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      sky.addColorStop(0, cSkyTop);
      sky.addColorStop(1, cSkyBot);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      /* Rolling parallax hills */
      ctx.fillStyle = cHill;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      const off = (distance * 0.25) % 240;
      for (let x = -240; x <= W + 240; x += 120) {
        ctx.quadraticCurveTo(x - off + 60, GROUND_Y - 78, x - off + 120, GROUND_Y - 22);
      }
      ctx.lineTo(W, GROUND_Y);
      ctx.closePath();
      ctx.fill();

      /* Ground strip */
      ctx.fillStyle = cGround;
      ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.fillStyle = cTrack;
      ctx.fillRect(0, GROUND_Y + 12, W, H - GROUND_Y - 12);

      /* Dashed road pebbles */
      ctx.fillStyle = cDeep;
      const dashOff = distance % 72;
      for (let x = -dashOff; x < W + 72; x += 72) {
        ctx.fillRect(x, GROUND_Y + 32, 26, 4);
      }

      /* Collectibles (Letters & Green Apples) */
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      items.forEach((it) => {
        ctx.fillStyle = it.kind === 'apple' ? cHill : cWhite;
        ctx.strokeStyle = it.kind === 'apple' ? cDeep : cGold;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(it.x, it.y, 19, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.font = '20px sans-serif';
        ctx.fillText(it.kind === 'apple' ? '🍏' : '💌', it.x, it.y + 1);
      });

      /* Obstacles (Cute smooth meadow stones / logs) */
      obstacles.forEach((ob) => {
        ctx.fillStyle = cInk;
        ctx.beginPath();
        ctx.roundRect(ob.x, GROUND_Y - ob.h, ob.w, ob.h, 10);
        ctx.fill();
        ctx.fillStyle = cGold;
        ctx.fillRect(ob.x + 6, GROUND_Y - ob.h + 7, ob.w - 12, 4);
      });

      /* Player shadow */
      const heightAbove = Math.max(0, GROUND_Y - player.y);
      const shadowScale = Math.max(0.45, 1 - heightAbove / 240);
      ctx.fillStyle = cDeep;
      ctx.globalAlpha = 0.18 * shadowScale;
      ctx.beginPath();
      ctx.ellipse(player.x + player.w * 0.5, GROUND_Y + 5, 24 * shadowScale, 6 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      /* Player figurine */
      if (invulnTimer <= 0 || Math.floor(invulnTimer * 12) % 2 === 0) {
        const bob = player.jumps === 0 && running ? Math.sin(distance * 0.08) * 3 : 0;
        if (heroSprite.complete && heroSprite.naturalWidth > 0) {
          ctx.drawImage(heroSprite, player.x, player.y - player.h + bob, player.w, player.h);
        } else {
          ctx.fillStyle = cDeep;
          ctx.beginPath();
          ctx.arc(player.x + 32, player.y - 34 + bob, 26, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      /* Score pops */
      ctx.font = 'bold 16px sans-serif';
      pops.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.good ? cDeep : cInk;
        ctx.fillText(p.text, p.x, p.y);
      });
      ctx.globalAlpha = 1;
    }

    function update(dt) {
      speed = Math.min(460, speed + dt * 4.5);
      distance += speed * dt;
      score += dt * 4;
      if (invulnTimer > 0) invulnTimer -= dt;

      player.vy += 1480 * dt;
      player.y += player.vy * dt;
      if (player.y >= GROUND_Y) {
        player.y = GROUND_Y;
        player.vy = 0;
        player.jumps = 0;
      }

      spawnObsTimer -= dt;
      if (spawnObsTimer <= 0) {
        const h = 32 + Math.floor(Math.random() * 18);
        obstacles.push({ x: W + 30, w: 34, h });
        spawnObsTimer = Math.max(1.05, 1.85 - (speed - 265) / 380) + Math.random() * 0.65;
      }

      spawnItemTimer -= dt;
      if (spawnItemTimer <= 0) {
        const kind = Math.random() > 0.45 ? 'apple' : 'letter';
        const y = GROUND_Y - 54 - Math.random() * 96;
        items.push({ x: W + 24, y, kind });
        spawnItemTimer = 0.9 + Math.random() * 0.7;
      }

      const px = player.x + 14;
      const py = player.y - player.h + 10;
      const pw = player.w - 28;
      const ph = player.h - 14;

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const ob = obstacles[i];
        ob.x -= speed * dt;
        if (ob.x + ob.w < -20) {
          obstacles.splice(i, 1);
          continue;
        }
        if (invulnTimer <= 0 && px < ob.x + ob.w - 4 && px + pw > ob.x + 4 && py + ph > GROUND_Y - ob.h + 6) {
          lives -= 1;
          invulnTimer = 1.1;
          pops.push({ x: player.x + 32, y: player.y - player.h - 6, text: '-1 ♥', life: 1, good: false });
          if (lives <= 0) {
            endRun();
            return;
          }
        }
      }

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.x -= speed * dt;
        if (it.x < -30) {
          items.splice(i, 1);
          continue;
        }
        const dx = (px + pw * 0.5) - it.x;
        const dy = (py + ph * 0.5) - it.y;
        if (dx * dx + dy * dy < 36 * 36) {
          const pts = it.kind === 'apple' ? 15 : 10;
          score += pts;
          pops.push({ x: it.x, y: it.y - 8, text: `+${pts}`, life: 1, good: true });
          items.splice(i, 1);
        }
      }

      for (let i = pops.length - 1; i >= 0; i--) {
        pops[i].y -= 42 * dt;
        pops[i].life -= dt * 1.4;
        if (pops[i].life <= 0) pops.splice(i, 1);
      }

      syncHud();
    }

    function loop(ts) {
      rafId = null;
      if (!running || paused) {
        drawFrame();
        return;
      }
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      update(dt);
      drawFrame();
      if (running && !paused) rafId = requestAnimationFrame(loop);
    }

    if (startBtn) startBtn.addEventListener('click', startRun);
    if (jumpBtn) jumpBtn.addEventListener('click', doJump);
    if (pauseBtn) pauseBtn.addEventListener('click', () => setPaused(!paused));
    if (scrollBtn) {
      scrollBtn.addEventListener('click', () => {
        const wrap = document.getElementById('runnerGameWrap');
        if (wrap) wrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (!running) startRun();
      });
    }
    if (stage) {
      stage.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, a')) return;
        doJump();
      });
    }
    window.addEventListener('keydown', (e) => {
      const gamePanel = document.getElementById('game');
      if (!gamePanel || !gamePanel.classList.contains('active')) return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (running) {
          e.preventDefault();
          doJump();
        }
      } else if (e.code === 'KeyP' && running) {
        setPaused(!paused);
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && running && !paused) setPaused(true);
    });

    heroSprite.addEventListener('load', drawFrame);
    drawFrame();
  })();
})();
