---
name: 3D Genome Paper Summary Webpage
overview: 把 Li et al. (BMC Biology 2022) 的 *Comparative 3D genome architecture in vertebrates* 论文制作成一个单文件、中英双语、现代科研杂志风格的交互式网页摘要，输出到 `F:\AI课程\test\HTML\3D_genome_summary.html`。
todos:
  - id: fetch-figures
    content: 从 BMC Biology 官网下载 Fig. 1–6 PNG 到 images/，失败则从 PDF 提取
    status: completed
  - id: build-skeleton
    content: 搭建 HTML 骨架：顶栏 + 进度条 + 两栏布局（左侧目录 + 主内容） + Footer
    status: completed
  - id: style-system
    content: 实现 CSS 设计系统：变量、暗色模式、字体、卡片、间距、响应式
    status: completed
  - id: hero-and-cards
    content: Hero 区：双语标题 + 作者 + 6 张关键数据卡片
    status: completed
  - id: phylo-tree-svg
    content: 手写 SVG 系统发育树（12 物种 + 分歧时间 + 三组分类）
    status: completed
  - id: content-sections
    content: 撰写 8 个内容章节（背景 + 5 个结果 + 讨论 + 结论），中英双语，嵌入 Fig. 1–6
    status: completed
  - id: methods-collapsible
    content: 可折叠的方法摘要：Hi-C 流程、TAD 调用、Phylo-HMGP、3DR、PSYCHIC 等
    status: completed
  - id: glossary
    content: 术语卡片网格：~15 个名词中英对照与解释
    status: completed
  - id: interactive-js
    content: JS 交互：滚动高亮、暗色切换、进度条、回到顶部、术语 tooltip
    status: completed
  - id: self-check
    content: 回读 HTML，跑 Lints，验证图片存在，给用户最终路径
    status: completed
isProject: false
---

# 3D 基因组论文摘要网页 - 实施计划

## 输出文件
- 主文件：`F:\AI课程\test\HTML\3D_genome_summary.html`（单文件，内联 CSS + JS）
- 图片目录：`F:\AI课程\test\HTML\images\fig1.png` … `fig6.png`

## 执行阶段

### 阶段 1：抓取论文原图（Fig. 1 – Fig. 6）

**策略**：先尝试从 BMC Biology 官网下载（论文开放获取），失败则从本地 PDF 提取。

- **首选**：用 `WebFetch` 解析文章页面 `https://bmcbiol.biomedcentral.com/articles/10.1186/s12915-022-01301-7`，定位 6 张主图的 `figure/...png` 直链，然后用 `Invoke-WebRequest`（PowerShell）下载到 `images/` 目录。
- **回退方案**：若网络不可达或图片直链解析失败，使用 Python + PyMuPDF (`fitz`) 从 PDF 提取嵌入图片，或用 `pdfimages`（poppler）批量导出，再筛出 Fig. 1–6。
- 若两条路都失败，在网页中保留占位框 + 图注，提示用户手动放图，网页仍可正常打开。

### 阶段 2：构建单文件 HTML

**整体骨架**：

```mermaid
flowchart TB
    Top[Sticky Header: title + authors + journal + DarkMode toggle + ProgressBar]
    Hero[Hero Section: 论文标题中英 + 关键数据卡片]
    Body[Body Layout: 两栏]
    Sidebar[Sticky Left TOC: scroll-spy 高亮]
    Main[Main Content Sections]
    Tree[SVG Phylogenetic Tree: 12 species]
    Sections[8 Content Sections]
    Methods[Collapsible Methods]
    Glossary[Terms Glossary]
    Refs[Selected References]
    Float[Floating buttons: BackToTop + DarkMode]
    Top --> Hero --> Body
    Body --> Sidebar
    Body --> Main
    Main --> Tree
    Main --> Sections
    Main --> Methods
    Main --> Glossary
    Main --> Refs
    Body --> Float
```

**视觉风格**（现代科研杂志风）：
- 顶栏：深蓝→深紫线性渐变 (`#1a1a2e → #16213e → #0f3460`)
- 强调色：紫蓝 `#7c3aed` / 青蓝 `#3b82f6`
- 字体：标题用衬线 (`Source Serif Pro` / `Georgia` 回退)，正文无衬线 (`Inter` / `system-ui`)
- 卡片：白底 + 柔和阴影 + 圆角 16px；暗色模式下深灰底 + 边发光
- 间距：宽松（章节间 80px，正文行高 1.75）

**章节结构**（全部中英双语：中文为主，英文原句以小字、左侧色条引用形式呈现）：

