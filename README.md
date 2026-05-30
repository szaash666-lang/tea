# 茉莉奶绿小猫教学

一个适配手机端的 React/Vite 教学网页。项目以黑白小猫为主角，按 5 个界面讲解如何制作一杯花香清楚、不苦不腻的茉莉奶绿。

## 功能

- 总览界面：展示课程介绍、评分评价、难度、耗时和风味目标。
- 工具界面：列出电子秤、量杯、茶滤、雪克杯、搅拌勺和成品杯。
- 材料界面：提供茉莉绿茶、热水、牛奶、糖浆和冰块的建议比例。
- 步骤界面：用 6 个步骤讲解温杯、泡茶、过滤、加奶、摇匀和装杯，并配合 GSAP 动画。
- 阅读界面：推荐茶底、比例、冷热版本和甜味选择相关主题。
- 支持 `prefers-reduced-motion`，在减少动态效果偏好下关闭持续动画。

## 技术栈

- React
- Vite
- GSAP / `@gsap/react`
- lucide-react
- CSS 响应式布局

## 本地运行

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

默认预览地址：

```text
http://localhost:5173/
```

## 构建

生成生产版本：

```bash
npm run build
```

本地预览生产构建：

```bash
npm run preview
```

## 数据说明

课程内容来自本地静态数据 `src/data/tea.js`：

- `courseIntro`：课程介绍、评分、难度、耗时和适合人群。
- `tools`：制作工具及用途说明。
- `ingredients`：材料比例和替换建议。
- `recipeSteps`：步骤教学、检查点和动画阶段。
- `articleRecommendations`：静态相关文章推荐。
