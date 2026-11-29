# 果核镇（GUOHE TOWN）接入说明 — 呆呆柚房间

本压缩包为 **「呆呆柚（멍유자）」** 的独立角色个人页面包，**全部资源与跳转均为相对路径**、**本地存储与 Service Worker 作用域完全隔离**，可直接放入主网站仓库，不与主站或任何其他角色页面产生冲突。

---

## 1. 推荐放置路径（主站子目录嵌入）

直接将 `guohe-town-daidaiyou-dropin.zip` 解压到主网站根目录，目录结构如下：

```text
guohe-town/
├── index.html                        ← 主网站主页
└── characters/
    └── daidaiyou/                    ← 本压缩包解压后的完整目录
        ├── index.html                ← 呆呆柚房间主页（5大标签：角色·应用·表情·视频·漫画）
        ├── INTEGRATION.md            ← 本接入说明
        ├── manifest.json             ← PWA 配置（作用域限制在当前子目录）
        ├── sw.js                     ← Service Worker（仅作用于当前子目录，不劫持主站）
        ├── css/style.css             ← 独立样式
        ├── js/
        │   ├── i18n.js               ← 中 / 韩双语词典
        │   ├── home.js               ← 房间主页交互
        │   └── card-export.js        ← 1080×1350 结果卡生成与分享
        ├── follow/follow.js          ← 跟随光标小宠
        ├── app-a/index.html          ← 《柚子晚安电台》睡前清扫记录应用
        ├── app-b/index.html          ← 《给疲惫朋友递柚子干》30 秒治愈小游戏
        ├── assets/
        │   ├── expressions/          ← 6 套透明 3D 角色立绘
        │   ├── stickers/             ← 20 枚官方表情包单图 PNG + 20 宫格原图
        │   ├── comics/               ← 2 部中/韩四格漫画高清原图
        │   ├── media/                ← 2 部双语竖屏短片网页播放版 + 封面图
        │   └── icons/                ← 192 / 512 方形图标
        └── shorts-export/            ← 2 部 1080×1920 高清中/韩版下载视频
```

---

## 2. 在主网站绑定入口链接

### 方式 A：卡片跳转进入角色页（推荐）

在主网站的「呆呆柚」卡片或导航按钮上设置跳转链接：

```html
<a href="./characters/daidaiyou/index.html">进入呆呆柚的房间 →</a>
```

- 房间左上角 **「← 果核镇」** 按钮默认指向 `../../index.html`（直接回到主网站主页）。
- 如果主站把目录放在一级目录 `./daidaiyou/`（而不是 `./characters/daidaiyou/`），脚本会自动将返回按钮适配为 `../index.html`，无需手动改代码。

### 方式 B：如需通过 iframe 内嵌展示

```html
<iframe
  src="./characters/daidaiyou/index.html"
  title="呆呆柚的房间 · 果核镇安静角落"
  style="width: 100%; height: 100vh; border: 0;"
  allow="fullscreen"
></iframe>
```

左上角「← 果核镇」链接已设置 `target="_top"`，在 iframe 内点击时也会整页跳回主站，不会出现套娃嵌套。

---

## 3. 可供主站直接复用的素材路径

主站角色卡片、头像或弹窗可直接引用以下文件：

- **标准立绘（透明 PNG）**：`./characters/daidaiyou/assets/expressions/idle.png`
- **开心立叶立绘（透明 PNG）**：`./characters/daidaiyou/assets/expressions/happy.png`
- **递柚子干立绘（透明 PNG）**：`./characters/daidaiyou/assets/expressions/sad.png`
- **方形头像图标**：`./characters/daidaiyou/assets/icons/icon-192.png`
- **20 格表情包合集图**：`./characters/daidaiyou/assets/stickers/sheet-20.jpg`

---

## 4. 零冲突隔离清单

- **100% 相对路径**：页面、样式、脚本、应用、游戏、表情包、漫画、视频全部采用相对路径，不依赖根路径 `/`。
- **CSS / JS 零污染**：仅进入 `characters/daidaiyou/` 时加载，且不含主站根目录 `netlify.toml` 或 `.gitignore`，不会覆盖主站配置。
- **Service Worker 作用域隔离**：通过 `register('./sw.js', { scope: './' })` 严格限定在当前角色目录内，绝不拦截主站其他页面。
- **localStorage 独立命名空间**：全部键名均以 `daidaiyou_*` 开头（`daidaiyou_lang_v1`、`daidaiyou_guestbook_v1`、`daidaiyou_pet_hidden_v1`、`daidaiyou_goodnight_v1`、`daidaiyou_snackgame_v1`），不与主站或队友角色冲突。
