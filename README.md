## 个人作品集（Vue 3 + Vite + Tailwind + Router）

### 快速开始

```bash
npm install
npm run dev
```

### 页面与路由

- **首页**：`/` → `src/pages/Home.vue`
- **关于我**：`/about` → `src/pages/About.vue`
- **技能**：`/skills` → `src/pages/Skills.vue`
- **项目**：`/projects` → `src/pages/Projects.vue`
- **联系**：`/contact` → `src/pages/Contact.vue`

路由表位于 `src/router/routes.ts`，路由实例与滚动/标题逻辑在 `src/router/index.ts`。

### Layout（全站骨架）

- **默认布局**：`src/layouts/DefaultLayout.vue`
  - 顶部导航：`src/components/common/AppHeader.vue`
  - 页面出口：`<router-view />`
  - 页脚：`src/components/common/AppFooter.vue`

### 首页分区

首页文件是 `src/pages/Home.vue`，从上到下的渲染顺序是：

1. **Hero 头屏（自我介绍）**
   - **组件**：`src/components/home/HeroIntro.vue`
   - **数据**：`src/data/profile.ts`（`profile.name / profile.role / profile.tagline / profile.summary / highlights`）

2. **精选项目**
   - **组件**：`src/components/home/FeaturedProjects.vue`
   - **数据**：`src/data/projects.ts`（只展示 `featured: true` 的前 3 个）

3. **技能摘要（Skill Snapshot）**
   - **组件**：`src/components/home/SkillsSnapshot.vue`
   - **数据**：`src/data/skills.ts`（按 `skillGroups` 分组渲染）

通用分区标题组件：
- `src/components/common/SectionTitle.vue`

### 数据层（可随时切换到后端）

目前页面内容来自 `src/data/*`。后续如果接后端，建议：

- **环境配置**：`src/config/env.ts`（`VITE_API_BASE_URL`）
- **请求封装**：`src/api/http.ts`（统一 fetch + JSON + 错误）
- **接口定义示例**：`src/api/profile.api.ts`
- **业务映射示例**：`src/services/profile.service.ts`

### Tailwind 入口

- `src/main.ts` 引入：
  - `src/styles/tailwind.css`（Tailwind v4：`@import "tailwindcss";`）
  - `src/styles/globals.css`（全局字体变量与基础样式）