1. **Hero / 关键数据卡片** — 12 物种、31 个 Hi-C 文库、~57.5 亿 contacts、20-kb 分辨率、6 大主图、~849 Mb 同源区域等
2. **背景 Background** — 3D 基因组层级结构（CT → A/B 区室 → TADs → loops）+ TE 简介
3. **结果 1：染色体长度影响整体架构** — P(s) 曲线、SCC、伸展度 VSR⁻¹ / 凝聚度 VpM⁻¹，嵌入 **Fig. 1**
4. **结果 2：染色体间互作组比较** — BIN/GIN 网络、CC、AD、与系统发育树吻合，嵌入 **Fig. 2**
5. **结果 3：A/B 区室与绝缘评分在哺乳动物间高度保守** — Phylo-HMGP 30 状态聚类（CA/CB/NC、CHI/CLI/AI），嵌入 **Fig. 3**
6. **结果 4：TADs 是进化保守的表达调控单元** — CTCF 3DR、CNE 分布、co-expression、TAD 得失（TRIB1 案例），嵌入 **Fig. 4** + **Fig. 5**
7. **结果 5：转座元件与染色质架构** — SINE 富集 / LINE 缺失于 TAD 边界，与 A/B 索引的正负相关，嵌入 **Fig. 6**
8. **讨论与结论 Discussion / Conclusions** — 12 物种属 Type-II 架构、生物物理动力学、未来方向（TAD 生死、TE→TAD 因果）
9. **方法摘要 Methods**（默认折叠的 `<details>` 块）— Hi-C 实验流程、参考基因组版本表、归一化、TAD 调用 (DI+HMM)、Phylo-HMGP、3DR、PSYCHIC 增强子鉴定
10. **术语表 Glossary** — 卡片网格列出 Hi-C / TAD / CT / A/B compartment / Insulation Score / CTCF / SINE / LINE / Phylo-HMGP / 3DR / CNE / PEI 等
11. **参考要点 References** — 引用文献编号 [7, 9, 16, 25, 36, 39] 等关键文献的简介
12. **Footer** — 原文 DOI 链接、GEO 编号 GSE167581、致谢、生成时间

**交互（必含 5 项 A/B/C/D/E/G/H）**：

- **A 目录导航 + 滚动高亮**：左侧 `<nav>` 用 `IntersectionObserver` 监听各章节，高亮当前。
- **B 数据卡片**：Hero 区 6 张大数字卡片，hover 时阴影加深 + 轻微上浮。
- **C SVG 系统发育树**：手写 SVG，按论文 Fig. 1A 拓扑绘制 12 物种（人/恒河猴/小鼠/大鼠/兔/猪/牛/羊/猫/狗/鸡/斑马鱼），标注 MYA 分歧时间，三组（euarchontoglires / boreoeutherian / non-mammals）用不同强调色背景。
- **D 可折叠方法**：`<details><summary>` 原生折叠，方法分 7 个子项。
- **E 术语悬浮提示**：写一个 `[data-term="TAD"]` 系统，正文中术语带下划虚线，hover 显示 floating tooltip（纯 CSS + 少量 JS 定位）。术语库内置 ~15 个条目。
- **G 暗色模式**：右上角图标按钮，切换 `data-theme="dark"` 根属性，使用 CSS 变量切换。偏好存 `localStorage`，并尊重 `prefers-color-scheme`。
- **H 阅读进度条 + 回到顶部**：顶部 4px 渐变进度条 + 右下角圆形按钮，滚过 300px 出现。

**双语呈现策略**（避免页面臃肿）：
- 章节标题：中文主标题 + 下方英文小标题
- 段落：中文段落，关键英文短句或专业名词以 `<span class="en">` 灰色斜体内嵌
- 关键论点：用左侧色条 blockquote 引用论文英文原句

### 阶段 3：自检与交付

- 用 `Read` 工具回读 HTML 确认结构完整。
- 用 `ReadLints` 检查 HTML/CSS/JS 问题。
- 在终端用 `Test-Path` 列出 `images/` 内文件，确认 6 张图存在。
- 报告最终文件大小与打开方式（直接双击 `3D_genome_summary.html` 即可，无需服务器）。

## 关键实现要点（代码示例）

**滚动高亮目录**：
```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.toc a').forEach(a => a.classList.remove('active'));
      document.querySelector(`.toc a[href="#${e.target.id}"]`)?.classList.add('active');
    }
  });
}, { rootMargin: '-30% 0px -60% 0px' });
document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
```

**进度条**：
```js
window.addEventListener('scroll', () => {
  const p = window.scrollY / (document.body.scrollHeight - innerHeight);
  document.querySelector('.progress').style.width = (p * 100) + '%';
});
```

**暗色切换 CSS 变量**：
```css
:root { --bg:#fafafa; --fg:#1a1a2e; --card:#fff; --accent:#7c3aed; }
:root[data-theme="dark"] { --bg:#0f0f1a; --fg:#e5e7eb; --card:#1a1a2e; --accent:#a78bfa; }
```

## 假设与未决项

- 假设文件名是 `3D_genome_summary.html`（之前提示可能是笔误）。若用户回复保留 `D_genome_summary.html`，则替换文件名。
- 假设 `F:\AI课程\test\HTML\` 目录已存在并可写。
- 若 BMC 官网图片需登录或被反爬，将退回 PDF 提取方案，可能需要用户机器上已安装 Python + PyMuPDF（无则用 `pip install pymupdf` 安装）。