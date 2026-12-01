(() => {
  'use strict';

  const TOWN_LANG_KEY = 'guohe_lang_v1';

  const TEXT = {
    pageTitle: { zh: '菠大炮 · 菠萝广播屋 | 果核镇', ko: '보대포 · 파인애플 방송집 | 과핵진' },
    backTown: { zh: '果核镇', ko: '과핵진' },
    zonePill: { zh: '📻 菠萝广播屋', ko: '📻 파인애플 방송집' },
    mailBtn: { zh: '留一件小事', ko: '소소한 메모' },
    langToggle: { zh: '한국어', ko: '中文' },
    heroBadge: { zh: '☀️ 阳光幸运星', ko: '☀️ 햇살 행운요정' },
    heroName: { zh: '菠大炮（파대포）的个人主页', ko: '파대포의 개인 홈페이지' },
    heroQuote: {
      zh: '“好东西要一起分享！多吃菠萝，好运常在！”',
      ko: '“좋은 건 함께 나눠야지! 파인애플 먹고 행운 가득!”'
    },
    c1: { zh: '菠萝黄', ko: '파인애플 옐로우' },
    c2: { zh: '叶冠绿', ko: '잎 그린' },
    c3: { zh: '暖棕', ko: '따뜻한 브라운' },
    tabChar: { zh: '🌟 角色', ko: '🌟 캐릭터' },
    tabStickers: { zh: '😄 表情包', ko: '😄 이모티콘' },
    tabVideos: { zh: '🎬 短视频', ko: '🎬 숏폼 영상' },
    tabAnime: { zh: '📖 漫画', ko: '📖 만화' },
    tabApps: { zh: '📱 应用', ko: '📱 앱' },
    charSectionTitle: { zh: '角色世界观与设定卡', ko: '캐릭터 세계관 & 설정 카드' },
    charSectionSub: {
      zh: '圆润立体菱格菠萝身 · 标志性黄色圆墨镜 · 乐观热情爱分享',
      ko: '둥근 격자무늬 파인애플 몸체 · 노란 원형 선글라스 · 낙천적 나눔 요정'
    },
    sheetTitle: { zh: '角色三视图与造型设定', ko: '캐릭터 3면도 & 조형 시트' },
    posesTitle: { zh: '三大标志动作（分享 · 思考 · 庆祝）', ko: '시그니처 포즈 3종 (나눔 · 생각 · 축하)' },
    stickerTitle: { zh: '菠大炮表情包图鉴', ko: '파대포 이모티콘 도감' },
    stickerSub: {
      zh: '点击任意表情查看配文台词，并支持下载透明 PNG 贴纸',
      ko: '이모티콘을 누르면 대사를 볼 수 있고, 투명 PNG로 바로 저장할 수 있어요'
    },
    exprSheetTitle: { zh: '24 款立体表情全家福', ko: '24종 입체 표정 전체 시트' },
    videoTitle: { zh: '菠大炮短视频剧场', ko: '파대포 숏폼 영상관' },
    videoSub: {
      zh: '收录菠大炮官方 3D 竖屏短视频与内置角色短片，也支持导入本地 MP4 视频演示',
      ko: '파대포 공식 3D 숏폼 영상과 내장 캐릭터 소개 영상을 감상하고, 내 MP4 영상도 불러올 수 있어요'
    },
    shortReelsTag: { zh: '3D 竖屏短视频', ko: '3D 숏폼 영상' },
    shortReelsTitle: { zh: '菠大炮官方日常短片合集', ko: '파대포 공식 데일리 숏폼 2선' },
    shortReelsHint: { zh: '点击直接播放完整画面与原声', ko: '눌러서 소리·영상 함께 감상하세요' },
    bdpVid1Title: { zh: '《分享 · 思考 · 欢呼好运》', ko: '《나눔 · 생각 · 행운 환호》' },
    bdpVid1Desc: {
      zh: '递上彩虹饮、托腮思考、欢呼撒花，菠大炮三大招牌表情一次看够！',
      ko: '무지개 주스 나눔부터 고민, 클로버 축하까지 파대포 시그니처 3종!'
    },
    bdpVid2Title: { zh: '《阳光幸运星 · 角色介绍》', ko: '《햇살 행운요정 · 캐릭터 소개》' },
    bdpVid2Desc: {
      zh: '爱分享菠萝汁、遇事认真思考、为你的每一份好运欢呼！',
      ko: '나누는 걸 좋아하고, 먼저 생각해 보고, 행운을 함께 축하해요!'
    },
    reelTag: { zh: '内置短片', ko: '내장 숏폼' },
    reelTitle: { zh: '《你好！我是阳光幸运星菠大炮》', ko: '《안녕! 나는 햇살 행운요정 파대포야》' },
    playReel: { zh: '▶ 播放短片', ko: '▶ 영상 재생' },
    pauseReel: { zh: '❚❚ 暂停', ko: '❚❚ 일시정지' },
    animeTitle: { zh: '四格漫画 & 角色动画秀', ko: '4컷 만화 & 캐릭터 애니메이션' },
    animeSub: {
      zh: '收录菠大炮官方 3D 四格漫画原图与招牌动态舞台，点击漫画可全屏放大阅读',
      ko: '파대포 공식 3D 4컷 만화와 시그니처 모션 스테이지를 즐겨 보세요 (클릭 시 확대)'
    },
    officialComicTag: { zh: '官方 3D 四格', ko: '공식 3D 4컷' },
    officialComicTitle: { zh: '菠大炮官方四格漫画集', ko: '파대포 공식 4컷 만화 모음' },
    officialComicSub: {
      zh: '点击任意漫画即可放大细看对话与细节，也支持保存高清原图',
      ko: '만화를 누르면 크게 볼 수 있고 원본 이미지 저장도 가능해요'
    },
    comicSheet1Tag: { zh: '第 1 话 · 科普四格', ko: '1화 · 파인애플 도감' },
    comicSheet1Title: { zh: '《菠萝大揭秘》', ko: '《파인애플 대공개》' },
    comicSheet1Desc: {
      zh: '富含维生素 C、挑选好菠萝的小技巧，还有冰甜水果沙拉吃法一次看懂！',
      ko: '비타민 C 효능부터 잘 고르는 팁, 과일 샐러드 레시피까지 한눈에!'
    },
    comicSheet2Tag: { zh: '第 2 话 · 日常四格', ko: '2화 · 달콤한 일상' },
    comicSheet2Title: { zh: '《生活就是要甜甜的～》', ko: '《인생은 달콤해야지~》' },
    comicSheet2Desc: {
      zh: '纠结今天吃什么的时候，来一杯冰甜菠萝汁立刻元气满满！',
      ko: '오늘 뭐 먹지 고민될 땐 시원한 파인애플 주스 한 잔으로 충전!'
    },
    saveComicImg: { zh: '保存原图', ko: '원본 저장' },
    comicName: { zh: '四格漫画：《把好运分享给你》', ko: '4컷 만화: 《행운을 나눠줄게》' },
    comicMeta: { zh: '发现好运 · 分享菠萝汁 · 帮助朋友 · 开心庆祝', ko: '행운 발견 · 파인애플 주스 나눔 · 친구 돕기 · 함께 축하' },
    uploadComic: { zh: '导入四格图', ko: '4컷 만화 올리기' },
    animLabTitle: { zh: '角色动态姿势舞台', ko: '캐릭터 모션 스테이지' },
    animLabSub: { zh: '点击切换菠大炮的不同招牌动画状态', ko: '버튼을 눌러 파대포의 시그니처 움직임을 확인해 보세요' },
    uploadAnim: { zh: '导入动画/GIF', ko: '애니·GIF 올리기' },
    appsTitle: { zh: '菠大炮专属应用', ko: '파대포 전용 앱' },
    appsSub: {
      zh: '让菠大炮走进你的一天 · 每日记录与阳光幸运转盘',
      ko: '파대포가 하루에 들어오는 기록 앱 & 햇살 행운 룰렛'
    },
    appATag: { zh: '记录型 · 每日打卡', ko: '기록형 · 데일리' },
    appATitle: { zh: '好运分享日记', ko: '행운 나눔 일기' },
    appADesc: {
      zh: '每天 10 秒选心情印章 + 写一句小确幸，日历盖章、礼物罐收集、韩/中切换与 1080×1350 卡片导出。',
      ko: '매일 10초 기분 도장 + 한 줄 기록, 달력 도장, 선물함 수집, 한/중 전환 및 1080×1350 카드 저장.'
    },
    appBTag: { zh: '运势型 · 幸运转盘', ko: '운세형 · 행운 룰렛' },
    appBTitle: { zh: '阳光幸运一签', ko: '햇살 행운 한 장' },
    appBDesc: {
      zh: '30 条菠大炮鼓励向今日幸运签（同天结果固定）+ 3 秒平滑减速的 8 格自定义行动/午饭转盘。',
      ko: '파대포 말투의 오늘의 운세 30선(당일 결과 고정) + 3초 감속 8칸 커스텀 룰렛.'
    },
    previewBtn: { zh: '在此页试玩', ko: '여기서 바로 해보기' },
    previewingBtn: { zh: '正在预览', ko: '미리보기 중' },
    previewFallbackTitle: { zh: '应用预览', ko: '앱 미리보기' },
    closePreview: { zh: '收起预览', ko: '미리보기 닫기' },
    openBtn: { zh: '全屏打开 ↗', ko: '새 창에서 열기 ↗' },
    downloadPng: { zh: '下载 PNG 贴纸', ko: 'PNG 스티커 저장' },
    neighborsKicker: { zh: 'VISIT NEIGHBORS · 果核镇串门地图', ko: 'VISIT NEIGHBORS · 이웃 방 구경하기' },
    neighborsTitle: { zh: '顺路去其他果核邻居的房间坐坐', ko: '다른 과일 이웃의 방에도 들러 보세요' },
    neighborsMailBtn: { zh: '给菠大炮留一件小事', ko: '보대포에게 편지 남기기' },
    nb_pineapple: { zh: '菠大炮', ko: '보대포' },
    nb_strawberry: { zh: '草莓菜', ko: '딸기채' },
    nb_pomelo: { zh: '呆呆柚', ko: '멍유자' },
    nb_bergamot: { zh: '佛小柑', ko: '불소감' },
    nb_peach: { zh: '举重桃', ko: '역도복숭' },
    nb_grape: { zh: '葡小萄', ko: '포도리' },
    nb_apple: { zh: '青苹果', ko: '청사과' },
    nb_sugarapple: { zh: '释小迦', ko: '석가야' },
    footer: {
      zh: '© 果核镇 · 菠大炮（菠萝广播屋）',
      ko: '© 과핵진 · 보대포 (파인애플 방송집)'
    }
  };

  const PROFILE_CARDS = [
    {
      num: '01',
      title: { zh: '形态与永久特征', ko: '형태와 고정 특징' },
      body: {
        zh: '圆润菠萝胶囊身体搭配立体菱格纹与多层绿叶冠；黄色圆框墨镜与棕色厚底短靴固定保留。',
        ko: '볼록한 마름모 격자무늬가 있는 둥근 파인애플 몸체와 짙은 잎관. 노란 둥근 선글라스와 갈색 부츠가 트레이드마크.'
      }
    },
    {
      num: '02',
      title: { zh: '专属动词 · 日常工作', ko: '전용 동사 · 일상 업무' },
      body: {
        zh: '招呼 · 分享 · 祝福 → 分享。日常工作就是把好运、阳光和甜蜜的菠萝汁分给身边的人！',
        ko: '인사 · 공유 · 축복 → 나누기! 주변 사람들에게 행운과 달콤한 파인애플 주스를 나눠주는 게 일상이에요.'
      }
    },
    {
      num: '03',
      title: { zh: '核心道具 · 理由', ko: '핵심 소품 · 이유' },
      body: {
        zh: '有一颗炽热且仁义的心保护大家。核心道具是脸上的墨镜，把墨镜摘掉就会变得生气！',
        ko: '뜨겁고 의로운 마음으로 모두를 지켜요. 얼굴의 노란 선글라스가 핵심 소품이며, 벗으면 화난 모습으로 변해요!'
      }
    },
    {
      num: '04',
      title: { zh: '变形条件 · 扩展周边', ko: '변형 조건 · 굿즈 확장' },
      body: {
        zh: '遇到危险时浑身长出尖刺保护大家；可延伸四格漫画与公仔、贴纸、钥匙扣、桌面摆件及专属应用。',
        ko: '위험을 만나면 몸에 가시가 돋아 모두를 보호해요. 4컷 만화, 피규어, 스티커, 키링 및 캐릭터 앱으로 확장!'
      }
    }
  ];

  const STICKERS = [
    { id: 'happy', img: './assets/sprite/happy.png', zh: '开心闪亮', ko: '반짝 기쁨', lineZh: '多吃菠萝，好运常在！', lineKo: '오늘도 행운이 가득할 거야!' },
    { id: 'laugh', img: './assets/sprite/laugh.png', zh: '哈哈大笑', ko: '활짝 웃음', lineZh: '好东西要一起分享哈哈哈~', lineKo: '좋은 건 함께 나눠야 더 즐겁지!' },
    { id: 'cheer', img: './assets/sprite/cheer.png', zh: '加油打气', ko: '파이팅', lineZh: '你一定可以的！菠大炮挺你！', lineKo: '넌 할 수 있어! 파대포가 응원해!' },
    { id: 'surprised', img: './assets/sprite/surprised.png', zh: '惊喜发现', ko: '깜짝 놀람', lineZh: '哇！发现一棵四叶草！', lineKo: '와! 네잎클로버를 발견했어!' },
    { id: 'thinking', img: './assets/sprite/thinking.png', zh: '遇事思考', ko: '고민 중', lineZh: '先想一想，总会有办法！', lineKo: '먼저 생각해 보면 다 방법이 있어!' },
    { id: 'love', img: './assets/sprite/love.png', zh: '超级喜欢', ko: '하트 뿅뿅', lineZh: '最喜欢和大家贴贴分享啦~', lineKo: '모두와 함께하는 게 제일 좋아~' },
    { id: 'wink', img: './assets/sprite/wink.png', zh: '俏皮眨眼', ko: '윙크', lineZh: '今天份的小秘密幸运送给你~', lineKo: '오늘의 비밀 행운을 너에게 줄게~' },
    { id: 'proud', img: './assets/sprite/proud.png', zh: '点赞超棒', ko: '최고 따봉', lineZh: '我就知道你超厉害的！', lineKo: '역시 해낼 줄 알았어! 최고!' },
    { id: 'celebrate', img: './assets/sprite/celebrate.png', zh: '庆祝好运', ko: '행운 축하', lineZh: '好运来啦！！一起跳起来！', lineKo: '행운이 왔어!! 다 같이 점프!' },
    { id: 'calm', img: './assets/sprite/calm.png', zh: '晒太阳中', ko: '여유 만끽', lineZh: '晒晒太阳喝口果汁，超治愈~', lineKo: '햇살 아래서 주스 한 잔, 힐링 그 자체~' },
    { id: 'angry', img: './assets/sprite/angry.png', zh: '摘镜生气', ko: '버럭 화남', lineZh: '谁惹我们家小伙伴了？！', lineKo: '누가 우리 친구들을 괴롭혔어?!' },
    { id: 'pout', img: './assets/sprite/pout.png', zh: '鼓腮护短', ko: '뾰로통', lineZh: '再不休息我可要竖起小刺啦！', lineKo: '안 쉬고 무리하면 가시 세울 거야!' },
    { id: 'sad', img: './assets/sprite/sad.png', zh: '委屈抱抱', ko: '훌쩍 위로', lineZh: '昨天太累了吧，来抱抱喝口甜的~', lineKo: '어제 많이 힘들었지? 달콤한 거 마시자~' },
    { id: 'worried', img: './assets/sprite/worried.png', zh: '有点担心', ko: '걱정됨', lineZh: '别着急，咱们一起慢慢想办法。', lineKo: '조급해하지 마, 같이 천천히 해결하자.' },
    { id: 'startled', img: './assets/sprite/startled.png', zh: '吓一跳', ko: '허둥지둥', lineZh: '哎呀！差点把菠萝汁洒了！', lineKo: '어머! 주스 쏟을 뻔했네!' },
    { id: 'sleep', img: './assets/sprite/sleep.png', zh: '午睡充电', ko: '낮잠 충전', lineZh: '呼噜呼噜…充好电继续分享好运~', lineKo: '쿨쿨… 에너지 충전하고 다시 출동~' }
  ];

  const COMIC_PANELS = [
    {
      step: { zh: '第 1 格 · 发现好运', ko: '1컷 · 행운 발견' },
      img: './assets/sprite/surprised.png',
      bubble: { zh: '“咦？阳光草地上有一杯闪闪发光的菠萝汁和四叶草！”', ko: '“어? 햇살 풀밭에 반짝이는 파인애플 주스랑 클로버가!”' }
    },
    {
      step: { zh: '第 2 格 · 分享菠萝汁', ko: '2컷 · 파인애플 주스 나눔' },
      img: './assets/sprite/pose-share.png',
      bubble: { zh: '“好东西要一起分享！快尝一口冰镇的吧~”', ko: '“좋은 건 함께 나눠야지! 시원하게 한 모금 마셔봐~”' }
    },
    {
      step: { zh: '第 3 格 · 帮助朋友', ko: '3컷 · 친구 돕기' },
      img: './assets/sprite/pose-think.png',
      bubble: { zh: '“朋友遇到难题别慌！先想一想，总会有办法！”', ko: '“친구가 고민할 땐, 먼저 생각해 보면 다 방법이 있어!”' }
    },
    {
      step: { zh: '第 4 格 · 开心庆祝', ko: '4컷 · 다 함께 축하' },
      img: './assets/sprite/pose-clover.png',
      bubble: { zh: '“问题解决，好运来啦！多吃菠萝，好运常在！”', ko: '“해결 완료, 행운이 왔어! 오늘도 행운 가득!”' }
    }
  ];

  const VIDEO_SLOTS = [
    {
      id: 'intro',
      title: { zh: '① 角色介绍短视频', ko: '① 캐릭터 소개 숏폼' },
      hint: { zh: '可导入你的角色介绍 MP4/WebM 视频在此播放', ko: '캐릭터 소개 MP4/WebM 영상을 불러와 재생하세요' }
    },
    {
      id: 'appA',
      title: { zh: '② 好运分享日记演示视频', ko: '② 행운 나눔 일기 구동 영상' },
      hint: { zh: '可导入《好运分享日记》手机录屏演示', ko: '《행운 나눔 일기》 앱 구동 녹화 영상을 올려보세요' }
    },
    {
      id: 'appB',
      title: { zh: '③ 阳光幸运一签演示视频', ko: '③ 햇살 행운 한 장 구동 영상' },
      hint: { zh: '可导入《阳光幸运一签》抽签与转盘演示', ko: '《햇살 행운 한 장》 운세·룰렛 구동 영상을 올려보세요' }
    }
  ];

  const ANIM_MODES = [
    {
      id: 'walk',
      cls: 'pose-walk',
      img: './assets/sprite/hero.png',
      label: { zh: '行走巡逻', ko: '산책하기' },
      caption: { zh: '🍍 行走巡逻中：准备把好运分给路过的小伙伴~', ko: '🍍 산책 중: 지나가는 친구들에게 행운을 나눠줄 준비!' }
    },
    {
      id: 'share',
      cls: 'pose-share',
      img: './assets/sprite/pose-share.png',
      label: { zh: '分享菠萝汁', ko: '주스 나누기' },
      caption: { zh: '🍹 “好东西要一起分享！这杯甜甜的菠萝汁归你啦！”', ko: '🍹 “좋은 건 함께 나눠야지! 이 달콤한 주스 너 줄게!”' }
    },
    {
      id: 'think',
      cls: 'pose-think',
      img: './assets/sprite/pose-think.png',
      label: { zh: '遇事思考', ko: '생각하기' },
      caption: { zh: '💡 “先想一想，总会有办法的！”', ko: '💡 “먼저 생각해 보면 다 방법이 있을 거야!”' }
    },
    {
      id: 'jump',
      cls: 'pose-jump',
      img: './assets/sprite/pose-clover.png',
      label: { zh: '庆祝好运', ko: '행운 점프' },
      caption: { zh: '🍀 “好运来啦！跳起来迎接满满幸运~”', ko: '🍀 “행운이 왔어! 신나게 점프해 보자~”' }
    },
    {
      id: 'guard',
      cls: 'pose-guard',
      img: './assets/sprite/angry.png',
      label: { zh: '长刺护卫', ko: '가시 변신' },
      caption: { zh: '⚡ 遇到危险或摘下墨镜时：浑身长刺保护大家！', ko: '⚡ 위험이 닥치면 몸에 가시가 돋아 모두를 지켜요!' }
    }
  ];

  let lang = 'zh';
  try {
    const qLang = new URLSearchParams(window.location.search).get('lang');
    const saved = qLang || sessionStorage.getItem(TOWN_LANG_KEY) || localStorage.getItem('bodapao_home_lang');
    if (saved === 'ko' || saved === 'zh') lang = saved;
  } catch (_) {}
  try { sessionStorage.setItem(TOWN_LANG_KEY, lang); } catch (_) {}
  let activeSticker = STICKERS[0];
  let activeAnim = ANIM_MODES[0];
  let activePreviewApp = null;
  const PREVIEW_APPS = {
    appA: { src: './app-a/index.html', titleKey: 'appATitle' },
    appB: { src: './app-b/index.html', titleKey: 'appBTitle' }
  };

  function cssToken(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  function t(key) {
    const entry = TEXT[key];
    return entry ? (entry[lang] || entry.zh) : '';
  }

  function renderProfileCards() {
    const grid = document.getElementById('profile-grid');
    grid.innerHTML = '';
    PROFILE_CARDS.forEach((c) => {
      const div = document.createElement('article');
      div.className = 'profile-card';
      div.innerHTML = `
        <span class="profile-num">${c.num}</span>
        <h3>${c.title[lang]}</h3>
        <p>${c.body[lang]}</p>
      `;
      grid.appendChild(div);
    });
  }

  function updateSpotlight(st) {
    activeSticker = st;
    document.getElementById('spotlight-img').src = st.img;
    document.getElementById('spotlight-name').textContent = st[lang];
    document.getElementById('spotlight-line').textContent = `“${lang === 'ko' ? st.lineKo : st.lineZh}”`;
    const dl = document.getElementById('spotlight-download');
    dl.href = st.img;
    dl.download = `bodapao-${st.id}.png`;
    dl.textContent = t('downloadPng');
  }

  function renderStickers() {
    const grid = document.getElementById('sticker-grid');
    grid.innerHTML = '';
    STICKERS.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sticker-tile ${activeSticker.id === st.id ? 'active' : ''}`;
      btn.innerHTML = `<img src="${st.img}" alt="${st[lang]}" /><span>${st[lang]}</span>`;
      btn.addEventListener('click', () => {
        updateSpotlight(st);
        renderStickers();
      });
      grid.appendChild(btn);
    });
    updateSpotlight(activeSticker);
  }

  function renderComicPanels() {
    const wrap = document.getElementById('comic-panels');
    wrap.innerHTML = '';
    COMIC_PANELS.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'comic-panel';
      card.innerHTML = `
        <span class="comic-step">${p.step[lang]}</span>
        <img src="${p.img}" alt="${p.step[lang]}" />
        <div class="comic-bubble">${p.bubble[lang]}</div>
      `;
      wrap.appendChild(card);
    });
  }

  function renderAnimLab() {
    const row = document.getElementById('anim-btn-row');
    row.innerHTML = '';
    ANIM_MODES.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `anim-pill ${activeAnim.id === m.id ? 'active' : ''}`;
      btn.textContent = m.label[lang];
      btn.addEventListener('click', () => {
        activeAnim = m;
        document.getElementById('custom-anim-video').classList.add('hidden');
        const actor = document.getElementById('anim-actor');
        actor.classList.remove('hidden', 'pose-walk', 'pose-think', 'pose-share', 'pose-jump', 'pose-guard');
        actor.classList.add(m.cls);
        document.getElementById('anim-actor-img').src = m.img;
        document.getElementById('anim-caption').textContent = m.caption[lang];
        renderAnimLab();
      });
      row.appendChild(btn);
    });
    document.getElementById('anim-caption').textContent = activeAnim.caption[lang];
  }

  function renderVideoSlots() {
    const wrap = document.getElementById('video-slots');
    wrap.innerHTML = '';
    VIDEO_SLOTS.forEach((slot) => {
      const card = document.createElement('div');
      card.className = 'card video-slot';
      card.innerHTML = `
        <h3>${slot.title[lang]}</h3>
        <div class="video-box" id="vbox-${slot.id}">
          <span class="video-placeholder">${slot.hint[lang]}</span>
        </div>
        <label class="mini-btn">
          <span>${lang === 'ko' ? 'MP4 영상 선택' : '选择本地视频'}</span>
          <input type="file" accept="video/*" data-slot="${slot.id}" hidden />
        </label>
      `;
      const inp = card.querySelector('input');
      inp.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        const box = document.getElementById(`vbox-${slot.id}`);
        box.innerHTML = '';
        const v = document.createElement('video');
        v.src = url;
        v.controls = true;
        v.playsInline = true;
        box.appendChild(v);
      });
      wrap.appendChild(card);
    });
  }

  // --- 内置 15 秒 Canvas 短片剧场 ---
  const REEL_SCENES = [
    {
      imgSrc: './assets/sprite/hero.png',
      title: { zh: '分镜 1 / 5 · 阳光登场', ko: '장면 1 / 5 · 햇살 등장' },
      sub: { zh: '嗨！我是阳光幸运星 菠大炮 🍍', ko: '안녕! 나는 햇살 행운요정 파대포야 🍍' },
      bgToken: '--bdp-reel-bg-1'
    },
    {
      imgSrc: './assets/sprite/pose-share.png',
      title: { zh: '分镜 2 / 5 · 分享甜蜜', ko: '장면 2 / 5 · 달콤한 나눔' },
      sub: { zh: '好东西要一起分享！请你喝菠萝汁~', ko: '좋은 건 함께 나눠야지! 파인애플 주스 마셔~' },
      bgToken: '--bdp-reel-bg-2'
    },
    {
      imgSrc: './assets/sprite/pose-think.png',
      title: { zh: '分镜 3 / 5 · 遇事思考', ko: '장면 3 / 5 · 문제 해결' },
      sub: { zh: '先想一想，总会有办法的！💡', ko: '먼저 생각해 보면 다 방법이 있어! 💡' },
      bgToken: '--bdp-reel-bg-3'
    },
    {
      imgSrc: './assets/sprite/angry.png',
      title: { zh: '分镜 4 / 5 · 守护大家', ko: '장면 4 / 5 · 친구 보호' },
      sub: { zh: '遇到危险就浑身长刺，全力保护小伙伴！', ko: '위험이 오면 가시가 돋아 모두를 지켜낼게!' },
      bgToken: '--bdp-reel-bg-4'
    },
    {
      imgSrc: './assets/sprite/pose-clover.png',
      title: { zh: '分镜 5 / 5 · 好运来啦', ko: '장면 5 / 5 · 행운 도착' },
      sub: { zh: '多吃菠萝，好运常在！果核镇 · 菠萝广播屋 🍀', ko: '오늘도 행운 가득! 과핵진 파인애플 방송집 🍀' },
      bgToken: '--bdp-reel-bg-5'
    }
  ];

  const reelImages = {};
  REEL_SCENES.forEach((s) => {
    const im = new Image();
    im.src = s.imgSrc;
    reelImages[s.imgSrc] = im;
  });

  let reelPlaying = false;
  let reelStart = 0;
  let reelElapsed = 0;
  let reelRaf = null;
  const REEL_DURATION = 15000;

  function drawReelFrame(ms) {
    const canvas = document.getElementById('reel-canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const sceneLen = REEL_DURATION / REEL_SCENES.length;
    const idx = Math.min(Math.floor(ms / sceneLen), REEL_SCENES.length - 1);
    const localT = (ms % sceneLen) / sceneLen;
    const sc = REEL_SCENES[idx];

    ctx.fillStyle = cssToken(sc.bgToken);
    ctx.fillRect(0, 0, W, H);

    // 装饰波点与光圈
    ctx.fillStyle = cssToken('--bdp-reel-halo');
    ctx.beginPath();
    ctx.arc(W / 2, H / 2 - 20, 175 + Math.sin(ms * 0.005) * 10, 0, Math.PI * 2);
    ctx.fill();

    const img = reelImages[sc.imgSrc];
    if (img && img.complete && img.naturalWidth > 0) {
      const bob = Math.sin(ms * 0.008) * 12;
      const scale = 0.92 + Math.min(localT * 4, 1) * 0.08;
      const drawSize = 290 * scale;
      ctx.drawImage(img, W / 2 - drawSize / 2, H / 2 - drawSize / 2 - 28 + bob, drawSize, drawSize);
    }

    // 底部字幕条
    ctx.fillStyle = cssToken('--bdp-reel-sub-bg');
    ctx.beginPath();
    ctx.roundRect(80, H - 108, W - 160, 74, 20);
    ctx.fill();

    ctx.fillStyle = cssToken('--bdp-reel-sub-ink');
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px "Noto Sans SC", "Noto Sans KR", sans-serif';
    ctx.fillText(sc.sub[lang], W / 2, H - 62);

    // 进度条
    ctx.fillStyle = cssToken('--bdp-reel-track');
    ctx.fillRect(0, H - 8, W, 8);
    ctx.fillStyle = cssToken('--bdp-main');
    ctx.fillRect(0, H - 8, (ms / REEL_DURATION) * W, 8);

    const sec = Math.floor(ms / 1000);
    document.getElementById('reel-scene-label').textContent = sc.title[lang];
    document.getElementById('reel-time-label').textContent = `00:${String(sec).padStart(2, '0')} / 00:15`;
  }

  function tickReel(now) {
    if (!reelPlaying) return;
    reelElapsed = now - reelStart;
    if (reelElapsed >= REEL_DURATION) {
      reelElapsed = 0;
      reelPlaying = false;
      document.getElementById('btn-play-reel').textContent = t('playReel');
      drawReelFrame(0);
      return;
    }
    drawReelFrame(reelElapsed);
    reelRaf = requestAnimationFrame(tickReel);
  }

  const officialVideos = Array.from(document.querySelectorAll('.bdp-reel-video'));

  function pauseReelCanvas() {
    if (!reelPlaying) return;
    reelPlaying = false;
    document.getElementById('btn-play-reel').textContent = t('playReel');
    if (reelRaf) {
      cancelAnimationFrame(reelRaf);
      reelRaf = null;
    }
  }

  function pauseAllBdpVideos(exceptEl = null) {
    document.querySelectorAll('#panel-videos video').forEach((v) => {
      if (v !== exceptEl && !v.paused) v.pause();
    });
  }

  officialVideos.forEach((vid) => {
    vid.addEventListener('play', () => {
      pauseReelCanvas();
      pauseAllBdpVideos(vid);
    });
  });

  document.getElementById('btn-play-reel').addEventListener('click', () => {
    reelPlaying = !reelPlaying;
    const btn = document.getElementById('btn-play-reel');
    if (reelPlaying) {
      pauseAllBdpVideos();
      btn.textContent = t('pauseReel');
      reelStart = performance.now() - reelElapsed;
      reelRaf = requestAnimationFrame(tickReel);
    } else {
      btn.textContent = t('playReel');
      if (reelRaf) cancelAnimationFrame(reelRaf);
    }
  });

  // --- 全局文字刷新 ---
  function renderTexts() {
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'zh-CN';
    document.title = t('pageTitle');
    document.getElementById('t-backTown').textContent = t('backTown');
    document.getElementById('t-zonePill').textContent = t('zonePill');
    document.getElementById('t-mailBtn').textContent = t('mailBtn');
    document.getElementById('btn-lang').textContent = t('langToggle');
    document.getElementById('t-heroBadge').textContent = t('heroBadge');
    document.getElementById('t-heroName').textContent = t('heroName');
    document.getElementById('t-heroQuote').textContent = t('heroQuote');
    document.getElementById('t-c1').textContent = t('c1');
    document.getElementById('t-c2').textContent = t('c2');
    document.getElementById('t-c3').textContent = t('c3');
    document.getElementById('t-tabChar').textContent = t('tabChar');
    document.getElementById('t-tabStickers').textContent = t('tabStickers');
    document.getElementById('t-tabVideos').textContent = t('tabVideos');
    document.getElementById('t-tabAnime').textContent = t('tabAnime');
    document.getElementById('t-tabApps').textContent = t('tabApps');
    document.getElementById('t-charSectionTitle').textContent = t('charSectionTitle');
    document.getElementById('t-charSectionSub').textContent = t('charSectionSub');
    document.getElementById('t-sheetTitle').textContent = t('sheetTitle');
    document.getElementById('t-posesTitle').textContent = t('posesTitle');
    document.getElementById('t-stickerTitle').textContent = t('stickerTitle');
    document.getElementById('t-stickerSub').textContent = t('stickerSub');
    document.getElementById('t-exprSheetTitle').textContent = t('exprSheetTitle');
    document.getElementById('t-videoTitle').textContent = t('videoTitle');
    document.getElementById('t-videoSub').textContent = t('videoSub');
    document.getElementById('t-shortReelsTag').textContent = t('shortReelsTag');
    document.getElementById('t-shortReelsTitle').textContent = t('shortReelsTitle');
    document.getElementById('t-shortReelsHint').textContent = t('shortReelsHint');
    document.getElementById('t-bdpVid1Title').textContent = t('bdpVid1Title');
    document.getElementById('t-bdpVid1Desc').textContent = t('bdpVid1Desc');
    document.getElementById('t-bdpVid2Title').textContent = t('bdpVid2Title');
    document.getElementById('t-bdpVid2Desc').textContent = t('bdpVid2Desc');
    document.getElementById('t-reelTag').textContent = t('reelTag');
    document.getElementById('t-reelTitle').textContent = t('reelTitle');
    document.getElementById('btn-play-reel').textContent = reelPlaying ? t('pauseReel') : t('playReel');
    document.getElementById('t-animeTitle').textContent = t('animeTitle');
    document.getElementById('t-animeSub').textContent = t('animeSub');
    document.getElementById('t-officialComicTag').textContent = t('officialComicTag');
    document.getElementById('t-officialComicTitle').textContent = t('officialComicTitle');
    document.getElementById('t-officialComicSub').textContent = t('officialComicSub');
    document.getElementById('t-comicSheet1Tag').textContent = t('comicSheet1Tag');
    document.getElementById('t-comicSheet1Title').textContent = t('comicSheet1Title');
    document.getElementById('t-comicSheet1Desc').textContent = t('comicSheet1Desc');
    document.getElementById('t-comicSheet1Save').textContent = t('saveComicImg');
    document.getElementById('t-comicSheet2Tag').textContent = t('comicSheet2Tag');
    document.getElementById('t-comicSheet2Title').textContent = t('comicSheet2Title');
    document.getElementById('t-comicSheet2Desc').textContent = t('comicSheet2Desc');
    document.getElementById('t-comicSheet2Save').textContent = t('saveComicImg');
    document.getElementById('t-comicName').textContent = t('comicName');
    document.getElementById('t-comicMeta').textContent = t('comicMeta');
    document.getElementById('t-uploadComic').textContent = t('uploadComic');
    document.getElementById('t-animLabTitle').textContent = t('animLabTitle');
    document.getElementById('t-animLabSub').textContent = t('animLabSub');
    document.getElementById('t-uploadAnim').textContent = t('uploadAnim');
    document.getElementById('t-appsTitle').textContent = t('appsTitle');
    document.getElementById('t-appsSub').textContent = t('appsSub');
    document.getElementById('t-appATag').textContent = t('appATag');
    document.getElementById('t-appATitle').textContent = t('appATitle');
    document.getElementById('t-appADesc').textContent = t('appADesc');
    document.getElementById('t-appBTag').textContent = t('appBTag');
    document.getElementById('t-appBTitle').textContent = t('appBTitle');
    document.getElementById('t-appBDesc').textContent = t('appBDesc');
    document.getElementById('t-previewA').textContent = activePreviewApp === 'appA' ? t('previewingBtn') : t('previewBtn');
    document.getElementById('t-previewB').textContent = activePreviewApp === 'appB' ? t('previewingBtn') : t('previewBtn');
    document.getElementById('t-openA').textContent = t('openBtn');
    document.getElementById('t-openB').textContent = t('openBtn');
    document.getElementById('btn-switch-appA').textContent = t('appATitle');
    document.getElementById('btn-switch-appB').textContent = t('appBTitle');
    document.getElementById('btn-close-preview').textContent = t('closePreview');
    document.getElementById('phone-preview-title').textContent = activePreviewApp
      ? t(PREVIEW_APPS[activePreviewApp].titleKey)
      : t('previewFallbackTitle');
    document.getElementById('t-neighborsKicker').textContent = t('neighborsKicker');
    document.getElementById('t-neighborsTitle').textContent = t('neighborsTitle');
    document.getElementById('t-neighborsMailBtn').textContent = t('neighborsMailBtn');
    ['pineapple', 'strawberry', 'pomelo', 'bergamot', 'peach', 'grape', 'apple', 'sugarapple'].forEach((id) => {
      const el = document.getElementById(`t-nb-${id}`);
      if (el) el.textContent = t(`nb_${id}`);
    });
    document.getElementById('t-footer').textContent = t('footer');
  }

  function renderAll() {
    renderTexts();
    renderProfileCards();
    renderStickers();
    renderComicPanels();
    renderAnimLab();
    renderVideoSlots();
    drawReelFrame(reelElapsed);
  }

  // 标签切换
  document.querySelectorAll('.tab-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-item').forEach((b) => {
        const active = b.dataset.tab === target;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.classList.toggle('hidden', p.id !== `panel-${target}`);
      });
      if (target === 'videos') {
        drawReelFrame(reelElapsed);
      } else {
        pauseReelCanvas();
        pauseAllBdpVideos();
      }
    });
  });

  // 语言切换
  document.getElementById('btn-lang').addEventListener('click', () => {
    lang = lang === 'zh' ? 'ko' : 'zh';
    try { sessionStorage.setItem(TOWN_LANG_KEY, lang); } catch (_) {}
    try { localStorage.setItem('bodapao_home_lang', lang); } catch (_) {}
    renderAll();
    if (activePreviewApp) {
      const frame = document.getElementById('app-preview-frame');
      try {
        frame.contentWindow?.postMessage({ type: 'bodapao-lang', lang }, window.location.origin);
      } catch (_) {}
    }
  });

  // 四格漫画上传替换
  document.getElementById('input-comic-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    document.getElementById('custom-comic-img').src = url;
    document.getElementById('custom-comic-preview').classList.remove('hidden');
  });

  // 动画上传替换
  document.getElementById('input-anim-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const actor = document.getElementById('anim-actor');
    const vid = document.getElementById('custom-anim-video');
    if (file.type.startsWith('video/')) {
      actor.classList.add('hidden');
      vid.src = url;
      vid.classList.remove('hidden');
    } else {
      vid.classList.add('hidden');
      actor.classList.remove('hidden', 'pose-walk', 'pose-think', 'pose-share', 'pose-jump', 'pose-guard');
      document.getElementById('anim-actor-img').src = url;
    }
    document.getElementById('anim-caption').textContent = file.name;
  });

  // 应用页内嵌试玩
  function syncPreviewButtons() {
    document.querySelectorAll('.preview-app-btn').forEach((btn) => {
      const isCurrent = btn.dataset.app === activePreviewApp;
      btn.classList.toggle('is-active', isCurrent);
      btn.textContent = isCurrent ? t('previewingBtn') : t('previewBtn');
    });
    document.querySelectorAll('.preview-switch-btn').forEach((btn) => {
      const isCurrent = btn.dataset.app === activePreviewApp;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });
  }

  function openAppPreview(appKey, shouldScroll = true) {
    const cfg = PREVIEW_APPS[appKey];
    if (!cfg) return;
    const wrap = document.getElementById('phone-preview-wrap');
    const wasHidden = wrap.classList.contains('hidden');
    activePreviewApp = appKey;
    const frame = document.getElementById('app-preview-frame');
    document.getElementById('phone-preview-title').textContent = t(cfg.titleKey);
    const nextUrl = `${cfg.src}?lang=${lang}&v=4`;
    if (frame.getAttribute('src') !== nextUrl) {
      frame.setAttribute('src', nextUrl);
    }
    wrap.classList.remove('hidden');
    syncPreviewButtons();
    if (shouldScroll && wasHidden) {
      wrap.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    }
  }

  document.querySelectorAll('.preview-app-btn').forEach((btn) => {
    btn.addEventListener('click', () => openAppPreview(btn.dataset.app, true));
  });

  document.querySelectorAll('.preview-switch-btn').forEach((btn) => {
    btn.addEventListener('click', () => openAppPreview(btn.dataset.app, false));
  });

  document.getElementById('btn-close-preview').addEventListener('click', () => {
    activePreviewApp = null;
    document.getElementById('phone-preview-wrap').classList.add('hidden');
    document.getElementById('app-preview-frame').setAttribute('src', 'about:blank');
    syncPreviewButtons();
  });

  // 图片灯箱放大
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('zoomable-img')) {
      document.getElementById('lightbox-img').src = e.target.src;
      document.getElementById('lightbox').classList.remove('hidden');
    }
  });
  document.getElementById('lightbox-close').addEventListener('click', () => {
    document.getElementById('lightbox').classList.add('hidden');
  });
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') {
      document.getElementById('lightbox').classList.add('hidden');
    }
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.getElementById('lightbox').classList.add('hidden');
    }
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    let saved;
    try { saved = sessionStorage.getItem(TOWN_LANG_KEY); } catch (_) {}
    if ((saved === 'zh' || saved === 'ko') && saved !== lang) {
      lang = saved;
      renderAll();
    }
  });

  renderAll();
})();
