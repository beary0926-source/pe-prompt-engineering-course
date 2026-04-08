---
description: 将静态网页项目部署到 GitHub Pages，包括初始化 Git、推送代码、开启 Pages 并验证上线
---

# 部署静态网页到 GitHub Pages

## 前置检查

1. 确认项目目录里包含 `index.html`（必须在根目录，否则 GitHub Pages 找不到入口）。
2. 确认 CSS/JS 引用路径是**相对路径**（如 `css/style.css`），不能用绝对路径（如 `/css/style.css`），因为 GitHub Pages 会部署在子路径 `/<repo-name>/` 下。
3. 确认 HTML 中引用的 class 名和 JS 中的选择器**与实际 CSS/JS 文件中定义的完全一致**——这是最常见的"本地正常、线上白屏"的原因。

## 步骤

### Step 1: 本地预览确认
在项目目录下启动本地服务器，先确认页面渲染正确：
```powershell
python -m http.server 8080
```
打开 `http://localhost:8080` 检查排版、交互、控制台是否有 404 或 JS 报错。
**如果本地就有问题，先修复再继续。不要带着问题推上线。**

### Step 2: 初始化 Git 仓库
如果项目目录还没有 `.git`，执行：
```powershell
git init
git branch -M main
```
> 注意：Git 仓库的根目录就是包含 `index.html` 的目录，不是它的父目录。

### Step 3: 创建 .gitignore
在项目根目录创建 `.gitignore`，排除不需要的文件：
```
.DS_Store
Thumbs.db
node_modules/
*.log
```

### Step 4: 提交代码
```powershell
git add -A
git commit -m "initial commit"
```

### Step 5: 关联远程仓库
用户需要先在 GitHub 上创建一个空仓库（不要勾选 README/LICENSE/.gitignore），然后：
```powershell
git remote add origin https://github.com/<用户名>/<仓库名>.git
```
如果 remote 已存在：
```powershell
git remote set-url origin https://github.com/<用户名>/<仓库名>.git
```

### Step 6: 推送代码
```powershell
git push -u origin main
```
如果弹出浏览器认证，在浏览器中完成 GitHub 登录授权。

### Step 7: 开启 GitHub Pages（需用户手动操作）
**这一步必须在 GitHub 网页上操作，无法通过命令行完成（除非安装了 gh CLI）。**

指引用户操作：
1. 打开 `https://github.com/<用户名>/<仓库名>/settings/pages`
2. **Build and deployment → Source** 选择 `Deploy from a branch`
3. **Branch** 选择 `main`，目录选择 `/ (root)`
4. 点击 **Save**

### Step 8: 等待部署并验证
- GitHub Pages 部署通常需要 **1-3 分钟**
- 部署完成后访问：`https://<用户名>.github.io/<仓库名>/`
- 如果看到 404，等几分钟后再刷新
- 如果持续 404，检查：
  - Settings → Pages 是否显示 "Your site is live at ..."
  - `index.html` 是否在仓库根目录（不是子文件夹里）
  - 分支名是否正确（main vs master）

### Step 9: 后续更新
每次修改代码后，只需：
```powershell
git add -A
git commit -m "描述本次修改"
git push origin main
```
GitHub Pages 会自动重新部署，1-2 分钟后生效。

## 常见踩坑清单

| 问题 | 原因 | 解决 |
|------|------|------|
| 404 页面 | GitHub Pages 未开启 | Settings → Pages 手动开启 |
| 页面无样式（白屏/纯文本） | CSS 路径错误或 class 名不匹配 | 检查相对路径；用浏览器 DevTools 的 Network 面板看 CSS 是否 404 |
| JS 不生效 | JS 选择器与 HTML 属性不匹配 | 比对 `data-*` 属性名、`id`、`class` 是否一致 |
| 图片不显示 | 路径大小写不一致 | GitHub Pages 区分大小写，`IMG/photo.PNG` ≠ `img/photo.png` |
| CSS/JS 用了绝对路径 `/xxx` | 子路径部署时根路径不对 | 改成相对路径 `xxx` 或 `./xxx` |
| PowerShell 中 `&&` 报错 | PowerShell 不支持 `&&` 链式命令 | 每条命令单独执行，或用 `;` 分隔 |
| push 被拒绝 | 远程有 README 等初始文件 | `git pull --rebase origin main` 后再 push |
