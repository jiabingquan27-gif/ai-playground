# AI游乐园（AI Playground）

一个面向 AI 新手的精美 AI 工具导航网站。网站本身不调用任何 AI API，不消耗站长 API 费用，所有工具卡片都会跳转到对应官方站点。

## 功能

- AI 工具导航：音乐、绘画、视频、配音、聊天、学习、办公、编程、角色聊天、翻译、数字人、国产AI。
- 玩法入口：制作音乐、制作视频、制作图片、写代码、制作网站、国产AI等入口。
- AI玩法实验室：18 个可点击玩法，包含预计耗时、难度、成果、三步操作和更多推荐工具。
- 首推高亮：每个玩法都会把最推荐的 AI 用金色卡片和“最推荐”徽标区分出来。
- 开源AI：收录 ComfyUI、Stable Diffusion WebUI、Ollama、Open WebUI、Dify、Flowise、Langflow、OpenHands、Cline、Aider 等开源或可本地部署项目。
- 实时搜索：支持工具名、分类、标签、关键词的模糊搜索。
- 本地收藏：收藏和取消收藏写入浏览器 `localStorage`，无需登录。
- 场景推荐：按“我想赚钱 / 做视频 / 做音乐 / 做图片 / 做网站”推荐工具。
- 热门排行榜：本周热门 AI Top 10。
- SEO：内置 title、description、keywords、Open Graph、Twitter Card、`sitemap.xml`、`robots.txt`。
- 视觉：深色模式、动态粒子、毛玻璃、响应式布局、Framer Motion 动画。

## 技术栈

- Next.js
- TypeScript
- TailwindCSS
- Shadcn UI 风格组件体系
- Framer Motion
- Lucide Icons

## 本地运行

```bash
npm install
npm run dev
```

打开 `http://localhost:3000`。

## 生产构建

```bash
npm run build
npm run start
```

## Vercel 部署

1. 将项目推送到 GitHub。
2. 在 Vercel 新建项目并导入该仓库。
3. Framework Preset 选择 `Next.js`。
4. Build Command 使用 `npm run build`。
5. Output Directory 保持默认。
6. 点击 Deploy。

## 目录结构

```text
src/app          Next.js App Router 页面、SEO 路由和全局样式
src/components   动态粒子等可复用组件
src/data         工具、分类、推荐场景和内容数据
src/lib          工具函数
public           favicon 等静态资源
```

## 内容维护

新增工具时编辑 `src/data/playground.ts` 的 `tools` 数组，并将工具归入已有分类或新增分类。工具链接请保持官方链接，避免中间跳转。
