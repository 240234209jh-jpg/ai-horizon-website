# AI Horizon

AI Horizon 是一个静态企业 AI SaaS 官网项目，使用原生 HTML、CSS 和 JavaScript 构建。页面定位为企业智能平台展示官网，重点呈现平台价值、核心能力、解决方案、系统状态、AI 助手模拟交互和未来愿景。

## 在线预览

当前线上地址：

https://ai-horizon-page.vercel.app

## 技术栈

- HTML5
- CSS3
- 原生 JavaScript
- 无前端框架
- 无第三方动画库

## 核心功能

- 响应式企业官网布局
- 首屏 AI 核心视觉与轻量鼠标视差
- 滚动进入动画
- 导航栏当前区域高亮
- 首屏数据增长动画
- AI SYSTEM STATUS 数据面板
- AI Assistant 模拟打字展示
- 未来发展时间线
- 移动端导航菜单
- 返回顶部按钮
- 支持 `prefers-reduced-motion` 减少动态效果

## 项目结构

```text
AI Horizon/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── .gitkeep
├── archive/
│   ├── ai-webpage-send.zip
│   ├── ai-webpage-standalone.html
│   └── test.md
├── .gitignore
└── README.md
```

## 本地查看

这是一个纯静态项目，可以直接双击打开 `index.html` 查看页面。

如果希望更接近线上环境，也可以使用任意静态服务器打开项目根目录。

## 发布建议

推荐使用 Vercel 部署：

1. 将项目上传到 GitHub。
2. 在 Vercel 中导入该 GitHub 仓库。
3. Framework Preset 选择 `Other`。
4. Build Command 留空。
5. Output Directory 留空或使用项目根目录。
6. 部署后确认 `index.html`、`css/style.css`、`js/script.js` 都能正常访问。

## GitHub 上传建议

首次上传可以按以下步骤执行：

```bash
git init
git add .
git commit -m "Prepare AI Horizon static website"
git branch -M main
git remote add origin <your-github-repository-url>
git push -u origin main
```

如果项目已经连接过 GitHub，只需要执行：

```bash
git add .
git commit -m "Prepare project for release"
git push
```

## 测试清单

发布前建议检查：

- 桌面端导航高亮是否正确
- 手机端菜单是否可以打开和关闭
- 滚动动画是否只触发一次
- 返回顶部按钮是否正常显示和点击
- AI 助手模拟文字是否正常播放
- 360px、768px、1440px 宽度下是否没有横向溢出
- 浏览器控制台是否没有 JavaScript 报错

