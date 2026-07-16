# AI Horizon

AI Horizon 是一个使用原生 HTML、CSS 和 JavaScript 开发的企业级 AI SaaS 官网 Demo。项目重点展示企业 AI 产品的页面结构、产品表达、响应式体验、交互细节和上线前基础准备。

## 项目概览

- 企业级 AI SaaS 官网首页
- AI Workspace 产品工作台模拟界面
- 工作台标签页交互，支持鼠标和键盘方向键
- FAQ 手风琴，支持点击、Enter、Space 和 ARIA 状态
- 预约企业演示表单，当前为纯前端演示
- 滚动淡入、数字增长、返回顶部和移动端导航
- 基础 SEO、Open Graph、Twitter Card 和 JSON-LD
- 本地 SVG favicon、`404.html`、`robots.txt`
- 支持 `prefers-reduced-motion`

## 页面结构

```text
Hero 首屏
企业痛点
平台核心能力
工作流程
AI Workspace 产品工作台
业务解决方案
部署方式
系统集成
安全合规
FAQ
预约咨询表单
Footer
```

## 技术栈

- HTML5
- CSS3
- 原生 JavaScript
- 无 React、Vue、jQuery 或第三方动画库
- 无外部字体、图标库或 CDN

## 交互功能

- 导航高亮：根据当前浏览区域自动更新主导航状态。
- 移动端菜单：支持打开、关闭、点击链接关闭、Escape 关闭和窗口尺寸变化重置。
- Workspace 标签页：支持鼠标点击和键盘方向键切换。
- FAQ 手风琴：一次展开一个问题，按钮同步 `aria-expanded`。
- 预约咨询表单：校验姓名、公司、邮箱、业务场景和隐私确认。
- 返回顶部：页面下滑后显示，点击回到顶部。
- 滚动动画：主要内容进入视口后淡入，只触发一次。

## 表单说明

预约咨询表单当前是前端演示版本，不会把数据发送到服务器。

已实现：

- 必填校验
- 邮箱格式校验
- 隐私确认校验
- 错误提示
- 提交中状态
- 演示完成状态
- `aria-live` 状态播报

联系邮箱在 `js/script.js` 中通过下面变量配置：

```js
const CONTACT_EMAIL = "";
```

当前为空，因此页面不会展示示例邮箱，也不会打开错误的邮件地址。正式上线前需要配置真实企业邮箱或接入表单服务。

## 图片资源

页面实际使用：

- `assets/ai-horizon-workspace.png`：AI Workspace 辅助视觉图。

README 截图：

- `assets/screenshots/desktop-home.png`
- `assets/screenshots/mobile-home.png`
- `assets/screenshots/workspace.png`
- `assets/screenshots/deployment.png`
- `favicon.ico`：浏览器根目录 favicon 兜底文件。

上线前如需继续优化，可以将较大的 PNG 转换为 WebP，并制作正式社交分享图。

## SEO 状态

已完成：

- `<title>`
- `meta description`
- `viewport`
- `theme-color`
- `robots`
- Open Graph 基础信息
- Twitter Card 基础信息
- SoftwareApplication JSON-LD
- 本地 SVG favicon

待正式上线前配置：

- canonical
- `og:url`
- `og:image`
- `twitter:image`
- 正式域名
- 社交分享封面图
- sitemap

项目当前没有正式域名，因此没有编造 canonical、`og:url` 或 sitemap 地址。

## 无障碍支持

- 页面语言为 `zh-CN`
- 主导航有 `aria-label`
- 页面包含 “跳到主要内容” skip link
- 表单使用真实 `label`
- 表单错误信息与字段关联
- FAQ 使用真实 `<button>`
- Workspace 使用 `tablist`、`tab` 和 `tabpanel`
- 焦点状态使用 `:focus-visible`
- 动画兼容 `prefers-reduced-motion`

## 项目结构

```text
AI Horizon/
├── index.html
├── 404.html
├── robots.txt
├── favicon.ico
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── favicon.svg
│   ├── ai-horizon-workspace.png
│   └── screenshots/
│       ├── desktop-home.png
│       ├── mobile-home.png
│       ├── workspace.png
│       └── deployment.png
├── archive/
├── .openai/
│   └── hosting.json
├── .gitignore
└── README.md
```

## 本地运行

可以直接打开 `index.html`，也建议用本地静态服务器预览：

```bash
python -m http.server 4173
```

然后访问：

```text
http://127.0.0.1:4173
```

## 浏览器验证尺寸

建议上线前检查：

- 1440px 桌面端
- 1024px 平板端
- 390px 手机端

重点检查导航、移动端菜单、Workspace、FAQ、表单、返回顶部、横向滚动、控制台错误、资源 404 和 reduced motion。

## 上线前待配置

- 真实企业邮箱
- 表单后端服务或企业邮箱收集方案
- 正式域名
- canonical
- `og:url`
- 社交分享图片
- 隐私政策
- 服务条款
- sitemap
- 必要的企业主体信息

## 说明

本项目用于作品集和学习展示。当前不包含真实后端、登录、支付、客户数据或法律合规声明。
