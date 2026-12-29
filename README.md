# 🍜 日照美食（food-app）

一个基于 **Vue 3 + Vite + Vue Router** 的美食主题单页应用（SPA），用于展示日照本地美食、评分与收藏。收藏数据通过浏览器 localStorage 持久化，刷新页面不会丢失。

## ✨ 功能特性

- **首页美食列表**：卡片展示菜品图标、简介、分类标签与评分
- **收藏功能**：一键收藏 / 取消收藏，首页与个人中心的收藏状态实时同步
- **个人中心**：收藏数量、收录美食数、平均评分统计，以及"我的收藏"列表
- **数据持久化**：收藏记录保存在浏览器 localStorage，刷新页面不丢失
- **响应式布局**：卡片网格自适应屏幕宽度，电脑和手机浏览器均可正常浏览
- **Hash 路由**：使用 `createWebHashHistory`，用 Python 静态托管时刷新子页面不会出现 404

## 🛠 技术栈

- Vue 3（`<script setup>` 组合式 API）
- Vite 8 构建工具
- Vue Router 4（Hash 模式）
- 原生 CSS（响应式布局，未使用额外 UI 框架）

## 📁 目录结构

```text
food-app/
├── public/            # 公共静态资源（原样复制到 dist）
├── src/
│   ├── assets/        # 图片等资源
│   ├── components/    # 通用组件
│   ├── data/          # 美食模拟数据（foods.js）
│   ├── router/        # 路由配置（index.js）
│   ├── store/         # 收藏状态与 localStorage 持久化（favorites.js）
│   ├── views/         # 页面组件
│   │   ├── Home.vue       # 首页：美食列表 + 收藏
│   │   └── Profile.vue    # 个人中心：统计 + 我的收藏
│   ├── App.vue        # 根组件（顶部导航栏 + 路由出口）
│   ├── main.js        # 应用入口
│   └── style.css      # 全局样式
├── index.html         # HTML 入口
├── vite.config.js     # Vite 配置（base: './' 相对路径）
└── package.json       # 项目依赖与脚本
```

## 🚀 本地开发

环境要求：Node.js 18 及以上（开发环境使用 Node.js v22）。

```bash
# 1. 安装依赖（生成 node_modules，该目录不提交到 Git）
npm install

# 2. 启动开发服务器，按终端提示打开 http://localhost:5173
npm run dev
```

## 📦 构建打包

```bash
npm run build
```

构建完成后会生成 `dist/` 目录，里面是纯静态的 HTML / CSS / JS 文件。

## 🐍 使用 Python 托管 dist（作业要求）

不能只使用 `npm run dev` 开发服务器运行。构建完成后，进入 `dist` 目录，使用 Python 自带的静态文件服务器托管：

```bash
cd dist
python -m http.server 8000
```

然后在浏览器访问：

- 首页：<http://localhost:8000/>
- 个人中心：<http://localhost:8000/#/profile>

停止服务：在运行服务器的终端按 `Ctrl + C`，或直接关闭该窗口。

> 说明：`vite.config.js` 中已设置 `base: './'`，构建产物使用相对路径引用资源，因此 `dist` 放在任意目录或子路径下都能正常加载。

## 📝 数据说明

- 美食数据为前端模拟数据，位于 `src/data/foods.js`，无需后端和数据库。
- 收藏状态位于 `src/store/favorites.js`，保存在浏览器 localStorage 的 `food-app-favorites` 键中。

## 🔧 常见问题

1. **提示 8000 端口被占用**：换一个端口即可，例如 `python -m http.server 8080`，再访问 <http://localhost:8080/>。
2. **页面打开但样式或脚本 404**：确认是在 `dist` 目录内启动的服务器，并且已经执行过 `npm run build`。
3. **`npm run dev` 能打开、Python 托管却不行**：确认访问的是 `http://localhost:8000/`（Python 端口）而不是开发服务器的 5173 端口，并重新执行一次 `npm run build`。
4. **Git 提交时混入 node_modules**：根目录 `.gitignore` 已忽略 `node_modules` 和 `dist`，提交前用 `git status` 确认暂存区中没有这些目录。

## 📌 提交说明

- 源码通过 Git 提交并推送到 GitHub 仓库，提交内容不包含 `node_modules` 与 `dist` 目录。
- 本 README 包含项目介绍、目录结构、开发、构建与 Python 托管的完整步骤。
