# Vibe Coding 个人作品集站

> 用 Vibe Coding 的方式构建 AI 产品 —— 个人项目展示、Prompt 库、技能仓库、Badcase 反思

## 核心模块

- **项目展示**：4 个 AI 项目卡片，含技术栈、量化指标、状态标签
- **Prompt 库**：按 Planner / Storm / Clear / Checker 四类分类的 Prompt 模板
- **技能仓库**：4 个可复用 Skill 模块（PRD生成器、竞品分析器、数据洞察器、Badcase收集器）
- **Badcase 反思**：4 个实战 Badcase 记录，含问题/根因/解决方案/before→after

## 部署方式

### 方式一：GitHub Pages（推荐）
1. 将本目录推送到 GitHub 仓库
2. 在仓库 Settings -> Pages -> Source 选择 `main` 分支
3. 几分钟后即可通过 `https://<username>.github.io/<repo>` 访问

### 方式二：本地预览
```bash
# Python 内置服务器
python -m http.server 8080

# 或 Node.js
npx serve .
```
打开浏览器访问 `http://localhost:8080`

## 项目结构

```
vibe-coding-portfolio/
├── index.html    # 主页面
├── style.css     # 样式文件
├── script.js     # 交互脚本
└── README.md
```

## 技术栈

- 纯 HTML / CSS / JavaScript，零依赖
- 响应式设计，适配移动端
- IntersectionObserver 实现滚动淡入动画
