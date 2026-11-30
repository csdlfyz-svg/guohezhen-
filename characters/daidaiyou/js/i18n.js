/* 呆呆柚 / 멍유자 — 集中式双语词典 (TEXT = { key: { zh, ko } }) */
(function (global) {
  'use strict';

  const LANG_KEY = 'daidaiyou_lang_v1';
  const TOWN_LANG_KEY = 'guohe_lang_v1';

  const TEXT = {
    // 品牌与通用导航
    charName: { zh: '呆呆柚', ko: '멍유자' },
    charRole: { zh: '元气零食分享官', ko: '활력 간식 쉐어러' },
    siteTitle: { zh: '呆呆柚的房间', ko: '멍유자의 방' },
    homePageTitle: { zh: '呆呆柚的房间 · 果核镇溪畔木桥', ko: '멍유자의 방 · 과핵진 시냇가 나무다리' },
    townBack: { zh: '果核镇', ko: '과핵진' },
    roomZoneBadge: { zh: '溪畔木桥', ko: '시냇가 나무다리' },
    leaveNoteBtn: { zh: '留一件小事', ko: '소소한 메모' },
    installBtn: { zh: '安装主屏', ko: '홈 화면 추가' },
    backHome: { zh: '呆呆柚的房间', ko: '멍유자의 방' },
    langBtn: { zh: '한국어', ko: '中文' },

    // 主页 Hero（呆呆柚溪畔木桥专属文案）
    heroTag1: { zh: '果核镇 · 元气零食分享官', ko: '과핵진 · 활력 간식 쉐어러' },
    heroTag2: { zh: '溪畔木桥', ko: '시냇가 나무다리' },
    heroHeadline: { zh: '慢半拍也没关系，\n来桥边吃片柚子干。', ko: '반 박자 느려도 괜찮아,\n나무다리에서 유자칩 하나.' },
    heroDefaultBubble: {
      zh: '今天也在好好照顾自己，呆呆柚给你留了柚子干！',
      ko: '오늘도 스스로를 잘 챙겼네, 멍유자가 유자칩 아껴 뒀어!'
    },
    btnPoke: { zh: '戳一戳呆呆柚', ko: '멍유자 톡톡' },
    btnLeaveNoteHero: { zh: '留一件小事', ko: '소소한 메모' },
    nookThink: { zh: '摸下巴', ko: '턱 괴기' },
    nookYuzu: { zh: '闻柚香', ko: '유자 향' },
    nookSnack: { zh: '递零食', ko: '간식 나눔' },
    nookNight: { zh: '说晚安', ko: '굿나잇' },
    leafPerkBadge: { zh: '🌿 闻到柚子香，绿叶立起来啦！', ko: '🌿 유자 향에 초록 잎이 쫑긋!' },
    snackOfferBadge: { zh: '🍬 递给你一包元气柚子干~', ko: '🍬 활력 유자칩 한 봉지 건네줄게~' },

    // 7 个主标签
    tabRole: { zh: '角色', ko: '캐릭터' },
    tabExpr: { zh: '表情', ko: '표정' },
    tabApps: { zh: '应用', ko: '앱' },
    tabVideo: { zh: '视频', ko: '영상' },
    tabComic: { zh: '漫画', ko: '만화' },
    tabProps: { zh: '道具', ko: '소품' },
    tabMerch: { zh: '周边', ko: '굿즈' },

    // 道具与周边概念展柜
    propTapAria: { zh: '轻点元气柚子干听呆呆柚说一句', ko: '활력 유자칩을 눌러 멍유자의 한마디 듣기' },
    propTapHint: { zh: '点柚子干听一句彩蛋', ko: '유자칩 눌러 한마디 듣기' },
    propBubbleSpeaker: { zh: '呆呆柚慢悠悠地说', ko: '멍유자의 느긋한 한마디' },
    propQuote0: {
      zh: '「刚晒好的一袋酥脆元气柚子干，清甜微酸不腻口，先分你一半呀。」',
      ko: '“갓 말린 바삭한 활력 유자칩이야! 상큼달콤하니까 반 나눠 먹자.”'
    },
    propQuote1: {
      zh: '「赶工累了的时候别硬撑，撕开一包柚子干慢慢嚼，时间就会跟着慢半拍。」',
      ko: '“마감하느라 지쳤을 땐 무리하지 마. 유자칩 천천히 씹으면 시간도 반 박자 느려져.”'
    },
    propQuote2: {
      zh: '「哎呀，闻到袋子里的清新柚子香啦——我头顶的绿叶都精神地立起来咯！」',
      ko: '“우와, 봉지 속 상큼한 유자 향이야! 내 머리 위 초록 잎이 쫑긋 서 버렸어!”'
    },
    propQuote3: {
      zh: '「桥下的溪水都在慢慢流呢……这里没人催你，边发呆边吃片柚子干吧。」',
      ko: '“다리 아래 시냇물도 천천히 흐르잖아…… 여긴 재촉하는 사람 없으니 유자칩 먹으며 쉬자.”'
    },
    propBadge: { zh: '随身道具 · 01', ko: '전용 소품 · 01' },
    propTitle: { zh: '元气柚子干', ko: '활력 유자칩' },
    propDesc: {
      zh: '呆呆柚随身揣着、见人就分的招牌小零食——青金渐变密封袋里装着低温慢烘的黄金文旦柚果干，入口清甜带一丝微酸果香。每次递给赶工疲惫的邻居一袋，他头顶的绿叶都会精神地立起来。',
      ko: '멍유자가 늘 품에 챙겨 다니며 이웃에게 건네는 시그니처 간식입니다. 청금빛 지퍼 파우치에 저온 건조한 황금 유자칩이 담겨 있어 상큼달콤하며, 지친 친구에게 건넬 때마다 머리 위 초록 잎이 쫑긋 섭니다.'
    },
    propSpec1Label: { zh: '常驻据点', ko: '상주 거점' },
    propSpec1Val: { zh: '溪畔木桥 · 阳光桥栏边', ko: '시냇가 나무다리 · 햇살 난간' },
    propSpec2Label: { zh: '风味秘诀', ko: '풍미 비결' },
    propSpec2Val: { zh: '低温慢烘黄金柚片 · 原味 / 蜂蜜 / 桂花 / 乌龙', ko: '저온 건조 황금 유자 슬라이스 · 오리지널/꿀/계화/우롱' },
    propSpec3Label: { zh: '奇妙反应', ko: '신비한 효과' },
    propSpec3Val: { zh: '撕开一袋边吃边发呆，周围忙碌的节奏也会放慢两拍', ko: '봉지를 뜯어 천천히 먹으며 멍때리면 바쁜 시간도 두 박자 느려짐' },
    propPokeBtn: { zh: '拆一袋柚子干听一句', ko: '유자칩 한 봉지 톡 뜯어보기' },
    showcaseZoomBtn: { zh: '大图细看', ko: '크게 보기' },
    merchNoticeBadge: { zh: '概念展示 · 不售卖', ko: '컨셉 전시 · 비매품' },
    merchNonCommPill: { zh: '仅展示 · 非卖品', ko: '전시 전용 · 비매품' },
    merchSectionTitle: { zh: '溪畔木桥 · 实体周边概念展柜', ko: '시냇가 나무다리 · 굿즈 컨셉 쇼케이스' },
    merchSectionSub: {
      zh: '以下为呆呆柚世界观衍生实物提案，仅作工艺与视觉概念展示，不标注价格亦不售卖。',
      ko: '멍유자 세계관을 담은 굿즈 컨셉 제안입니다. 공정과 비주얼 전시 전용이며 판매하지 않습니다.'
    },
    specMaterialLabel: { zh: '概念材质', ko: '컨셉 소재' },
    specSizeLabel: { zh: '参考尺寸', ko: '참고 규격' },
    specCraftLabel: { zh: '工艺亮点', ko: '제작 포인트' },
    saveConceptBtn: { zh: '保存概念图', ko: '컨셉 이미지 저장' },
    merch1Title: { zh: '呆呆柚慢时光沙漏摆件', ko: '멍유자 슬로우 타임 모래시계' },
    merch1Desc: {
      zh: '以温润蜂蜜橡木搭起的小桌面计时沙漏，顶盖趴着一颗柔软植绒黄金文旦柚；翻过来发五分钟呆，看着细金沙慢慢落完，紧绷的节奏就缓下来。',
      ko: '따뜻한 허니 오크 원목과 투명 유리로 만든 데스크 모래시계. 윗면에는 보송보송한 플로킹 황금 유자 피규어가 올라가 있어 5분의 여유를 선물합니다.'
    },
    merch1Mat: { zh: '温润蜂蜜橡木 · 吹制玻璃 · 植绒小柚', ko: '허니 오크 원목 · 블로우 유리 · 플로킹 유자' },
    merch1Size: { zh: '约 Ø7.5 × 14.5 cm（约 5 分钟流沙）', ko: '약 Ø7.5 × 14.5 cm (약 5분 모래시계)' },
    merch1Craft: { zh: '顶盖植绒立体果蒂 + 细密浅金沙粒', ko: '상단 플로킹 입체 유자 장식 + 고운 골드 샌드' },
    merch2Title: { zh: '青布包刺绣胸针', ko: '청록 천 가방 자수 브로치' },
    merch2Desc: {
      zh: '把呆呆柚斜挎的橄榄绿小布包按微缩比例做成绒面刺绣别针，翻盖处点缀一颗浅黄刺绣果扣，包角还挂着一枚会轻轻晃动的小柚子挂坠。',
      ko: '멍유자의 올리브 그린 천 가방을 미니어처 펠트 자수 브로치로 옮겼습니다. 노란 유자 자수 단추와 달랑거리는 작은 유자 참이 포인트예요.'
    },
    merch2Mat: { zh: '橄榄绿羊毛毡 · 棉线刺绣 · 合金别针', ko: '올리브 울 펠트 · 면사 자수 · 합금 브로치' },
    merch2Size: { zh: '约 4.5 × 4.2 cm（轻巧徽章款）', ko: '약 4.5 × 4.2 cm (미니 배지 타입)' },
    merch2Craft: { zh: '手工锁边翻盖 + 立体小柚子金属坠', ko: '수작업 스티치 덮개 + 입체 유자 참 장식' },

    // 主页双应用卡片
    cardRecordTag: { zh: '记录型', ko: '기록형' },
    cardGameTag: { zh: '游戏型', ko: '게임형' },
    appACardTitle: { zh: '柚子晚安电台', ko: '유자 굿나잇 라디오' },
    appACardDesc: {
      zh: '每晚睡前 10 秒写下一件小疲惫，呆呆柚帮你拿小扫帚扫走烦恼并道晚安，盖章收集风味柚子干。',
      ko: '매일 자기 전 10초! 피로나 고민을 적으면 멍유자가 빗자루로 싹 쓸어주고 굿나잇 도장을 찍어줘요.'
    },
    appAPill1: { zh: '10 秒打卡', ko: '10초 기록' },
    appAPill2: { zh: '零负罪感', ko: '벌점 없음' },
    appAPill3: { zh: '风味收藏', ko: '간식 도감' },
    appACardBtn: { zh: '打开《柚子晚安电台》 →', ko: '《유자 굿나잇 라디오》 열기 →' },

    appBCardTitle: { zh: '给疲惫朋友递柚子干', ko: '지친 친구에게 유자칩 건네기' },
    appBCardDesc: {
      zh: '30 秒内给窗口里赶工疲惫的朋友递上柚子干，躲开催促喇叭，5 连击触发「一发呆时间变慢」！',
      ko: '30초 동안 지친 친구들에게 유자칩을 건네고 재촉 확성기는 피하세요! 5콤보 시 시간 슬로우 발동!'
    },
    appBPill1: { zh: '连击加分', ko: '콤보 보너스' },
    appBPill2: { zh: '发呆减速', ko: '시간 슬로우' },
    appBPill3: { zh: '战绩存图', ko: '결과 카드' },
    appBCardBtn: { zh: '打开《给疲惫朋友递柚子干》 →', ko: '《유자칩 건네기》 열기 →' },

    statMonthLabel: { zh: '本月', ko: '이번 달' },
    statDaysUnit: { zh: '天', ko: '일' },
    statBestPrefix: { zh: '最高', ko: '최고' },
    statScoreUnit: { zh: '分', ko: '점' },

    // 主页互动台词
    speechThink: {
      zh: '嗯……让我想想哦（摸下巴）……今天要不要先去安静角落歇五分钟呢？',
      ko: '음…… 잠깐 생각해 볼게 (턱 만지작)…… 오늘은 조용한 구석에서 5분만 쉬어볼까?'
    },
    speechYuzu: {
      zh: '哇，是清新的柚子香！看到你开心，我头顶的绿叶都精神地立起来啦！',
      ko: '우와, 상큼한 유자 향이야! 네가 웃으니까 내 머리 위 초록 잎이 쫑긋 서 버렸어!'
    },
    speechSnack: {
      zh: '赶工辛苦啦，脸色有点累呢。先接住这包柚子干，我陪你慢慢恢复元气~',
      ko: '마감하느라 고생했어, 좀 지쳐 보여. 이 유자칩 먼저 받아! 천천히 기운 차릴 때까지 옆에 있을게~'
    },
    speechGoodnight: {
      zh: '我已经把镇上的角落都扫干净啦！今天也辛苦了，盖好被子，晚安哟。',
      ko: '마을 구석구석 깨끗하게 쓸어 뒀어! 오늘도 수고 많았어. 이불 꼭 덮고 잘 자, 굿나잇.'
    },
    speechProud: {
      zh: '哇塞！你今天超级棒的！头顶绿叶精神满格，送你一包特大号柚子干！',
      ko: '우와! 오늘 정말 최고였어! 초록 잎이 활짝 섰어, 특대 유자칩 선물할게!'
    },
    speechSurprised: {
      zh: '呀！被你戳到啦，我慢半拍才反应过来呢，嘿嘿~',
      ko: '앗! 방금 톡 건드렸지? 반 박자 늦게 놀랐네, 헤헤~'
    },

    // 「角色」档案卡
    profileSectionTitle: { zh: '呆呆柚 · 角色档案', ko: '멍유자 · 캐릭터 프로필' },
    profileSectionSub: { zh: '住在果核镇溪畔木桥的元气零食分享官', ko: '과핵진 시냇가 나무다리에 사는 활력 간식 쉐어러' },
    traitPosLabel: { zh: '角色定位', ko: '포지션' },
    traitPosVal: { zh: '元气零食分享官', ko: '활력 간식 쉐어러' },
    traitPersLabel: { zh: '性格设定', ko: '성격' },
    traitPersVal: { zh: '温柔、乐观、慢半拍但非常热心', ko: '다정함 · 낙천적 · 반 박자 느리지만 열정적' },
    traitHabitLabel: { zh: '习惯与反应', ko: '버릇과 반응' },
    traitHabitVal: { zh: '思考时摸下巴；闻到柚子香或见朋友开心时，头顶绿叶精神立起', ko: '생각할 때 턱 만지기 · 유자 향이나 친구 미소에 초록 잎 쫑긋' },
    traitPowerLabel: { zh: '专属能力', ko: '고유 능력' },
    traitPowerVal: { zh: '一发呆，周围的时间就会慢下来', ko: '멍때리면 주변의 시간이 천천히 흐른다' },
    traitLikeLabel: { zh: '喜好与雷点', ko: '호불호' },
    traitLikeVal: { zh: '喜欢安静的角落 · 极度讨厌被催促', ko: '조용한 구석 좋아함 · 재촉받는 건 딱 질색' },
    traitDutyLabel: { zh: '镇上日常分工', ko: '마을 담당 역할' },
    traitDutyVal: { zh: '打扫卫生、给疲惫朋友递柚子干、每天对大家说晚安', ko: '마을 청소 · 지친 친구에게 유자칩 건네기 · 모두에게 굿나잇' },

    // 「表情」标签图鉴（20 枚官方表情包 + 合集原图 + 6 套 3D 互动立绘）
    galleryTitle: { zh: '呆呆柚表情包 & 互动立绘', ko: '멍유자 이모티콘 20종 & 3D 표정' },
    gallerySub: { zh: '点击任意表情可高清预览或保存使用，立绘可联动上方展台', ko: '이모티콘을 눌러 크게 보거나 저장하고, 3D 표정으로 위 무대와 소통해요' },
    exprSubStickers: { zh: '20 枚表情包', ko: '이모티콘 20종' },
    exprSubSheet: { zh: '20 宫格合集', ko: '전체 모음집' },
    exprSub3d: { zh: '6 套 3D 立绘', ko: '3D 스탠딩 6종' },
    downloadAssetBtn: { zh: '保存原图', ko: '이미지 저장' },
    zoomReadBtn: { zh: '放大查看', ko: '크게 보기' },
    sheetCaption: { zh: '呆呆柚 20 款日常表情合集原图（点击可全屏放大或保存）', ko: '멍유자 일상 이모티콘 20종 원본 모음 (클릭해서 확대·저장)' },
    st01: { zh: '微笑问好', ko: '미소 인사' },
    st02: { zh: '开心大笑', ko: '활짝 웃음' },
    st03: { zh: '捂嘴偷笑', ko: '히히 웃음' },
    st04: { zh: '惊讶张嘴', ko: '깜짝이야' },
    st05: { zh: '委屈含泪', ko: '글썽글썽' },
    st06: { zh: '哇哇大哭', ko: '으앙 울음' },
    st07: { zh: '叉腰生气', ko: '흥 삐짐' },
    st08: { zh: '抱臂傲娇', ko: '새침 뚱함' },
    st09: { zh: '捧脸害羞', ko: '부끄부끄' },
    st10: { zh: '揉眼困倦', ko: '하암 졸림' },
    st11: { zh: '安心打盹', ko: '꿀잠 Zzz' },
    st12: { zh: '歪头疑惑', ko: '갸우뚱?' },
    st13: { zh: '摸下巴思考', ko: '턱 괴고 생각' },
    st14: { zh: '星星眼惊喜', ko: '반짝 감동' },
    st15: { zh: '温柔期待', ko: '다정 기대' },
    st16: { zh: '失落低头', ko: '시무룩' },
    st17: { zh: '擦汗慌张', ko: '식은땀 뻘뻘' },
    st18: { zh: '元气眨眼', ko: '윙크 찡긋' },
    st19: { zh: '举拳加油', ko: '파이팅!' },
    st20: { zh: '欢呼万岁', ko: '만세 축하!' },
    expIdleTitle: { zh: '摸下巴思考', ko: '턱 괴고 생각' },
    expIdleDesc: { zh: '平时状态 · 慢半拍酝酿好点子', ko: '평소 · 느긋하게 생각 정리 중' },
    expHappyTitle: { zh: '绿叶精神立起', ko: '초록 잎 쫑긋' },
    expHappyDesc: { zh: '闻到柚子香或朋友开心时', ko: '유자 향이나 친구가 웃을 때' },
    expProudTitle: { zh: '元气满格庆祝', ko: '뿌듯한 축하' },
    expProudDesc: { zh: '连续打卡或游戏高分欢呼', ko: '목표 달성 · 최고 기록 축하' },
    expSadTitle: { zh: '递柚子干安慰', ko: '유자칩 위로' },
    expSadDesc: { zh: '安慰低落或赶工疲惫的朋友', ko: '지친 친구를 다정하게 위로할 때' },
    expSurprisedTitle: { zh: '好久不见打招呼', ko: '오랜만이야!' },
    expSurprisedDesc: { zh: '初见、久别重逢或被戳一下', ko: '첫 방문 · 오랜만의 재회 · 깜짝' },
    expSleepTitle: { zh: '打扫与道晚安', ko: '청소 & 굿나잇' },
    expSleepDesc: { zh: '小镇打扫完工，温柔说晚安', ko: '청소 끝! 조용한 구석에서 굿나잇' },

    // 「视频」竖屏短视频展区
    videoTitle: { zh: '呆呆柚的日常短片', ko: '멍유자의 일상 숏폼' },
    videoSub: { zh: '果核镇溪畔木桥的小故事，点开看看呆呆柚的慢节奏日常', ko: '과핵진 시냇가 나무다리의 이야기, 멍유자의 느긋한 일상을 만나봐요' },
    downloadHDVideo: { zh: '保存高清视频', ko: '고화질 영상 저장' },
    downloadCoverBtn: { zh: '保存封面', ko: '커버 저장' },

    // 「漫画」真实上传的四格漫画两部
    comicTitle: { zh: '呆呆柚的四格漫画合集', ko: '멍유자의 4컷 만화 모음' },
    comicSub: { zh: '点击漫画可进入全屏高清阅读模式，支持翻页与保存原图', ko: '만화를 클릭하면 고화질 전체 화면으로 읽고 저장할 수 있어요' },
    comicEp1Badge: { zh: '第 1 话 · 四格漫画', ko: '1화 · 4컷 만화' },
    comicEp1Title: { zh: '《用 AI 记录每一天》', ko: '《AI로 매일 기록하기》' },
    comicEp1Desc: { zh: '背着小书包元气出发，把想法说清楚，画出越来越像自己的呆呆柚！', ko: '활기차게 출발해 생각을 정리하고 점점 나를 닮아가는 멍유자를 그려요!' },
    comicEp2Badge: { zh: '第 2 话 · 四格漫画', ko: '2화 · 4컷 만화' },
    comicEp2Title: { zh: '《呆呆柚的 Prompt 小课堂》', ko: '《멍유자의 프롬프트 교실》' },
    comicEp2Desc: { zh: '收到需求别慌张，先拆成「主体·风格·细节·画面感」关键词，再递一包柚子干！', ko: '주체·스타일·디테일 키워드로 차근차근 정리하고 유자칩과 함께 전송 성공!' },

    // 「留一件小事」& 果核镇弹窗
    guestbookTitle: { zh: '在安静角落留一件小事', ko: '조용한 구석에 소소한 메모 남기기' },
    guestbookSub: { zh: '写一句想告诉呆呆柚的小事、疲惫或心愿，它会慢慢回你一句。', ko: '멍유자에게 들려주고 싶은 소소한 이야기를 남겨보세요.' },
    guestbookPlaceholder: { zh: '例：今天降温了，好想吃一包暖暖的柚子干…', ko: '예: 오늘 날씨가 쌀쌀하네, 유자칩 먹고 싶다…' },
    guestbookSend: { zh: '塞进呆呆柚的零食盒', ko: '멍유자 간식함에 넣기' },
    guestbookEmpty: { zh: '还没有小纸条呢，写下第一件小事吧~', ko: '아직 남긴 메모가 없어요. 첫 번째 이야기를 적어보세요~' },
    guestbookReply: {
      zh: '呆呆柚收好啦！给你塞了一片柚子干，慢慢来不着急哦~',
      ko: '멍유자가 잘 챙겨 뒀어! 유자칩 하나 넣어 줄게, 천천히 가자~'
    },
    townModalTitle: { zh: '果核镇 · 呆呆柚的溪畔木桥', ko: '과핵진 · 멍유자의 시냇가 나무다리' },
    townModalBody: {
      zh: '欢迎来到果核镇！这里住着各种可爱的果核伙伴。\n呆呆柚守在溪畔木桥，平时负责把小镇角落打扫干净、给赶工疲惫的朋友递上一包柚子干，并在夜深时温柔地对大家说晚安。',
      ko: '과핵진에 어서 오세요! 이곳엔 귀여운 과일 친구들이 모여 살아요.\n멍유자는 시냇가 나무다리를 지키며 마을 구석을 깨끗이 청소하고, 지친 친구에게 유자칩을 건네며, 밤마다 모두에게 굿나잇 인사를 전한답니다.'
    },

    // 果核镇 8 邻居串门栏
    neighborsKicker: { zh: 'VISIT NEIGHBORS · 果核镇串门地图', ko: 'VISIT NEIGHBORS · 이웃 방 구경하기' },
    neighborsTitle: { zh: '顺路去其他果核邻居的房间坐坐', ko: '다른 과일 이웃의 방에도 들러 보세요' },
    neighborsMailBtn: { zh: '给呆呆柚留一件小事', ko: '멍유자에게 편지 남기기' },
    nb_pineapple: { zh: '菠大炮', ko: '보대포' },
    nb_strawberry: { zh: '草莓菜', ko: '딸기채' },
    nb_pomelo: { zh: '呆呆柚', ko: '멍유자' },
    nb_bergamot: { zh: '佛小柑', ko: '불소감' },
    nb_peach: { zh: '举重桃', ko: '역도복숭' },
    nb_grape: { zh: '葡小萄', ko: '포도리' },
    nb_apple: { zh: '青苹果', ko: '청사과' },
    nb_sugarapple: { zh: '释小迦', ko: '석가야' },

    // PWA 弹窗
    pwaModalTitle: { zh: '把呆呆柚装进手机主屏', ko: '멍유자를 홈 화면에 추가하기' },
    pwaModalBody: {
      zh: '• iPhone (Safari)：点底部「分享」图标 → 选择「添加到主屏幕」\n• Android (Chrome)：点右上角菜单 → 选择「安装应用 / 添加到主屏幕」\n安装后就可以像真实 App 一样每天打开，离线也能陪你！',
      ko: '• iPhone (Safari): 하단 공유 버튼 → 「홈 화면에 추가」\n• Android (Chrome): 오른쪽 위 메뉴 → 「앱 설치 / 홈 화면에 추가」\n설치하면 진짜 앱처럼 매일 열고 오프라인에서도 만날 수 있어요!'
    },
    closeBtn: { zh: '知道了', ko: '확인' },

    // 跟随小宠
    petHide: { zh: '隐藏', ko: '숨기기' },
    petShow: { zh: '叫出呆呆柚', ko: '멍유자 보이기' },
    petClickLines: {
      zh: [
        '呀！别戳太快嘛，我反应慢半拍~',
        '嘿嘿，摸下巴思考中……吃片柚子干吗？',
        '哇，你注意到我啦！头顶绿叶立起来咯！',
        '慢慢来就好，我一直跟在你旁边不催你~',
        '累的话就歇一歇吧，这里绝不催促你！'
      ],
      ko: [
        '앗! 너무 빨리 콕 누르면 반 박자 늦게 놀라요~',
        '헤헤, 턱 만지며 생각 중…… 유자칩 하나 먹을래?',
        '우와, 나 불러줬어? 머리 위 잎이 쫑긋 섰어!',
        '천천히 해도 괜찮아, 옆에서 재촉 안 하고 따라갈게~',
        '피곤하면 잠시 쉬어 가자, 여긴 재촉이 없어!'
      ]
    },
    petSleepLine: { zh: 'Zzz… 安静角落真舒服…', ko: 'Zzz… 조용한 구석이 제일 좋아…' },

    // ========== App A：柚子晚安电台 · 睡前清扫日记 ==========
    appATitle: { zh: '柚子晚安电台', ko: '유자 굿나잇 라디오' },
    appAPageTitle: { zh: '柚子晚安电台 · 呆呆柚', ko: '유자 굿나잇 라디오 · 멍유자' },
    appAHeaderSub: { zh: '睡前 10 秒 · 扫掉疲惫再道晚安', ko: '자기 전 10초 · 피로를 쓸어내고 굿나잇' },
    introNext: { zh: '下一页', ko: '다음' },
    introStart: { zh: '进入安静角落', ko: '조용한 방 들어가기' },
    introSkip: { zh: '跳过', ko: '건너뛰기' },
    introReplay: { zh: '介绍', ko: '소개' },
    introCard1Title: { zh: '你好呀，我是呆呆柚', ko: '안녕, 나는 멍유자야' },
    introCard1Text: {
      zh: '我是镇上的元气零食分享官，平时负责打扫卫生、给累了的朋友递柚子干，还有每天对大家说晚安。',
      ko: '나는 마을의 활력 간식 쉐어러야. 평소엔 청소를 하고, 지친 친구에게 유자칩을 건네고, 밤마다 모두에게 굿나잇 인사를 해.'
    },
    introCard2Title: { zh: '每天睡前只需 10 秒', ko: '매일 자기 전 딱 10초' },
    introCard2Text: {
      zh: '选一个今天的心情印章，点一下灵感短句或写一句话。不用长篇大论，慢慢来，这里绝没有人催促你。',
      ko: '오늘 기분 도장을 고르고 한 줄만 적어줘. 길게 쓰지 않아도 괜찮아, 여긴 재촉이 없거든.'
    },
    introCard3Title: { zh: '漏掉也没关系，永不扣分', ko: '하루 빠져도 괜찮아, 벌점은 없어' },
    introCard3Text: {
      zh: '忘记打卡不会惩罚也不会扣分。每完成一晚清扫，都能解锁一款风味柚子干存进零食柜！',
      ko: '기록을 깜빡해도 벌점은 절대 없어. 청소할 때마다 새로운 맛의 유자칩을 간식함에 모을 수 있어!'
    },
    emptyBubble: { zh: '今晚还没扫走疲惫呢，点下面花 10 秒记录一下吧~', ko: '오늘 피로를 아직 안 쓸어냈네! 아래 버튼으로 10초만 기록해 볼래?' },
    emptyActionBtn: { zh: '开始今晚的睡前清扫', ko: '오늘의 자기 전 청소 시작' },
    tabToday: { zh: '今晚清扫', ko: '오늘 청소' },
    tabCalendar: { zh: '晚安月历', ko: '굿나잇 달력' },
    tabPantry: { zh: '零食柜', ko: '간식함' },
    moodPrompt: { zh: '1. 今天是什么心情？（选一枚印章）', ko: '1. 오늘 기분은 어땠어? (도장 1개 선택)' },
    notePrompt: { zh: '2. 一句话交给呆呆柚打扫（选填，最多 80 字）', ko: '2. 멍유자에게 털어놓을 한 줄 (선택, 최대 80자)' },
    notePlaceholder: {
      zh: '例：今天赶完方案好累，想把焦虑全扫走… / 喝到了好喝的柚子茶！',
      ko: '예: 오늘 과제 마감하느라 너무 지쳤어… / 맛있는 유자차를 마셨어!'
    },
    quickChip1: { zh: '赶工好累，把焦虑扫走', ko: '마감 피로 싹 쓸어내기' },
    quickChip2: { zh: '今天有件小开心！', ko: '오늘 소소한 기쁨이 있었어!' },
    quickChip3: { zh: '安静发呆充了会儿电', ko: '조용히 멍때리며 충전했어' },
    quickChip4: { zh: '什么也不想，早点睡觉', ko: '아무 생각 없이 일찍 잘래' },
    sweepBtn: { zh: '交给呆呆柚打扫并道晚安', ko: '멍유자에게 청소 맡기고 굿나잇' },
    updateBtn: { zh: '重新打扫并更新今晚记录', ko: '다시 청소하고 오늘 기록 수정' },
    sweepingText: { zh: '沙沙沙……正在把小疲惫扫成星光……', ko: '사각사각…… 오늘의 피로를 별빛으로 쓸어내는 중……' },
    todayDoneBadge: { zh: '今晚已完成清扫 · 晚安', ko: '오늘 청소 완료 · 굿나잇' },
    snackJarLabel: { zh: '元气柚子干', ko: '유자칩' },
    snackJarUnit: { zh: '包', ko: '봉지' },
    streakLabel: { zh: '连续晚安', ko: '연속' },
    monthProgressLabel: { zh: '本月盖章', ko: '이번 달 도장' },
    monthClapMsg: { zh: '哇！这个月已经写满 10 天啦，呆呆柚为你鼓掌，绿叶立得高高的！', ko: '우와! 이번 달 벌써 10일 넘게 채웠어! 멍유자가 박수 치고 초록 잎도 쫑긋!' },
    saveCardBtn: { zh: '保存晚安签图片', ko: '굿나잇 카드 저장' },
    cardSavedToast: { zh: '精美好图已生成保存！', ko: '카드 이미지가 저장되었어요!' },
    calendarHint: { zh: '点击盖了章的日期，回看那一晚的一句话和晚安签', ko: '도장이 찍힌 날짜를 누르면 그날의 한 줄 일기가 열려요' },
    calendarTodayBtn: { zh: '回本月', ko: '이번 달' },
    calendarNoEntry: { zh: '这一天没有记录，也没关系哦，每天都可以重新慢慢来。', ko: '이 날은 기록이 없지만 괜찮아, 언제든 다시 천천히 시작하면 돼.' },
    defaultNoteFallback: { zh: '今天话不多，只想在安静角落吃片柚子干早点睡。', ko: '오늘은 말없이 조용한 구석에서 유자칩 먹고 일찍 자고 싶어.' },
    goodnightTicketTitle: { zh: '晚安柚子签', ko: '유자 굿나잇 티켓' },
    emptyMoodWarn: { zh: '先选一枚心情印章吧，呆呆柚才能对症递柚子干哦~', ko: '먼저 기분 도장을 하나 골라줘, 딱 맞는 유자칩을 건네줄게~' },
    pantryTitle: { zh: '呆呆柚的风味零食柜', ko: '멍유자의 유자칩 간식함' },
    pantrySub: { zh: '每完成一次睡前清扫，就会攒下一包不同风味的元气柚子干！', ko: '자기 전 청소를 마칠 때마다 다양한 맛의 유자칩이 해금돼요!' },
    pantryLocked: { zh: '再清扫解锁', ko: '더 기록해 해금' },
    pantryUnlocked: { zh: '已收入零食柜', ko: '수집 완료' },
    flavor1: { zh: '原味元气柚子干', ko: '오리지널 유자칩' },
    flavor2: { zh: '暖心蜂蜜柚子干', ko: '따뜻한 꿀 유자칩' },
    flavor3: { zh: '秋风桂花柚子干', ko: '은은한 계화 유자칩' },
    flavor4: { zh: '安神乌龙柚子干', ko: '편안한 우롱 유자칩' },
    flavor5: { zh: '清凉薄荷晚安柚', ko: '상쾌한 민트 굿나잇 유자' },
    flavor6: { zh: '果核镇星空限定柚', ko: '과핵마을 별빛 한정 유자' },

    mood_happy: { zh: '元气满满', ko: '활력 뿜뿜' },
    mood_calm: { zh: '安静放松', ko: '편안함' },
    mood_daydream: { zh: '慢半拍发呆', ko: '멍때림' },
    mood_tired: { zh: '赶工疲惫', ko: '마감 피로' },
    mood_down: { zh: '情绪低落', ko: '기분 저조' },
    mood_sleepy: { zh: '困困想睡', ko: '졸려요' },

    // ========== App B：给疲惫朋友递柚子干！ ==========
    appBTitle: { zh: '给疲惫朋友递柚子干', ko: '지친 친구에게 유자칩 건네기' },
    appBPageTitle: { zh: '给疲惫朋友递柚子干 · 呆呆柚', ko: '지친 친구에게 유자칩 건네기 · 멍유자' },
    appBHeaderSub: { zh: '30 秒治愈投喂 · 连击 5 次发动发呆慢时间', ko: '30초 힐링 배달 · 5콤보 시 시간 슬로우 발동' },
    gameStartTitle: { zh: '果核镇的朋友赶工累坏啦！', ko: '과핵마을 친구들이 마감에 지쳤어요!' },
    gameRule1: { zh: '点击探出头的「疲惫朋友」递柚子干 +1（金色大朋友 +3）', ko: '창문에 나온 「지친 친구」를 눌러 유자칩 전달 +1 (황금 친구 +3)' },
    gameRule2: { zh: '避开讨厌的「催促大喇叭」，误点 -1 且断连击', ko: '딱 질색인 「재촉 확성기」는 피하기! 누르면 -1 & 콤보 초기화' },
    gameRule3: { zh: '连击 5 次触发专属能力「一发呆时间变慢」，全场减速 2 倍！', ko: '5콤보 시 고유 능력 「시간 슬로우」 발동! 전체 속도 2배 느려짐!' },
    gameStartBtn: { zh: '开始 30 秒投喂', ko: '30초 유자칩 배달 시작' },
    gameBestLabel: { zh: '历史最高安抚', ko: '최고 기록' },
    statFriendsUnit: { zh: '位朋友', ko: '명' },
    gameScoreLabel: { zh: '已治愈', ko: '위로한 친구' },
    gameTimeLabel: { zh: '剩余时间', ko: '남은 시간' },
    gameComboLabel: { zh: '元气连击', ko: '콤보' },
    gameSlowBtnReady: { zh: '🫧 发动「发呆慢时间」!', ko: '🫧 「시간 슬로우」 발동!' },
    gameSlowBtnCharging: { zh: '发呆蓄力', ko: '슬로우 충전' },
    gameSlowBtnActive: { zh: '🫧 时间变慢中 · 慢慢递！', ko: '🫧 시간이 느려졌어 · 천천히!' },
    gamePauseBtn: { zh: '暂停', ko: '일시정지' },
    gameResumeBtn: { zh: '继续', ko: '계속하기' },
    gameSoundOn: { zh: '音效开', ko: '소리 켬' },
    gameSoundOff: { zh: '静音', ko: '음소거' },
    gamePausedTitle: { zh: '时间轻轻暂停啦', ko: '시간이 잠시 멈췄어요' },
    gamePausedDesc: { zh: '摸下巴喘口气，不急，准备好了再继续~', ko: '잠시 숨 고르고 준비되면 다시 시작해요~' },
    gameOverTitle: { zh: '本局投喂完成！', ko: '유자칩 배달 완료!' },
    gameNewRecord: { zh: '🎉 刷新最高纪录！', ko: '🎉 최고 기록 경신!' },
    gameStatFriends: { zh: '治愈朋友', ko: '위로한 친구' },
    gameStatCombo: { zh: '最高连击', ko: '최대 콤보' },
    gameStatSlows: { zh: '慢时间次数', ko: '슬로우 발동' },
    gamePlayAgain: { zh: '再来一局', ko: '다시 하기' },
    gameSaveCard: { zh: '保存战绩卡', ko: '결과 카드 저장' },
    gameSpeechStart: { zh: '准备好柚子干啦！看到疲惫的朋友就轻轻点一下递给他们吧~', ko: '유자칩 준비 끝! 지친 친구가 보이면 가볍게 눌러서 건네줘~' },
    gameSpeechHit: { zh: '递上柚子干啦！看到朋友开心，我头顶的绿叶立起来咯！', ko: '유자칩 전달 성공! 친구가 웃으니까 내 초록 잎이 쫑긋 섰어!' },
    gameSpeechGold: { zh: '哇！是超需要抱抱的大忙人，送上特大包元气柚子干 +3！', ko: '우와! 엄청 바쁜 친구에게 특대 유자칩 선물 +3!' },
    gameSpeechRush: { zh: '呜哇！被大喇叭催促了，我最讨厌被催啦……深呼吸慢慢来！', ko: '으악! 확성기가 재촉했어, 재촉받는 건 정말 싫은데…… 심호흡하자!' },
    gameSpeechSlow: { zh: '一发呆，周围的时间就慢下来啦……趁现在温柔地递给每一位朋友吧！', ko: '멍을 때리니 주변 시간이 느려졌어…… 지금 천천히 모두에게 나눠주자!' },
    gameTierLow: {
      zh: '没关系呀，我本来就慢半拍！就算只安抚了几位朋友，他们也因为这包柚子干开心了好久呢~',
      ko: '괜찮아, 나도 원래 반 박자 느린걸! 몇 명만 위로했어도 그 친구들에겐 정말 큰 힘이 됐을 거야~'
    },
    gameTierMid: {
      zh: '做得太棒啦！好多赶工的朋友吃完柚子干都恢复元气了，我的绿叶一直翘着呢！',
      ko: '정말 잘했어! 마감에 지친 친구들이 유자칩 먹고 기운을 차렸어, 내 초록 잎도 계속 쫑긋!'
    },
    gameTierHigh: {
      zh: '哇塞！全镇的朋友都收到你的元气柚子干啦！你是最温柔也最厉害的零食分享搭档！',
      ko: '대단해! 마을 친구들 모두가 활력 유자칩을 받았어! 넌 세상에서 제일 다정한 간식 파트너야!'
    },
    friendBearTired: { zh: '加班好累…', ko: '야근 졸려…' },
    friendCatDDL: { zh: '熬夜 DDL', ko: '밤샘 마감' },
    friendBunnyDown: { zh: '低落没电', ko: '방전 토끼' },
    friendGoldBoss: { zh: '特累 +3!', ko: '황금 +3!' },
    friendSaved: { zh: '元气恢复 ✨', ko: '기운 회복 ✨' },
    rushHornLabel: { zh: '催促快点!!', ko: '빨리해!!' },
    rushHitLabel: { zh: '别催嘛 -1', ko: '재촉 -1' },
    cardFooterAppA: { zh: '柚子晚安电台 · 呆呆柚', ko: '유자 굿나잇 라디오 · 멍유자' },
    cardFooterAppB: { zh: '给疲惫朋友递柚子干 · 呆呆柚', ko: '지친 친구에게 유자칩 건네기 · 멍유자' }
  };

  function getLang() {
    try {
      const town = sessionStorage.getItem(TOWN_LANG_KEY);
      if (town === 'zh' || town === 'ko') return town;
    } catch (_) {}
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'zh' || saved === 'ko') return saved;
    } catch (_) {}
    return 'zh';
  }

  function syncStoredLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}
    try {
      sessionStorage.setItem(TOWN_LANG_KEY, lang);
    } catch (_) {}
  }

  function setLang(lang) {
    const next = lang === 'ko' ? 'ko' : 'zh';
    syncStoredLang(next);
    document.documentElement.lang = next === 'ko' ? 'ko' : 'zh-CN';
    applyI18n();
    syncSegLangButtons(next);
    global.dispatchEvent(new CustomEvent('daidaiyou:langchange', { detail: { lang: next } }));
    return next;
  }

  function toggleLang() {
    return setLang(getLang() === 'zh' ? 'ko' : 'zh');
  }

  function syncSegLangButtons(lang) {
    document.querySelectorAll('[data-lang-pick]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang-pick') === lang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function t(key) {
    const lang = getLang();
    const entry = TEXT[key];
    if (!entry) return key;
    return entry[lang] !== undefined ? entry[lang] : entry.zh;
  }

  function applyI18n(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });
    scope.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });
    scope.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      const val = t(key);
      if (typeof val === 'string') {
        el.setAttribute('title', val);
      }
    });
    scope.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = t(key);
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });
  }

  global.DAIDAIYOU_I18N = {
    TEXT,
    getLang,
    setLang,
    toggleLang,
    t,
    applyI18n
  };

  document.addEventListener('DOMContentLoaded', () => {
    const cur = getLang();
    syncStoredLang(cur);
    document.documentElement.lang = cur === 'ko' ? 'ko' : 'zh-CN';
    applyI18n();
    syncSegLangButtons(cur);
    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => toggleLang());
    });
    document.querySelectorAll('[data-lang-pick]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang-pick')));
    });
  });

  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    const cur = getLang();
    syncStoredLang(cur);
    document.documentElement.lang = cur === 'ko' ? 'ko' : 'zh-CN';
    applyI18n();
    syncSegLangButtons(cur);
    global.dispatchEvent(new CustomEvent('daidaiyou:langchange', { detail: { lang: cur } }));
  });
})(window);
