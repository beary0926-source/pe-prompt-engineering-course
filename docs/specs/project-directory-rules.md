# 项目目录规则

## 总原则
- 正式可运行源码只能放在 src/
- 不允许创建 src-*、src-new、src-final、src-v2 这类平行正式源码目录
- 对比稿、实验稿、不同模型生成版本统一放在 experiments/
- 项目文档统一放在 docs/
- 参考图片、截图、灵感图统一放在 references/
- .superpowers/ 是工具运行目录，不要随意移动、重命名、重构层级
- 新建文件前先复用已有目录，不要无故新增同级目录

## 目录用途
- src/：正式源码
- experiments/：对比稿、实验稿、不同模型版本
- docs/content/：内容文档、章节草稿
- docs/framework/：页面结构、模块框架
- docs/specs/：需求文档、设计文档、规格说明
- docs/deployment/：部署说明、发布流程、上线排查
- docs/workflows/：任务流程、执行清单、检查清单
- .agents/skills/：通用可复用 skills
- .windsurf/workflows/：Windsurf 专用 workflow

## 执行规则
- 默认只修改 src/
- 不主动修改 experiments/，除非我明确要求
- 不主动修改 .superpowers/
- 不主动创建新的根目录
- 如果需要新增目录、移动文件、重命名结构，先告诉我计划，再执行
- 如果现有目录已经合适，就不要再新建目录

## 路径规则
- 静态网页默认使用相对路径
- index.html 默认作为入口文件
- 如果目录变化影响引用路径，必须同步检查 HTML、CSS、JS 中的路径
