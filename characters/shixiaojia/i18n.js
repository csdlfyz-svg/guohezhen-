/* 释小迦 / 샤오자 — 集中式双语词典 ({ zh, ko }) 与主站 guohe_lang_v1 双向同步 */
(function (global) {
  'use strict';

  const LANG_KEY = 'sxj-language';
  const TOWN_LANG_KEY = 'guohe_lang_v1';

  const TEXT = {
    // 页面与导航
    pageTitle: { zh: '释小迦 · 镇口牌坊 | 果核镇', ko: '샤오자 · 마을 입구 문루 | 과핵진' },
    townBack: { zh: '果核镇', ko: '과핵진' },
    ariaTownBack: { zh: '返回果核镇主页', ko: '과핵진 홈으로 돌아가기' },
    brandTitle: { zh: '释小迦的果果小屋', ko: '샤오자의 과일 하우스' },
    strongholdName: { zh: '镇口牌坊', ko: '마을 입구 문루' },
    topMailBtn: { zh: '留一件小事', ko: '작은 일 남기기' },

    // Hero 区域
    heroTag: { zh: '果核镇 · 释迦果主题 IP', ko: '과핵진 · 슈가애플 테마 IP' },
    heroTitleLine1: { zh: '把释小迦，', ko: '샤오자와 함께,' },
    heroTitleLine2: { zh: '放进你的每一天。', ko: '매일을 특별하게.' },
    heroDesc: {
      zh: '这里是守着镇口牌坊的释小迦的小小世界。认识角色、逛 24 款表情、体验两款小应用、观看短片，也可以翻开日常四格漫画。',
      ko: '마을 입구 문루를 지키는 샤오자의 작은 세계입니다. 캐릭터, 이모티콘 24종, 미니 앱 2종, 영상과 일상 네 컷 만화를 만나 보세요.',
    },
    heroBtnProfile: { zh: '认识释小迦', ko: '샤오자 만나기' },
    heroBtnMail: { zh: '在镇口牌坊留一件小事', ko: '문루에 작은 일 남기기' },
    heroBtnComics: { zh: '看看日常漫画', ko: '일상 만화 보기' },
    heroTapHint: { zh: '点一下小迦听听回声～', ko: '샤오자를 톡 눌러 메아리를 들어 보세요~' },
    ariaPatChar: { zh: '点一下和释小迦互动', ko: '샤오자와 상호작용하기' },

    // 释小迦互动台词（循环）
    speech0: {
      zh: '软糯的外表，也有坚定的内心！今天也和释小迦一起收集快乐吧。',
      ko: '말랑한 모습 속에 단단한 마음! 오늘도 샤오자와 함께 행복을 모아요.',
    },
    speech1: {
      zh: '叮咚——你说出口的真心话，都会在镇口牌坊变成清澈的回声哦！',
      ko: '딩동— 네가 꺼낸 진심은 마을 입구 문루에서 맑은 메아리로 돌아올 거야!',
    },
    speech2: {
      zh: '虽然有点害怕虫子，但只要为了守护大家，我还是会鼓起勇气！',
      ko: '벌레는 조금 무섭지만, 모두를 지키기 위해서라면 용기를 낼게!',
    },
    speech3: {
      zh: '背好随身小挎包啦～路过镇口累了的话，来果果小屋歇一歇吧。',
      ko: '작은 크로스백 준비 완료~ 지나가다 지치면 과일 하우스에서 잠깐 쉬어 가.',
    },

    // 7 大栏目标签（一键切换）
    tabCharacter: { zh: '角色', ko: '캐릭터' },
    tabExpressions: { zh: '表情', ko: '이모티콘' },
    tabApp: { zh: '应用', ko: '앱' },
    tabVideo: { zh: '视频', ko: '영상' },
    tabComics: { zh: '漫画', ko: '만화' },
    tabProps: { zh: '道具', ko: '소품' },
    tabMerch: { zh: '周边', ko: '굿즈' },

    // 道具与实体周边概念展柜
    propHeadTitle: { zh: '随身守门道具', ko: '문지기 전용 소품' },
    propHeadSub: { zh: '斜挎包里装着旅人遗落的小物件，也藏着镇口牌坊的温柔回声', ko: '이웃이 흘린 작은 물건과 문루의 다정한 메아리가 담긴 가방' },
    propTapAria: { zh: '轻点橄榄绿守门斜挎包听释小迦说一句', ko: '올리브 크로스백을 눌러 샤오자의 한마디 듣기' },
    propTapHint: { zh: '点斜挎包听一句回声', ko: '가방 눌러 메아리 듣기' },
    propBubbleSpeaker: { zh: '释小迦的回声便签', ko: '샤오자의 메아리 쪽지' },
    propQuote0: {
      zh: '「包包别着嫩绿释迦徽章呢！路过镇口把心事说给我听，牌坊会帮你回应一句。」',
      ko: '“가방에 연두색 슈가애플 배지가 달렸어요! 지나가다 진심을 들려주면 문루가 메아리로 답해줄게요.”',
    },
    propQuote1: {
      zh: '「今天在石板路上又捡到一颗光滑鹅卵石，先收进内袋等失主来领～」',
      ko: '“오늘 돌길에서 예쁜 조약돌을 또 주웠어요. 주인이 찾으러 올 때까지 안주머니에 잘 보관해 둘게요~”',
    },
    propQuote2: {
      zh: '「别害羞，装进守门包里的悄悄话都不会漏出去，只有懂它的回声。」',
      ko: '“부끄러워 마세요, 크로스백에 담은 비밀은 새어 나가지 않고 맑은 메아리만 남는답니다.”',
    },
    propQuote3: {
      zh: '「只要记住守门规则、小心虫子！这个重磅帆布包可是很结实可靠的。」',
      ko: '“벌레만 조심하면 돼요! 이 튼튼한 캔버스 가방은 언제나 든든하니까요.”',
    },
    propBadge: { zh: '随身道具 · 01', ko: '전용 소품 · 01' },
    propTitle: { zh: '橄榄绿守门斜挎包', ko: '올리브 그린 문지기 크로스백' },
    propDesc: {
      zh: '释小迦每日值守镇口牌坊时总会背在身侧的重磅帆布斜挎包，袋盖正面别着一枚立体的浅青瓷释迦果小徽章。包里仔仔细细收着旅人遗落的小木扣与被溪水磨圆的光滑鹅卵石，等失主经过镇口时物归原主。',
      ko: '샤오자가 매일 마을 문루를 지킬 때 메는 탄탄한 올리브 그린 캔버스 크로스백입니다. 덮개 앞면의 연두색 슈가애플 배지가 포인트며, 이웃들이 잃어버린 단추나 조약돌을 소중히 보관합니다.',
    },
    propSpec1Label: { zh: '常驻据点', ko: '상주 거점' },
    propSpec1Val: { zh: '镇口牌坊 · 小木架旁', ko: '마을 입구 문루 · 원목 선반 옆' },
    propSpec2Label: { zh: '包内珍藏', ko: '가방 속 보물' },
    propSpec2Val: { zh: '光滑溪石、复古木纽扣与心愿折纸', ko: '매끄러운 조약돌, 빈티지 나무 단추, 종이접기' },
    propSpec3Label: { zh: '奇妙回声', ko: '신비한 메아리' },
    propSpec3Val: { zh: '认真说出口的真心话，都会被稳稳记住', ko: '꺼낸 진심은 모두 다정한 메아리로 간직됨' },
    propPokeBtn: { zh: '拍拍斜挎包听回声', ko: '가방 톡톡 두드려 듣기' },
    showcaseZoomBtn: { zh: '大图细看', ko: '크게 보기' },
    merchNoticeBadge: { zh: '概念展示 · 不售卖', ko: '컨셉 전시 · 비매품' },
    merchNonCommPill: { zh: '仅展示 · 非卖品', ko: '전시 전용 · 비매품' },
    merchSectionTitle: { zh: '镇口牌坊 · 实体周边概念展柜', ko: '마을 입구 문루 · 굿즈 컨셉 쇼케이스' },
    merchSectionSub: {
      zh: '以下为释小迦世界观衍生实物提案，仅作器型工艺与视觉概念展示，不设价格亦不开放售卖。',
      ko: '샤오자의 세계관을 담은 굿즈 컨셉 제안입니다. 공정과 비주얼 전시 전용이며 판매하지 않습니다.',
    },
    specMaterialLabel: { zh: '概念材质', ko: '컨셉 소재' },
    specSizeLabel: { zh: '参考尺寸', ko: '참고 규격' },
    specCraftLabel: { zh: '工艺亮点', ko: '제작 포인트' },
    saveConceptBtn: { zh: '保存概念图', ko: '컨셉 이미지 저장' },
    merch1Title: { zh: '青瓷纹理储物罐', ko: '청자 텍스처 도자기 보관함' },
    merch1Desc: {
      zh: '以温润哑光青瓷烧制而成的释迦果纹理小圆罐，罐身手工刻画荔枝释迦格纹，盖顶塑成枝干与双叶果蒂把手，适合收藏纽扣、茶包或小纸条。',
      ko: '은은한 무광 청자 스톤웨어로 빚은 슈가애플 패턴 미니 보관함. 뚜껑 위 갈색 나뭇가지 손잡이와 두 잎이 어우러져 단추나 소품을 담기 좋아요.',
    },
    merch1Mat: { zh: '哑光青瓷炻陶 · 立体果蒂盖', ko: '무광 청자 스톤웨어 · 입체 꼭지 뚜껑' },
    merch1Size: { zh: '约 Ø10.5 × 12 cm（桌面杂物罐）', ko: '약 Ø10.5 × 12 cm (데스크 오브제)' },
    merch1Craft: { zh: '手工浮雕释迦菱格釉面 + 双叶把手', ko: '수작업 입체 마름모 양각 & 잎사귀 뚜껑 마감' },
    merch2Title: { zh: '树洞回声小风铃', ko: '나무 구멍 메아리 윈드벨' },
    merch2Desc: {
      zh: '将释迦果青瓷铃罩与磨砂黄铜铃舌以手工麻绳串联，微风拂过便响起清澈安静的叮咚声；下方悬着一张可手写心愿的空白棉纸风签。',
      ko: '도자기 슈가애플 종과 브러시드 황동 방울을 삼베 끈으로 엮은 핸드메이드 윈드벨. 아래에는 바람결에 흔들리는 무지 한지/면지 풍경 종이가 달렸어요.',
    },
    merch2Mat: { zh: '青瓷果纹铃罩 · 黄铜铃舌 · 手工棉纸', ko: '청자 종 · 황동 추 · 수제 코튼 페이퍼' },
    merch2Size: { zh: '总长约 26 cm（铃罩 Ø6 cm）', ko: '총 길이 약 26 cm (종 지름 Ø6 cm)' },
    merch2Craft: { zh: '清越黄铜回声结构 + 毛边手漉纸风签', ko: '맑은 황동 메아리 울림 & 데클 엣지 풍경지' },

    // 角色档案面板
    charHeadTitle: { zh: '认识释小迦', ko: '샤오자 소개' },
    charHeadSub: { zh: '软糯外表下，藏着勇敢又坚定的小小内心', ko: '말랑한 모습 속에 숨은 용감하고 단단한 마음' },
    posterLabel: { zh: '释小迦完整角色设定图', ko: '샤오자 캐릭터 디자인 포스터' },
    posterZoomHint: { zh: '点击放大查看', ko: '클릭해서 크게 보기' },
    profileTag: { zh: '角色档案', ko: '캐릭터 프로필' },
    profileName: { zh: '释小迦 · Shi Xiao Jia', ko: '샤오자 · Shi Xiao Jia' },
    profileBio: {
      zh: '以释迦果为灵感创作的果核镇原创 IP 角色。头顶有果蒂和双叶，身穿嫩绿色果实外衣，斜挎橄榄绿小包，守在镇口牌坊迎接旅人、陪伴大家发现生活里的小确幸。',
      ko: '슈가애플에서 영감을 받은 과핵진 오리지널 IP 캐릭터입니다. 머리의 꼭지와 두 잎, 연두색 과일 옷, 올리브 그린 크로스백이 특징이며 마을 문루에서 일상 속 작은 행복을 함께 발견합니다.',
    },
    factProtoLabel: { zh: '角色原型', ko: '모티브' },
    factProtoVal: { zh: '释迦果（番荔枝）', ko: '슈가애플 (석가과)' },
    factColorLabel: { zh: '代表色', ko: '대표 색상' },
    factColorVal: { zh: '释迦嫩绿、森林橄榄绿', ko: '연두색, 올리브 그린' },
    factPersLabel: { zh: '性格特点', ko: '성격' },
    factPersVal: { zh: '外软内刚 · 认真、可爱、有一点小倔强', ko: '외유내강 · 성실하고 귀여우며 조금 고집이 있음' },
    factWeakLabel: { zh: '小弱点', ko: '약점' },
    factWeakVal: { zh: '有点害怕虫子', ko: '벌레를 조금 무서워함' },
    factRoomLabel: { zh: '果核镇据点', ko: '과핵진 거점' },
    factRoomVal: { zh: '镇口牌坊 · 守门倾听者', ko: '마을 입구 문루 · 문지기 겸 청취자' },
    factQuirkLabel: { zh: '奇怪的性质', ko: '기묘한 성질' },
    factQuirkVal: { zh: '说出去的真心话会有清澈回声', ko: '꺼낸 진심은 맑은 메아리로 돌아온다' },
    profileSlogan: { zh: '角色口号：软糯的外表，也有坚定的内心！', ko: '캐릭터 슬로건: 말랑한 모습 속에 단단한 마음!' },

    // 24 款表情面板
    exprHeadTitle: { zh: '释小迦的 24 款表情', ko: '샤오자의 이모티콘 24종' },
    exprHeadSub: { zh: '开心、生气、难过、害怕、加油……每一种心情都值得被看见', ko: '기쁨, 화남, 슬픔, 두려움, 응원… 모든 감정은 소중해요.' },
    exprViewGrid: { zh: '24 枚单图墙', ko: '24종 개별 보기' },
    exprViewSheet: { zh: '24 宫格合集原图', ko: '24종 전체 시트' },
    sheetCaption: { zh: '释小迦 24 款表情完整合集海报（支持全屏放大与保存原图）', ko: '샤오자 이모티콘 24종 전체 포스터 (확대 및 원본 저장 가능)' },
    btnZoom: { zh: '放大查看', ko: '크게 보기' },
    btnSaveImg: { zh: '保存原图', ko: '이미지 저장' },
    btnSaveSticker: { zh: '保存表情原图', ko: '이모티콘 저장' },

    // 24 个表情标签
    st01: { zh: '开心', ko: '기쁨' },
    st02: { zh: '生气', ko: '화남' },
    st03: { zh: '难过', ko: '슬픔' },
    st04: { zh: '惊讶', ko: '놀람' },
    st05: { zh: '眨眼', ko: '윙크' },
    st06: { zh: '得意', ko: '뿌듯함' },
    st07: { zh: '疑惑', ko: '궁금함' },
    st08: { zh: '害羞', ko: '수줍음' },
    st09: { zh: '疲惫', ko: '피곤함' },
    st10: { zh: '害怕', ko: '두려움' },
    st11: { zh: '自信', ko: '자신감' },
    st12: { zh: '思考', ko: '생각중' },
    st13: { zh: '加油', ko: '응원' },
    st14: { zh: '大哭', ko: '울음' },
    st15: { zh: '尴尬', ko: '당황' },
    st16: { zh: '亲亲', ko: '뽀뽀' },
    st17: { zh: '无语', ko: '침묵' },
    st18: { zh: '放松', ko: '휴식' },
    st19: { zh: '睡觉', ko: '잠자기' },
    st20: { zh: '震惊', ko: '충격' },
    st21: { zh: '打招呼', ko: '인사' },
    st22: { zh: '坚定', ko: '결심' },
    st23: { zh: '比心', ko: '하트' },
    st24: { zh: '标志性动作', ko: '시그니처' },

    // 应用面板
    appHeadTitle: { zh: '释小迦的应用', ko: '샤오자의 앱' },
    appHeadSub: { zh: '选择你想体验的小游戏或心情手账，所有数据保存在本地浏览器', ko: '체험할 미니 게임이나 기분 일기를 선택하세요. 기록은 브라우저에 안전하게 저장됩니다.' },
    appGameBadge: { zh: '游戏型', ko: '미니 게임' },
    appGameTitle: { zh: '果果大冒险', ko: '과일 대모험' },
    appGameDesc: { zh: '30 秒接住掉落的新鲜水果，机智躲开释小迦最害怕的小虫子！', ko: '30초 동안 떨어지는 과일을 받고 샤오자가 무서워하는 벌레를 피하세요!' },
    appGameCta: { zh: '开始《果果大冒险》 →', ko: '《과일 대모험》 시작 →' },
    appGameSeparate: { zh: '独立打开游戏 ↗', ko: '게임 페이지로 열기 ↗' },
    appDiaryBadge: { zh: '记录型', ko: '기록 앱' },
    appDiaryTitle: { zh: '心情日记', ko: '기분 일기' },
    appDiaryDesc: { zh: '选一枚今天的小迦表情，记下平凡又值得收藏的生活小故事。', ko: '오늘의 샤오자 표정을 고르고 평범하지만 소중한 하루 이야기를 남겨요.' },
    appDiaryCta: { zh: '打开《心情日记》 →', ko: '《기분 일기》 열기 →' },
    appBackBtn: { zh: '返回应用目录', ko: '앱 목록으로 돌아가기' },
    statBestPrefix: { zh: '最高', ko: '최고' },
    statScoreUnit: { zh: '分', ko: '점' },
    statDiaryPrefix: { zh: '已记录', ko: '기록' },
    statDiaryUnit: { zh: '篇', ko: '편' },

    // 视频面板
    videoHeadTitle: { zh: '释小迦的视频', ko: '샤오자의 영상' },
    videoHeadSub: { zh: '一起看看释小迦的动态故事（支持流式播放与高清下载）', ko: '샤오자의 움직이는 이야기를 만나 보세요 (스트리밍 재생 및 고화질 저장 지원)' },
    videoTip: { zh: '可以使用播放器控制播放、暂停、进度与音量。', ko: '플레이어에서 재생, 일시 정지, 탐색 및 음량을 조절할 수 있습니다.' },
    videoDownloadBtn: { zh: '保存高清视频', ko: '고화질 영상 저장' },

    // 漫画面板
    comicHeadTitle: { zh: '释小迦的日常漫画', ko: '샤오자의 일상 만화' },
    comicHeadSub: { zh: '用四格漫画记录生活里的小知识与小故事，点击可全屏高清阅读', ko: '네 컷 만화로 만나는 일상 지식과 이야기, 클릭하면 크게 볼 수 있어요' },
    comic01Badge: { zh: '第 1 话 · 生活科普', ko: '1화 · 생활 꿀팁' },
    comic01Title: { zh: '漫画 01 · 水果应该怎么保存？', ko: '만화 01 · 과일은 어떻게 보관할까요?' },
    comic01Desc: { zh: '苹果、葡萄、香蕉、蓝莓各有各的保鲜方法，装进密封盒更持久！', ko: '사과, 포도, 바나나, 블루베리마다 보관법이 달라요. 밀폐 용기에 보관하면 더 신선해요!' },
    comic02Badge: { zh: '第 2 话 · 熬夜日常', ko: '2화 · 일상 공감' },
    comic02Title: { zh: '漫画 02 · 今天要早点睡觉！', ko: '만화 02 · 오늘은 일찍 자요!' },
    comic02Desc: { zh: '“再刷一下就睡”结果一眨眼凌晨 3 点……明天一定早点睡！', ko: '“잠깐만 더 볼까?” 하다 보니 새벽 3시… 내일은 진짜 일찍 자야지!' },

    // 底部 8 邻居串门栏
    neighborsKicker: { zh: 'VISIT NEIGHBORS · 果核镇串门地图', ko: 'VISIT NEIGHBORS · 이웃 방 구경하기' },
    neighborsTitle: { zh: '顺路去其他果核邻居的房间坐坐', ko: '다른 과일 이웃의 방에도 들러 보세요' },
    neighborsMailBtn: { zh: '给释小迦留一件小事', ko: '샤오자에게 편지 남기기' },
    nb_pineapple: { zh: '菠大炮', ko: '보대포' },
    nb_strawberry: { zh: '草莓菜', ko: '딸기채' },
    nb_pomelo: { zh: '呆呆柚', ko: '멍유자' },
    nb_bergamot: { zh: '佛小柑', ko: '불소감' },
    nb_peach: { zh: '举重桃', ko: '역도복숭' },
    nb_grape: { zh: '葡小萄', ko: '포도리' },
    nb_apple: { zh: '青苹果', ko: '청사과' },
    nb_sugarapple: { zh: '释小迦', ko: '샤오자' },
    footerNote: { zh: '果核镇 · 释小迦 Shi Xiao Jia · 软糯的外表，也有坚定的内心。', ko: '과핵진 · 샤오자 Shi Xiao Jia · 말랑한 모습 속에 단단한 마음.' },
    ariaCloseModal: { zh: '关闭大图', ko: '닫기' },
    ariaPrevItem: { zh: '上一张', ko: '이전' },
    ariaNextItem: { zh: '下一张', ko: '다음' },

    // ========== 子应用 1：果果大冒险 (app.html) ==========
    gamePageTitle: { zh: '释小迦的果果大冒险', ko: '샤오자의 과일 대모험' },
    gameBackBtn: { zh: '返回小屋', ko: '하우스로 돌아가기' },
    gameTitle: { zh: '释小迦的果果大冒险', ko: '샤오자의 과일 대모험' },
    gameSpeechInit: { zh: '今天也要勇敢一点！接住水果、躲开小虫子～', ko: '오늘도 용기를 내요! 과일을 받고 벌레는 피해요~' },
    gameSpeechGo: { zh: '出发！收集新鲜果果！', ko: '출발! 신선한 과일을 모아요!' },
    gameSpeechCatch: { zh: '又接住一个果果，真棒！', ko: '과일을 하나 더 받았어요!' },
    gameSpeechBug: { zh: '哇！有虫子，快躲开！', ko: '앗! 벌레다, 얼른 피해요!' },
    gameStatScore: { zh: '得分', ko: '점수' },
    gameStatLife: { zh: '生命', ko: '생명' },
    gameStatBest: { zh: '最高分', ko: '최고 점수' },
    gameStatTime: { zh: '时间', ko: '시간' },
    gameCanvasLabel: { zh: '果果收集游戏', ko: '과일 모으기 게임' },
    gameReadyHead: { zh: '准备好冒险了吗？', ko: '모험을 떠날 준비가 되었나요?' },
    gameReadyMsg: { zh: '接住掉落的水果（+10 分），躲开害怕的小虫子！每局 30 秒。', ko: '떨어지는 과일을 받고(+10점) 벌레를 피하세요! 한 판은 30초입니다.' },
    gameStartBtn: { zh: '开始游戏', ko: '게임 시작' },
    gameResumeBtn: { zh: '继续游戏', ko: '게임 계속하기' },
    gameAgainBtn: { zh: '再玩一次', ko: '다시 하기' },
    gamePausedHead: { zh: '休息一下', ko: '잠시 쉬어요' },
    gamePausedMsg: { zh: '喘口气，准备好就继续出发吧～', ko: '잠시 숨을 고르고 준비되면 계속해요~' },
    gameOverPrefix: { zh: '冒险结束', ko: '모험 종료' },
    gameOverHigh: { zh: '太棒啦！果果满满，小迦为你骄傲！', ko: '멋져요! 과일이 가득해요, 샤오자가 자랑스러워해요!' },
    gameOverNorm: { zh: '每一次尝试都很棒，再来收集更多果果吧！', ko: '도전하는 것만으로도 멋져요! 한 번 더 해볼까요?' },
    gameBtnLeft: { zh: '左移', ko: '왼쪽' },
    gameBtnRight: { zh: '右移', ko: '오른쪽' },
    gameBtnPause: { zh: '暂停', ko: '일시 정지' },
    gameBtnContinue: { zh: '继续', ko: '계속' },
    gameSoundOn: { zh: '声音：开', ko: '소리: 켜짐' },
    gameSoundOff: { zh: '声音：关', ko: '소리: 꺼짐' },
    gameControlNote: { zh: '电脑：← → 或 A / D，空格暂停；手机：拖动画面或按住方向按钮。', ko: 'PC: ← → 또는 A / D, 스페이스 일시 정지 / 모바일: 화면 드래그 또는 방향 버튼.' },

    // ========== 子应用 2：心情日记 (diary.html) ==========
    diaryPageTitle: { zh: '释小迦的心情日记', ko: '샤오자의 기분 일기' },
    diaryTitle: { zh: '释小迦的心情日记', ko: '샤오자의 기분 일기' },
    diarySub: { zh: '记录每一天的小小故事，给心情留一处安心回声', ko: '매일의 작은 이야기를 기록하고 마음에 다정한 메아리를 남겨요' },
    diaryAskTitle: { zh: '今天过得怎么样？', ko: '오늘 하루는 어땠나요?' },
    diaryAskInit: { zh: '选一个心情表情，开启今天的记录吧。', ko: '기분 표정을 선택하고 오늘의 기록을 시작해요.' },
    diaryMoodHeading: { zh: '今日心情', ko: '오늘의 기분' },
    diaryNoteHeading: { zh: '今天的小故事', ko: '오늘의 작은 이야기' },
    diaryNotePlaceholder: { zh: '今天发生了什么小事？写下来让小迦陪你收藏…', ko: '오늘 무슨 일이 있었나요? 샤오자와 함께 기록해 보세요…' },
    diarySaveBtn: { zh: '保存今天的日记', ko: '오늘의 일기 저장' },
    diaryHistoryHeading: { zh: '我的日记', ko: '나의 일기' },
    diaryEmpty: { zh: '还没有日记呢，选一个心情写下第一篇吧～', ko: '아직 일기가 없어요. 첫 일기를 써 보세요~' },
    diaryDeleteBtn: { zh: '删除', ko: '삭제' },
    diaryDeleteConfirm: { zh: '再点确认', ko: '삭제 확인' },
    diaryNeedMood: { zh: '请先选一个今日心情哦～', ko: '먼저 오늘의 기분을 선택하세요~' },
    diarySavedToast: { zh: '已保存今天的心情记录！', ko: '오늘의 기분을 저장했어요!' },
    diaryStorageErr: { zh: '浏览器无法保存本地记录，请检查存储权限。', ko: '기록을 저장할 수 없습니다. 브라우저 저장 권한을 확인하세요.' },
    diaryMood_happy: { zh: '开心', ko: '기쁨' },
    diaryMood_calm: { zh: '平静', ko: '평온' },
    diaryMood_tired: { zh: '疲惫', ko: '피곤함' },
    diaryMood_sad: { zh: '难过', ko: '슬픔' },
    diaryMood_angry: { zh: '生气', ko: '화남' },
    diaryFeedback_happy: { zh: '把今天的小快乐收藏进小挎包里吧！', ko: '오늘의 작은 행복을 크로스백에 쏙 간직해요!' },
    diaryFeedback_calm: { zh: '安安静静、平凡的一天也值得被认真记录。', ko: '조용하고 평범한 하루도 기록할 가치가 있어요.' },
    diaryFeedback_tired: { zh: '辛苦啦，给自己留一点安心休息的时间吧。', ko: '수고했어요, 잠시 편히 쉴 시간을 가져요.' },
    diaryFeedback_sad: { zh: '可以慢慢整理心情，也可以在镇口牌坊听听温柔回声。', ko: '천천히 마음을 정리하고 문루에서 다정한 메아리를 들어요.' },
    diaryFeedback_angry: { zh: '写下发生的事情，给自己留一点喘息的空间。', ko: '있었던 일을 적고 마음의 여유를 가져요.' },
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

  function syncStoredLang(next) {
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch (_) {}
    try {
      sessionStorage.setItem(TOWN_LANG_KEY, next);
    } catch (_) {}
  }

  function t(key) {
    const lang = getLang();
    const entry = TEXT[key];
    if (!entry) return key;
    return entry[lang] !== undefined ? entry[lang] : entry.zh;
  }

  function syncLangButtons(lang) {
    document.querySelectorAll('[data-sxj-lang]').forEach((btn) => {
      const active = btn.getAttribute('data-sxj-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function applyI18n(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });
    scope.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = t(key);
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });
    scope.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });
  }

  function setLang(lang) {
    const next = lang === 'ko' ? 'ko' : 'zh';
    syncStoredLang(next);
    document.documentElement.lang = next === 'ko' ? 'ko' : 'zh-CN';
    applyI18n();
    syncLangButtons(next);
    global.dispatchEvent(new CustomEvent('sxj:langchange', { detail: { lang: next } }));
    return next;
  }

  global.SHIXIAOJIA_I18N = { TEXT, getLang, setLang, t, applyI18n, syncLangButtons };

  document.addEventListener('DOMContentLoaded', () => {
    const cur = getLang();
    syncStoredLang(cur);
    document.documentElement.lang = cur === 'ko' ? 'ko' : 'zh-CN';
    applyI18n();
    syncLangButtons(cur);
    document.querySelectorAll('[data-sxj-lang]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(btn.getAttribute('data-sxj-lang')));
    });
  });

  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    const cur = getLang();
    syncStoredLang(cur);
    document.documentElement.lang = cur === 'ko' ? 'ko' : 'zh-CN';
    applyI18n();
    syncLangButtons(cur);
    global.dispatchEvent(new CustomEvent('sxj:langchange', { detail: { lang: cur } }));
  });
})(window);
