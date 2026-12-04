# inrstning.github.io

宁英松 Yingsong Ning 的个人主页：<https://inrstning.github.io>（中文：<https://inrstning.github.io/zh/>）。

GitHub Pages 直接用 Jekyll 构建，没有 npm / 打包步骤；推到 `master` 后 1–2 分钟自动上线。首页采用系统字体、蓝色光学玻璃主视觉和半透明导航，浅色 / 深色跟随系统。设计规则（依据 Apple HIG 与 Vercel Web Interface Guidelines）见 `DESIGN.md`，改样式前先看。

## 改内容去哪里

**内容只写一处**，中英文主页、CV 页、论文页、项目页都从这些文件生成：

| 要改什么 | 改哪个文件 |
|---|---|
| 首页身份区（标语、简介）、技术栈、教育与实习详情、动态、荣誉、联系；`/cv/` 页的教育、实习要点、技能、奖项 | `_data/profile.yml`（双语字段写成 `{ en: ..., zh: ... }`） |
| 某篇论文（作者、会议、摘要、BibTeX、详情页正文） | `_publications/<日期>-<slug>.md` |
| 某个项目（首页卡片的中英文摘要、指标、标签、详情页正文） | `_portfolio/<slug>.md` |
| 导航、按钮等界面文字 | `_data/i18n.yml` |
| 简历 PDF | 覆盖 `files/Yingsong_Ning_CV.pdf`（文件名不变，所有按钮自动指向新版） |
| 分享卡片图（微信 / Slack / Twitter 预览） | `images/og-card.png`（1200×630） |

- 首页的叙事顺序：首屏介绍研究方向，底部三个数字链接直达对应栏目。之后依次展示代表项目、论文、教育与实习、技术栈、动态、荣誉和联系方式。
- 首页展示哪些项目 / 论文：front matter 里 `featured: true`，顺序看 `order`。`featured: false` 的项目只出现在 `/portfolio/` 的 “Earlier work”。
- 新增论文：复制一个 `_publications/*.md`，改 front matter（`permalink` 保持 `/publication/<文件名>`）；BibTeX 直接从 ACL Anthology 复制到 `bibtex: |` 下。
- 改完简历事实时，记得同步：`_data/profile.yml`（首页 + `cv:` 段）、对应项目 / 论文文件的 front matter、简历 PDF。

## 目录结构

```
_config.yml          站点设置（集合、默认布局、插件）
_data/profile.yml    主页与 CV 的全部内容
_data/i18n.yml       中英文界面文字
_layouts/
  base.html          <head>、SEO / 分享元信息、导航、页脚
  home.html          首页（/ 和 /zh/ 共用，按 page.lang 取语言）
  page.html          普通页面（CV、论文列表、项目列表、404）
  publication.html   单篇论文页（摘要、引用、BibTeX 一键复制）
  project.html       单个项目页
_includes/           nav、footer、项目卡片、论文卡片、SVG 图标
_pages/              cv / publications / portfolio / 404
_publications/       每篇论文一个文件
_portfolio/          每个项目一个文件
assets/css/site.css  全站主样式表（设计变量在开头 :root）
assets/css/navigation.css  窄屏导航布局
assets/js/site.js    滚动渐显、导航高亮、复制按钮（无依赖）
index.html, zh/index.html   只有 front matter，内容由 home.html 渲染
```

旧链接都保留：`/about/` → `/`，`/resume` → `/cv/`，论文和项目页的地址没变。

## 本地预览（可选）

GitHub Pages 用的是 `github-pages` gem（Jekyll 3.9）。本地需要 Ruby 3.x：

```bash
bundle install
bundle exec jekyll serve      # 打开 http://localhost:4000
```

Ruby 3.4 以上可能需要在本地 Gemfile 中补上 `csv`、`base64`、`bigdecimal`、`logger` 等标准库 gem。本机使用 Ruby 4.0 构建时，Jekyll 3.9 的依赖还会调用已移除的 `tainted?` 方法，需要通过本地兼容脚本启动。

## License

MIT（见 `LICENSE`，沿用最初的 academicpages / Minimal Mistakes 模板许可）。2026-12 重构后模板的布局、样式和脚本已全部替换。
