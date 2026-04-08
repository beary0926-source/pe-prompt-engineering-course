# Codex 任务指令：PE 教学网页生成

## 任务概述

你需要为"Prompt Engineering for AI PM（提示词工程系统课）"生成一个可部署的单页滚动教学网页。所有教学内容已准备完毕，你的工作是执行 **Step 2（内容填充）** 和 **Step 3（网页生成）**。

---

## 你必须先读取的文件

按以下顺序读取，建立完整上下文：

### 1. 通用 Skill 指令（你的工作规范）
```
.agents/skills/teaching-web-generator/SKILL.md
```
这是你的完整工作指南，包含 Step 2 和 Step 3 的所有规范。**严格遵守其中的写作风格、输出格式、技术约束和质量检查清单。**

### 2. 框架文件（Step 1 已完成的产出）
```
docs/framework/navigation.md          ← 导航结构和锚点 ID
docs/framework/01-why-prompt.md       ← §1 框架
docs/framework/02-prompt-types.md     ← §2 框架
docs/framework/03-how-to-prompt.md    ← §3 框架
docs/framework/04-four-quadrants.md   ← §4 框架
docs/framework/05-context-engineering.md  ← §5 框架
docs/framework/06-system-prompt-practice.md ← §6 框架
docs/framework/07-pm-workflow.md      ← §7 框架
```
每个框架文件包含：核心问题、内容大纲、讲义原文引用、场景切入、PM 决策点、可视化建议、互动元素、待补充内容。

### 3. 原始讲义（内容的权威来源）
```
D:\AI_Project\Vibe_Coding\PE工程\第1章讲义_为什么要有提示词.md
D:\AI_Project\Vibe_Coding\PE工程\第2章讲义_提示词的分类.md
D:\AI_Project\Vibe_Coding\PE工程\第3章讲义_如何用好提示词.md
D:\AI_Project\Vibe_Coding\PE工程\第4章讲义_四个象限.md
D:\AI_Project\Vibe_Coding\PE工程\第5章讲义_Context工程.md
D:\AI_Project\Vibe_Coding\PE工程\第6章讲义_System_Prompt设计实战.md
D:\AI_Project\Vibe_Coding\PE工程\第7章讲义_PM的Prompt工程工作流.md
```
这 7 个文件是全部教学内容的权威来源。内容填充时以讲义为准，不要偏离讲义的知识结构和核心观点。

---

## 执行步骤

### Step 2：内容填充

**目标**：将框架大纲转化为完整的教学文案。

**输出目录**：`docs/content/`

**输出文件**：
```
docs/content/01-why-prompt.md
docs/content/02-prompt-types.md
docs/content/03-how-to-prompt.md
docs/content/04-four-quadrants.md
docs/content/05-context-engineering.md
docs/content/06-system-prompt-practice.md
docs/content/07-pm-workflow.md
docs/content/sources.md              ← 引用来源汇总
```

**关键要求**：
- 内容以讲义为准，不偏离核心知识结构
- 受众是 **AI PM 学员**（有业务思维、不写代码）
- 语气：专业但不晦涩，像资深同事讲解
- 每个抽象概念至少一个通俗比喻
- 场景卡片用 `> 🎬 场景：...` 格式
- 决策点用加粗或引用块醒目标出
- 可视化位置插入 `<!-- VISUAL: [类型] [描述] -->` 占位
- 判断题和实操练习从讲义中提取，保留完整题目和解析
- 超出讲义的内容必须标注权威来源
- 每章 800-1500 字，核心章节可到 2000 字

### Step 3：网页生成

**目标**：将文案转化为可直接部署的单页滚动教学网页。

**输出目录**：`src/`

**输出文件结构**：
```
src/
  index.html          ← 入口文件
  css/
    style.css         ← 主样式
    animations.css    ← 滚动动画
    responsive.css    ← 响应式
  js/
    nav.js            ← 侧边导航 + 滚动高亮
    animations.js     ← IntersectionObserver 触发动画
    accordion.js      ← 折叠面板
    smooth-scroll.js  ← 平滑滚动
  assets/
    icons/            ← SVG 图标
```

**技术约束**：
- 纯前端：HTML + CSS + 原生 JS，无构建工具
- 直接双击 `index.html` 可打开，不需要服务器
- 所有路径使用**相对路径**
- 不依赖外部 CDN（离线可用）

**核心交互**：
- **侧边导航**：桌面端左侧固定 220-260px，默认只显示一级标题，hover 展开二级，滚动自动高亮，点击平滑跳转
- **移动端**：汉堡菜单 + 全屏导航
- **锚点 ID**：严格按 `docs/framework/navigation.md` 中定义的 ID
- **滚动动画**：IntersectionObserver + CSS transition
- **折叠面板**：技术细节、扩展阅读部分
- **场景卡片**：黄色左边框 + 浅色背景
- **判断题互动**：点击显示答案 + CSS 动画
- **`<!-- VISUAL -->`** 占位标记转化为实际 SVG/CSS 图表

**视觉规范**：
- 整体调性：专业教学感，深色背景 + 亮色重点
- 中文排版：正文 16px、行高 1.8、段间距 1.5em、系统中文字体栈
- 响应式三断点：桌面 ≥1024px / 平板 768-1023px / 手机 <768px

---

## 目录规则（必须遵守）

- 正式源码只放 `src/`，不创建 `src-*` 等平行目录
- 文案输出到 `docs/content/`
- 不修改 `docs/framework/` 中的文件
- 不修改 `.agents/` 和 `.superpowers/` 中的文件
- 如需新建目录，只在 `src/` 和 `docs/content/` 下新建
- 静态网页使用相对路径
- `index.html` 作为入口文件

---

## 质量验收标准

完成后自检以下所有项：

### Step 2 验收
- [ ] 7 个章节文案 + 1 个来源汇总文件全部输出
- [ ] 每章都有场景切入和决策点
- [ ] 可视化占位标记完整
- [ ] 判断题和实操练习完整保留
- [ ] 无编造内容，超出讲义的部分有来源标注

### Step 3 验收
- [ ] 双击 `src/index.html` 可直接打开
- [ ] 侧边导航 hover/高亮/跳转全部正常
- [ ] 所有 `<!-- VISUAL -->` 占位已转化为实际图表
- [ ] 折叠面板、判断题互动正常
- [ ] 场景卡片样式统一
- [ ] 移动端导航和布局可用
- [ ] 中文排版美观
- [ ] 滚动动画流畅
- [ ] 所有内部锚点链接可正确跳转
