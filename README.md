# AI Horizon

Enterprise AI SaaS Platform Landing Page

AI Horizon is a static portfolio project that presents an enterprise AI SaaS platform landing page. The project focuses on product positioning, information architecture, responsive UI design, and a realistic AI workspace preview.

## 项目介绍

AI Horizon 是一个企业级 AI SaaS 平台官网 Demo，用于展示企业如何通过 AI 提升数据、知识和流程协作效率。

页面围绕企业用户的真实决策路径设计，重点呈现 AI 如何帮助企业：

- 连接企业数据
- 管理知识资产
- 自动化业务流程
- 提升决策效率

该项目不接入真实后端，核心目标是展示企业 AI 产品官网的信息结构、视觉表达和产品案例包装能力。

## 项目特点

- 企业级 SaaS 官网设计
- AI Workspace 产品展示
- 企业解决方案展示
- 安全合规说明
- 多种部署方式
- API 集成能力
- 响应式移动端设计
- 轻量级交互动画与导航体验

## 技术栈

- HTML5
- CSS3
- JavaScript
- Responsive Web Design

## 页面结构

```text
Hero
企业痛点
平台能力
工作流程
AI Workspace
解决方案
安全合规
部署方式
集成能力
FAQ
CTA
```

## 设计思路

AI Horizon 最初是一个偏科技展示风格的 AI 页面，后续逐步升级为更接近真实企业 SaaS 产品官网的作品集案例。

升级过程重点包括：

- 产品定位：从泛 AI 展示转为企业智能平台
- 信息架构：围绕企业决策路径组织内容
- 视觉设计：降低过度科幻感，增强可信赖的 SaaS 质感
- 产品展示：新增 AI Workspace 工作台模拟界面
- 浏览器验证：检查桌面端、移动端、控制台和图片资源加载

## 项目截图

### Desktop Preview

![Desktop Preview](assets/screenshots/desktop-home.png)

### Mobile Preview

![Mobile Preview](assets/screenshots/mobile-home.png)

### AI Workspace Preview

![Workspace Preview](assets/screenshots/workspace.png)

### Deployment Preview

![Deployment Preview](assets/screenshots/deployment.png)

## 项目结构

```text
AI Horizon/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── ai-horizon-workspace.png
│   └── screenshots/
│       ├── desktop-home.png
│       ├── mobile-home.png
│       ├── workspace.png
│       └── deployment.png
├── archive/
│   ├── ai-webpage-send.zip
│   ├── ai-webpage-standalone.html
│   └── test.md
├── .gitignore
└── README.md
```

## 本地预览

这是一个纯静态项目，可以直接打开 `index.html` 查看页面。

也可以使用本地静态服务器预览：

```bash
python -m http.server 4173
```

然后访问：

```text
http://127.0.0.1:4173
```

## 浏览器验证

已检查以下内容：

- 桌面端布局：`1440px`、`1280px`
- 移动端布局：`360px`、`390px`、`430px`
- 导航菜单与 CTA 显示
- 图片资源加载
- 横向滚动
- 浏览器控制台错误

## Future Roadmap

- React 版本
- Next.js 版本
- AI API 接入
- 企业后台系统
- 用户认证
- 方案咨询表单
- 客户案例模块

## License

This project is for portfolio and learning purposes. You may adapt the structure and design ideas for personal practice or portfolio presentation.
